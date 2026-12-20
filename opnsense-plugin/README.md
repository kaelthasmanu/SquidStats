# SquidStats on OPNsense

The OPNsense plugin is a packaging and service wrapper for the existing
SquidStats application. It must install and run the same Flask project,
including its existing routes, templates, APIs, and behavior. The application
code is not to be rewritten as an OPNsense MVC module or changed to add or
remove features for this integration.

## Intended layout

- `net/squidstats/Makefile` defines the OPNsense package.
- `net/squidstats/contrib/Makefile` stages the original SquidStats runtime
  source into the package from the main repository checkout.
- `net/squidstats/src/etc/rc.d/squidstats` is the FreeBSD service entry point
  for the existing `app.py`.
- `net/squidstats/+POST_INSTALL` creates the dedicated, unprivileged service
  account and persistent data/log directories.

The package should not add OPNsense MVC controllers, views, models, menu links,
ACLs, or a second web frontend. Administrators will use the existing
SquidStats web application.

See [ROADMAP.md](ROADMAP.md) for the exact information needed, implementation
phases, deliverables, and acceptance criteria.

## Development status

This is a packaging scaffold, not a working installable package yet. The app
source staging and service wrapper are being laid out, but the Python runtime
and all native/Python dependencies still need to be resolved for a specific
OPNsense release. The service must not be enabled for production until those
dependencies, persistent data paths, initial credentials, Squid log access,
and service permissions have been verified on OPNsense.

The project's current `requirements.txt` is generated for Python 3.14 and
contains dependencies with native components. FreeBSD package availability
and compatibility cannot be assumed from the Linux installation packages.
Dependencies must be built or declared through the OPNsense/FreeBSD package
system; package installation must not run `pip install` from the firewall.

## Build context

The plugin directory follows the OPNsense plugins repository layout and uses
its `Mk/plugins.mk`. While building this checkout in place, the `contrib`
source staging step locates the SquidStats root automatically. If the plugin
directory is copied into a separate OPNsense plugins checkout, pass the
SquidStats source checkout explicitly with
`make SQUIDSTATS_SOURCE=/path/to/SquidStats`. Use the matching OPNsense
tools/build environment to create packages. Building on macOS alone does not
validate a FreeBSD/OPNsense package.

## Next steps

1. Select the initial OPNsense release and verify its supported Python runtime.
2. Resolve and package the complete dependency set without changing the app.
3. Finish service user, configuration, persistent storage, and Squid log
   permissions.
4. Verify install, upgrade, start/stop, and removal on a clean OPNsense system.
