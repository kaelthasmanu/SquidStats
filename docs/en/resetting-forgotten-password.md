# Resetting a forgotten password

If you lose the admin password, you can reset it from the server where SquidStats runs (localhost only):

1. Make sure the app is running (by default it listens on `127.0.0.1:5000`, or the `LISTEN_PORT` you set in `.env`).
2. Run this from the SquidStats host:

```bash
curl -X POST http://127.0.0.1:5000/auth/reset-password \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "new_password": "NewSecurePass123"}'
```

## Notes

- The request must be executed on localhost; remote calls are rejected.
- `new_password` must be at least 8 characters.
- You can also send form data if preferred:

  ```bash
  curl -X POST http://127.0.0.1:5000/auth/reset-password \
    -d "username=admin" \
    -d "new_password=NewSecurePass123"
  ```
