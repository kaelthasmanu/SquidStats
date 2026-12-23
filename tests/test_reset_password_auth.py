"""Regression tests for localhost enforcement on password reset."""

from unittest.mock import patch


def test_reset_password_rejects_spoofed_xff_from_remote_ip(client):
    """A remote peer cannot impersonate localhost through X-Forwarded-For."""
    with patch(
        "routes.auth_routes.AuthService.update_user_password"
    ) as mock_update:
        response = client.post(
            "/auth/reset-password",
            json={"username": "admin", "new_password": "newpassword123"},
            headers={"X-Forwarded-For": "127.0.0.1"},
            environ_base={"REMOTE_ADDR": "203.0.113.10"},
        )

    assert response.status_code == 403
    mock_update.assert_not_called()


def test_reset_password_rejects_forwarded_request_via_local_proxy(client):
    """A local proxy cannot authorize the reset with forwarding headers."""
    with patch(
        "routes.auth_routes.AuthService.update_user_password"
    ) as mock_update:
        response = client.post(
            "/auth/reset-password",
            json={"username": "admin", "new_password": "newpassword123"},
            headers={"X-Forwarded-For": "203.0.113.10"},
            environ_base={"REMOTE_ADDR": "127.0.0.1"},
        )

    assert response.status_code == 403
    mock_update.assert_not_called()


def test_reset_password_allows_direct_loopback(client):
    """A direct loopback request can reset an existing user's password."""
    with patch(
        "routes.auth_routes.AuthService.update_user_password",
        return_value=True,
    ) as mock_update:
        response = client.post(
            "/auth/reset-password",
            json={"username": "admin", "new_password": "newpassword123"},
            environ_base={"REMOTE_ADDR": "127.0.0.1"},
        )

    assert response.status_code == 200
    mock_update.assert_called_once_with("admin", "newpassword123")
