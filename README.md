<h1 align="center">
  <img alt="SQUIDSTAT logo" src="https://github.com/kaelthasmanu/SquidStats/blob/main/assets/squidstats.webp" width="300px"/><br/>
  <strong>The definitive analysis for your proxy</strong>
</h1>

<div align="center">
  <!-- Banderas -->
  <a href="https://github.com/kaelthasmanu/SquidStats/blob/master/README_es.md">
    <img height="20px" src="https://img.shields.io/badge/ES-flag.svg?color=555555&style=flat-square&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA3NTAgNTAwIj4NCjxwYXRoIGZpbGw9IiNjNjBiMWUiIGQ9Im0wLDBoNzUwdjUwMGgtNzUweiIvPg0KPHBhdGggZmlsbD0iI2ZmYzQwMCIgZD0ibTAsMTI1aDc1MHYyNTBoLTc1MHoiLz4NCjwvc3ZnPg0K">
  </a>
  <a href="https://github.com/kaelthasmanu/SquidStats/blob/master/README.md">
    <img height="20px" src="https://img.shields.io/badge/EN-flag.svg?color=555555&style=flat-square&logo=data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB2aWV3Qm94PSIwIDAgNjAgMzAiIGhlaWdodD0iNjAwIj4NCjxkZWZzPg0KPGNsaXBQYXRoIGlkPSJ0Ij4NCjxwYXRoIGQ9Im0zMCwxNWgzMHYxNXp2MTVoLTMwemgtMzB2LTE1enYtMTVoMzB6Ii8+DQo8L2NsaXBQYXRoPg0KPC9kZWZzPg0KPHBhdGggZmlsbD0iIzAwMjQ3ZCIgZD0ibTAsMHYzMGg2MHYtMzB6Ii8+DQo8cGF0aCBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iNiIgZD0ibTAsMGw2MCwzMG0wLTMwbC02MCwzMCIvPg0KPHBhdGggc3Ryb2tlPSIjY2YxNDJiIiBzdHJva2Utd2lkdGg9IjQiIGQ9Im0wLDBsNjAsMzBtMC0zMGwtNjAsMzAiIGNsaXAtcGF0aD0idXJsKCN0KSIvPg0KPHBhdGggc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjEwIiBkPSJtMzAsMHYzMG0tMzAtMTVoNjAiLz4NCjxwYXRoIHN0cm9rZT0iI2NmMTQyYiIgc3Ryb2tlLXdpZHRoPSI2IiBkPSJtMzAsMHYzMG0tMzAtMTVoNjAiLz4NCjwvc3ZnPg0K">
  </a>
</div>
<a name="readme-top"></a>

<h1 align="center">
  
[![GitHub repo size](https://img.shields.io/github/repo-size/kaelthasmanu/SquidStats?logo=github&style=plastic)](https://github.com/kaelthasmanu/SquidStats/)
[![GitHub License](https://img.shields.io/github/license/kaelthasmanu/SquidStats.svg?logo=github&style=plastic&colorB=68B7EB)](https://github.com/kaelthasmanu/SquidStats/blob/master/LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/kaelthasmanu/SquidStats.svg?style=plastic&logo=github&color=yellow)](https://github.com/kaelthasmanu/SquidStats/stargazers) 
[![GitHub forks](https://img.shields.io/github/forks/kaelthasmanu/SquidStats.svg?logo=github&color=teal&style=plastic)](https://github.com/kaelthasmanu/SquidStats/members)
[![GitHub top language](https://img.shields.io/github/languages/top/kaelthasmanu/SquidStats?logo=github&style=plastic&color=blueviolet)](https://github.com/kaelthasmanu/SquidStats/)
[![GitHub contributors](https://img.shields.io/github/contributors/kaelthasmanu/SquidStats?logo=github&style=plastic)](https://github.com/kaelthasmanu/SquidStats/)
[![Watchers](https://img.shields.io/github/watchers/kaelthasmanu/SquidStats?logo=github&color=teal&style=plastic)](https://github.com/kaelthasmanu/SquidStats/watchers)  
</h1> 
<h4 align="center">:star: Give me one star — it will motivate me to keep improving it!!</h4>
<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About the Project</a>
      <ul>
        <li><a href="#goals-of-this-project-">Goals of this project</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li>
          <a href="#prerequisites">Prerequisites</a>
          <ul>
            <li><a href="#kerberos-spnego">Kerberos / SPNEGO authentication</a></li>
          </ul>
        </li>
        <li>
          <a href="#installation-script">Installation Script</a>
          <ul>
            <li><a href="#installation-options">Installation Options</a></li>
            <li><a href="#️-blacklist-configuration">Blacklist Configuration</a></li>
          </ul>
        </li>
        <li>
          <a href="#installation">Installation</a>
          <ul>
            <li><a href="#installation-via-deb-package">Installation via .deb package</a></li>
            <li><a href="#installation-from-official-ppa-ubuntu">Installation from official PPA (Ubuntu)</a></li>
            <li><a href="#update">Update</a></li>
            <li><a href="#verify-installation">Verify installation</a></li>
          </ul>
        </li>
        <li>
          <a href="#installation-manual">Installation Manual</a>
          <ul>
            <li><a href="#forwarding-squid-logs-from-a-remote-squid-host-important">Forwarding Squid logs from remote host</a></li>
          </ul>
        </li>
        <li><a href="#docker-compose">Docker Compose</a></li>
      </ul>
    </li>
    <li>
      <a href="#accessing-the-admin-panel">Accessing the Admin Panel</a>
    </li>
    <li>
      <a href="#-multi-proxy-mode-load-balancing">Multi-Proxy Mode (Load Balancing)</a>
    </li>
    <li>
      <a href="#-telegram-notifications-setup-optional">Telegram Notifications Setup</a>
      <ul>
        <li><a href="#prerequisites-1">Prerequisites</a></li>
        <li><a href="#getting-telegram-api-credentials">Getting Telegram API Credentials</a></li>
        <li><a href="#configuration">Configuration</a></li>
        <li><a href="#finding-chat-ids">Finding Chat IDs</a></li>
        <li><a href="#proxy-support">Proxy Support</a></li>
      </ul>
    </li>
    <li>
      <a href="#resetting-forgotten-password-localhost-only">Resetting Forgotten Password</a>
    </li>
    <li>
      <a href="#update-projectweb-with-script">Update Project</a>
    </li>
    <li>
      <a href="#-run-on-system-startup">Run on System Startup</a>
    </li>
    <li>
      <a href="#testing-information">Testing Information</a>
    </li>
    <li>
      <a href="#uninstall-squidstats">Uninstall SquidStats</a>
      <ul>
        <li><a href="#using-the-uninstall-script">Using the Uninstall Script</a></li>
        <li><a href="#what-does-the-uninstall-do">What Does the Uninstall Do?</a></li>
        <li><a href="#manual-uninstallation">Manual Uninstallation</a></li>
      </ul>
    </li>
    <li>
      <a href="#upcoming-features">Upcoming Features</a>
    </li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#technologies-used">Technologies Used</a></li>
    <li><a href="#special-thanks">Special thanks</a></li>
  </ol>
</details>

<!-- ABOUT THE PROJECT -->

## About the Project

_A modern tool for parsing and analyzing Squid logs, providing a user-friendly dashboard to visualize real-time connection data. This project helps network administrators monitor and manage Squid proxy connections effectively._

**You can view the example [here](https://github.com/kaelthasmanu/SquidStats/tree/main/assets "Examples").**

<div align="center">
  <img src="https://github.com/kaelthasmanu/SquidStats/blob/main/assets/photo_2025-03-16_10-33-06.jpg" 
       alt="fig1" 
       width="65%" 
       style="min-width: 300px; max-width: 800px; border: 1px solid #ddd; border-radius: 6px;"/>
</div>
<div align="center">
  <img src="https://github.com/kaelthasmanu/SquidStats/blob/main/assets/photo_2025-04-04_15-45-33.jpg" 
       alt="fig2" 
       width="65%" 
       style="min-width: 300px; max-width: 800px; border: 1px solid #ddd; border-radius: 6px;"/>
</div>
<div align="center">
  <img src="https://github.com/kaelthasmanu/SquidStats/blob/main/assets/photo_2025-04-21_02-13-38.jpg" 
       alt="fig3" 
       width="65%" 
       style="min-width: 300px; max-width: 800px; border: 1px solid #ddd; border-radius: 6px;"/>
</div>

### Goals of this project :

- **_Real-time Log Parsing_**: Parses active Squid connections and displays detailed information.
- **_User Monitoring_**: Identifies connections by username, URI, and log type.
- **_Metrics Overview_**:
  - Total read and written data for each connection.
  - Number of requests per connection.
  - Delay pool usage.
- **_Interactive Dashboard_**: Clean interface for easy data interpretation.
- **_Squid Cache Statistics_**:
  - Stored entries.
  - Used and free capacity
  - Maximum and current cache size
  - Disk space and inode usage
  - Age of cached objects
- **_Logs Users_**:
  - User activity monitoring 👥
  - Beautiful visualizations 📊
  - Advanced filtering & search 🔍
  - Paginated results 📄
- **_Top Graphs_**:
  - Top 20 Users Activity
  - Top 20 Users Data Usage
  - Total Users
  - Total Transmitted Data
  - Total Request
  - And More...
- **_Quota System_**:
  - Quota per users
  - Quota per group
- **_Cautive Portal_**
- **_And More_**

## <a href="#readme-top"><img align="right" border="0" src="https://github.com/kaelthasmanu/SquidStats/blob/main/assets/up_arrow.png" width="22" ></a>

<!-- GETTING STARTED -->

## Getting Started

[![SquidStat](https://img.shields.io/badge/Web-Project-teal.svg?colorA=teal&colorB=red&style=for-the-badge)](https://github.com/kaelthasmanu/SquidStats/)

**The entire installation process in more detail can be found [here](https://www.sysadminsdecuba.com/2025/04/squidstat-analizador-de-logs-de-squid-diferente-y-100-cubano/).**

### Prerequisites

- Python 3.14+
- Squid proxy server

```bash
apt install git python3 python3-pip python3-venv libmariadb-dev curl
```

### Docker Compose

Docker Compose is useful when SquidStats and Squid run on the same host. Docker
and the Compose plugin are required. The compose file reads configuration from
`.env`, mounts the application logs, persists the SQLite database in
`./SquidStats`, and exposes the web panel on port `5000`.

1. Extract the release and enter its directory:

   ```bash
   sudo mkdir -p /opt/containers/squidstats
   sudo tar -xf squidstats.tar -C /opt/containers/squidstats
   cd /opt/containers/squidstats
   ```

2. Create the persistent database directory and environment file:

   ```bash
   mkdir -p SquidStats logs
   cp example.env .env
   ```

   Set at least `FIRST_PASSWORD`, `DATABASE_STRING_CONNECTION=/opt/SquidStats/squidstats.db`,
   `SQUID_LOG=/var/log/squid/access.log`, `SQUID_CACHE_LOG=/var/log/squid/cache.log`,
   `SQUID_CONFIG_PATH=/etc/squid/squid.conf`, `ACL_FILES_DIR=/etc/squid/squid.d`,
   `LISTEN_HOST=0.0.0.0`, and `LISTEN_PORT=5000` in `.env`.

3. Build and start the application:

   ```bash
   docker compose build --no-cache
   docker compose up -d
   docker compose logs -f squidstats
   ```

   The default mounts expect Squid configuration and logs in `/etc/squid` and
   `/var/log/squid`. Override `SQUID_CONFIG_DIR`, `SQUID_LOG_DIR`, or
   `DATABASE_DIR` in the shell when the host uses different locations. The
   Squid log mount is read-only; the configuration mount is writable only
   because the administration features may update Squid configuration.

   Open `http://<server>:5000`. Keep `.env` private and replace the example
   password before exposing the panel.

#### 🔧 Cache Manager Configuration (Critical for SquidStats)

**SquidStats requires proper Cache Manager configuration to function correctly.** Please follow the [official Squid Cache Manager documentation](https://wiki.squid-cache.org/Features/CacheManager/Index) for complete setup.

**Essential Configuration Steps(Versions higher than 7 do not require the ACL, only the Access Manager part):**

1. **Configure Cache Manager Access Controls** in `/etc/squid/squid.conf`:
   ```bash
   # Allow localhost access to cache manager
   acl manager proto cache_object
   acl localhost src 127.0.0.1/32 ::1
   
   # Basic cache manager access
   http_access allow localhost manager
   http_access deny manager
   ```

2. **Configure Remote Access** (if SquidStats runs on different server):
   ```bash
   # Replace 192.168.1.100 with your SquidStats server IP
   acl managerAdmin src 192.168.1.100
   http_access allow managerAdmin manager
   ```

3. **Verify Cache Manager is Working**:
   ```bash
   # Test cache manager access
   curl http://127.0.0.1:3128/squid-internal-mgr/menu
   
   # Or using squidclient
   squidclient -h 127.0.0.1 -p 3128 mgr:info
   ```

**Why This Configuration is Critical:**

- **Real-time Statistics**: SquidStats uses Cache Manager to retrieve live proxy statistics, active connections, and performance metrics
- **Cache Information**: Provides data about cached objects, memory usage, disk utilization, and hit ratios
- **Connection Monitoring**: Enables monitoring of active client connections and bandwidth usage
- **Administrative Functions**: Allows SquidStats to perform cache management operations like cache refresh and statistics retrieval

**⚠️ Security Note:** The Cache Manager provides sensitive information about your proxy server. Always restrict access to trusted IP addresses and consider using authentication for production environments.

When Cache Manager authentication is enabled, set `SQUID_MGR_PASS` in SquidStats' `.env`.

**Common Issues Without Proper Configuration:**
- Empty or missing statistics in SquidStats dashboard
- "Connection refused" errors when accessing cache data
- Missing real-time connection information
- Incomplete bandwidth and user activity reports

<a name="kerberos-spnego"></a>
#### Kerberos / SPNEGO Authentication (Explicit Proxy)

Kerberos uses HTTP <code>Negotiate</code>, so Squid must operate as an <strong>explicit/forward proxy</strong>, not a transparent/intercepting proxy. Configure the browser or PAC file with the proxy FQDN, for example <code>http://inutil.cu:3128</code>; that exact name must match the SPN.

Before applying it, verify that the installed Squid package includes <code>negotiate_kerberos_auth</code>, confirm the helper path for your distribution, and install the Kerberos client tools. This setup uses <code>auth_param</code>, available in auth-enabled Squid releases through v7; Squid v8 no longer supports that directive. In Active Directory, <code>HTTP/inutil.cu</code> must be a unique SPN on the service account; the keytab must contain the exact matching principal, <code>HTTP/inutil.cu@INUTIL.CU</code>, and be readable by the user that runs Squid. The panel uses <code>cache_effective_user</code> or the default user reported by the runtime to check this; declare <code>cache_effective_user</code> if it cannot determine one. DNS, the FQDN configured on clients, and the realm must also agree. Do not use an IP address or an alias without a corresponding SPN. The full <code>@REALM</code> form is preferred; <code>HTTP/inutil.cu</code> without a realm is also helper syntax when Kerberos has the correct default realm.

Add <strong>one active</strong> <code>negotiate</code> helper and adjust the paths, FQDN, realm, and allowed network:

~~~conf
# Do not enable an NTLM alternative or a second negotiate helper at the same time.
auth_param negotiate program /usr/lib/squid/negotiate_kerberos_auth -k /var/run/squid/HTTP.keytab -s HTTP/inutil.cu@INUTIL.CU
auth_param negotiate children 10 startup=5 idle=3
auth_param negotiate keep_alive on

# Any valid Kerberos identity satisfies this ACL.
acl kerberos_auth proxy_auth REQUIRED

# Keep port/security denies and Cache Manager exceptions above this rule.
# This challenges unauthenticated clients before an allow such as localnet.
http_access deny !kerberos_auth
http_access allow localnet
http_access deny all
~~~

<code>http_access</code> order is critical: Cache Manager exceptions (<code>http_access allow ... manager</code> and <code>http_access deny manager</code>) and existing port/security denies must remain before the Kerberos rule, which must be before the first client <code>allow</code> and the final <code>http_access deny all</code>. The negated rule <code>http_access deny !kerberos_auth</code> makes Squid issue the authentication challenge before a later <code>allow localnet</code>; a lone <code>allow kerberos_auth</code> is not enough for all clients. The example is literal <code>squid.conf</code> syntax: use <code>auth_param</code> and <code>keep_alive</code>, <strong>not</strong> Markdown-escaped <code>auth\_param</code> or <code>keep\_alive</code>.

In the administration panel, open <code>/admin/kerberos-config</code> to set <code>helper_path</code>, <code>keytab_path</code>, <code>service_principal</code>, <code>children</code>/<code>startup</code>/<code>idle</code>, <code>keep_alive</code>, optional realm stripping, the ACL, and its access rule. Review the generated block, apply the rule, and reload Squid only after <code>sudo squid -f /path/to/squid.conf -k parse</code> succeeds; then run <code>sudo systemctl reload squid</code> (or your distribution's reload mechanism). Realm stripping changes the identity seen by logs and quotas: with <code>-r</code> it is normally <code>user</code>; without it it is normally <code>user@REALM</code>, so keep quota entries consistent with that choice.

<strong>Debian package:</strong> the bundled unit runs the application without privileges and protects <code>/etc/squid</code> with <code>ProtectSystem=full</code>. The Kerberos page is therefore manual-only: it can generate and copy a preview, but cannot write <code>squid.conf</code> or keytabs. Apply the block through a controlled administrative procedure. Other deployments retain managed mode unless they set this variable. <code>SQUIDSTATS_SQUID_CONFIG_WRITE_MODE=managed</code> is an explicit opt-in only after deploying a separate, narrowly scoped and audited privileged mechanism; changing that variable alone does not grant permission. Do not give the web process broad write access to <code>/etc/squid</code> or broad access to keytabs.

When Squid runs in Docker, the <code>SQUID_CONFIG_PATH</code> edited by SquidStats must be mounted at the configuration file actually loaded by the container (for example, <code>./squid.conf:/etc/squid/squid.conf</code>). If the configuration is modular, mount the directory containing <code>50_auth.conf</code> and <code>120_http_access.conf</code> too; mounting only the main file is not enough. Set <code>SQUID_RUNTIME=docker</code> so checks and reloads run inside the container; this is required rather than relying on <code>auto</code> when a host Squid binary also exists. <code>SQUID_DOCKER_CONTAINER=squid_proxy</code> is the default, and <code>SQUID_CONTAINER_CONFIG_PATH</code> is only needed when Squid uses a different internal path. SquidStats needs Docker CLI/socket access for those checks. Mount the keytab securely in the container—the panel never copies it.

Do not use the <code>squid.conf</code> split operation while Kerberos/Negotiate is active. SquidStats blocks it to avoid changing <code>include</code> order or separating managed blocks; migrate or disable Kerberos from this screen before splitting the configuration.

### Installation Script

1. Install with script:
```bash
 curl -fsSL https://github.com/kaelthasmanu/SquidStats/releases/download/2.6.1/install.sh | sudo bash
```
or
```bash
  wget -qO- https://github.com/kaelthasmanu/SquidStats/releases/download/2.6.1/install.sh | sudo bash
```

#### Installation Options
The installer now supports multiple modes:

```bash
# Full installation (interactive)
sudo ./install.sh

# Update existing installation
sudo ./install.sh --update

# Show help
./install.sh --help
```

## Installation(.deb installation is current beta)
SquidStats can be installed using prebuilt `.deb` packages or by using the official Ubuntu PPA repository.

**Important:** The `.deb` package installations are **not compatible** with the script-based installation. You must choose **one or the other** — do not combine them. Install SquidStats using only one of the two methods.

### Installation via `.deb` package

1. Visit the project's **Releases** page: [https://github.com/kaelthasmanu/SquidStats/releases](https://github.com/kaelthasmanu/SquidStats/releases)
2. Download the package that matches your distribution and version. Currently available packages include:
   - Debian 12
   - Debian 13
   - Ubuntu 24.04 LTS
   - Ubuntu 26.04 LTS

> **Note:** Package names include the SquidStats version number and may change between releases. Always download the latest version available for your distribution.

3. Install the downloaded package:

```bash
sudo dpkg -i squidstats_*.deb
```

4. If the system reports unmet dependencies, install them with:

```bash
sudo apt install -f
```

---

### Installation from the official PPA (Ubuntu)
The recommended way to install SquidStats on Ubuntu is via the official PPA, which allows you to receive updates automatically through the system package manager.

#### Add the repository

```bash
sudo add-apt-repository ppa:kaelthasmanu/squidstats
sudo apt update
```

#### Install SquidStats

```bash
sudo apt install squidstats
```

---

## Update
If SquidStats was installed from the PPA, new versions will be available through the system updates:

```bash
sudo apt update
sudo apt upgrade
```

---

## Verify installation
To verify the installation was successful:

```bash
squidstats --version
```

If the command returns the installed version, SquidStats is ready to use.

## <a href="#readme-top"><img align="right" border="0" src="https://github.com/kaelthasmanu/SquidStats/blob/main/assets/up_arrow.png" width="22" ></a>

### Installation Manual(The hard way)

1. Clone the repository:
   ```bash
   mkdir -p /opt/SquidStats
   git clone https://github.com/kaelthasmanu/SquidStats.git /opt/SquidStats
   ```
2. Creating a virtual environment (venv):

```bash
 cd /opt/SquidStats/
 python3 -m venv "/opt/SquidStats/venv"
 source venv/bin/activate
 pip install --upgrade pip
```

3. Install requeriments python with pip or pip3:

```bash
  pip install -r /opt/SquidStats/requirements.txt
```

4. Create a .env file in the project root and add the following content:\
    Note: for use MARIADB need your own database running
   ```bash
   # Application Version
   VERSION="2.6.1"
   
   # Security Keys
   # Generate with: python3 -c 'import secrets; print(secrets.token_hex(32))'
   SECRET_KEY="your-secret-key-here"  
   
   # Squid Configuration
   SQUID_HOST="127.0.0.1"
   SQUID_PORT="3128"
   SQUID_LOG="/var/log/squid/access.log"
   SQUID_CACHE_LOG="/var/log/squid/cache.log"
   SQUID_CONFIG_PATH="/etc/squid/squid.conf"
   ACL_FILES_DIR="/etc/squid/acls"

   # Optional Cache Manager credentials (use an empty user for password-only auth)
   SQUID_MGR_PASS=""
   
   # Database Configuration
   # Options: SQLITE or MARIADB or MYSQL or POSTGRESQL
   DATABASE_TYPE="SQLITE"  
   # For SQLite: directory path
   DATABASE_STRING_CONNECTION="/opt/SquidStats/squidstats.db" 
   # For MariaDB/MySQL: connection string -> mysql+pymysql://user:pass@host:port/db
   # For Postgresql: connection string -> postgresql+psycopg2://user:pass@127.0.0.1:5432/squidstats
   
   # Flask Application Settings
   FLASK_DEBUG="False"  # Set to True only for development
   LISTEN_HOST="0.0.0.0"
   LISTEN_PORT="5000"
   REFRESH_INTERVAL="60"
   
   # Authentication & Security
   # Initial admin password (change after first login)
   FIRST_PASSWORD="mipassword"  
   JWT_EXPIRY_HOURS="24"
   MAX_LOGIN_ATTEMPTS="5"
   LOCKOUT_DURATION_MINUTES="15"
   
   # Blacklist Configuration
   BLACKLIST_DOMAINS="facebook.com,twitter.com,instagram.com,tiktok.com,youtube.com,netflix.com"
   
   # Proxy Configuration (Optional)
   # Example: http://proxy.example.com:8080
   HTTP_PROXY=""  
   # Example: https://proxy.example.com:8443
   HTTPS_PROXY="" 
   # Comma-separated list of hosts to bypass proxy
   NO_PROXY=""  
   ```
  
  ### Forwarding Squid logs from a remote Squid host (important)

  If you install SquidStats on a different machine than the Squid proxy (i.e. Squid is not local
  on the SquidStats server), you must ensure that the Squid access log (/var/log/squid/access.log)
  is available on the SquidStats server. The recommended and reliable way to do this is to forward
  Squid's log entries via syslog (rsyslog or syslog-ng) from the proxy host to the SquidStats host.

  Below are example configurations for both sending (on the Squid proxy host) and receiving
  (on the SquidStats server). Adjust IP addresses, ports and file paths to your environment.

  NOTE: forwarding logs avoids copying files and ensures live updates for the dashboard.

  - Using rsyslog (proxy = 192.168.1.10, squidstats = 192.168.1.20)

    On the Squid proxy (send): edit `/etc/rsyslog.d/30-squid.conf` and add:

    ```conf
    # rsyslog - forward squid access log lines to remote host
    # create a local file watch (imfile) to read Squid access.log
    module(load="imfile" PollingInterval="10")
    input(type="imfile"
          File="/var/log/squid/access.log"
          Tag="squid_access:"
          Severity="info"
          Facility="local0")

    # forward to remote syslog collector
    *.* @@192.168.1.20:514
    ```

    On the SquidStats server (receive): enable UDP/TCP syslog reception and store to file.
    Example `/etc/rsyslog.d/10-remote.conf`:

    ```conf
    # rsyslog - accept remote logs
    module(load="imudp")
    input(type="imudp" port="514")

    # store squid forwarded logs
    if $programname == 'squid_access' or $syslogtag contains 'squid_access' then {
        /var/log/remote/squid/access.log
        stop
    }
    ```

    Create the directory and set permissions:
    ```bash
    sudo mkdir -p /var/log/remote/squid
    sudo chown syslog:adm /var/log/remote/squid
    sudo systemctl restart rsyslog
    ```

  - Using syslog-ng (proxy send):

    Edit `/etc/syslog-ng/conf.d/squid-forward.conf` on the proxy host:

    ```conf
    source s_squid { file("/var/log/squid/access.log" follow-freq(1)); };
    destination d_remote { tcp("192.168.1.20" port(514)); };
    log { source(s_squid); destination(d_remote); };
    ```

    On the SquidStats server (receive) with syslog-ng, accept and write to disk:

    ```conf
    source s_network { tcp(port(514)); }; 
    destination d_squid { file("/var/log/remote/squid/access.log"); }; 
    filter f_squid { program("squid_access") or match("^\d+\.\d+\.\d+\.\d+ .*squid" type("regexp")); };
    log { source(s_network); filter(f_squid); destination(d_squid); }; 
    ```

  - Firewall and permissions

    - Open port 514 (or the port you choose) on the SquidStats server and allow the proxy host to connect.
    - Use TCP if you care about delivery guarantees; UDP is faster but lossy.
    - Ensure the syslog daemon user can write to the destination directory (`/var/log/remote/squid`).

  - Update `SQUID_HOST` in `.env`

    - If you forward logs, set `SQUID_HOST` in the SquidStats `.env` to the IP of the original Squid host
      or keep it as `127.0.0.1` if SquidStats will process them as local files (i.e., they are written
      under `/var/log/remote/squid/access.log` locally).

  Examples & notes

  - This approach is preferred over mounting remote filesystems or using scp/rsync cron jobs because
    it provides near real-time updates and is resilient to log rotation when configured correctly.

5. Run App with python or python3 🚀:

```bash
  python3 app.py
```

6. With your preferred browser, visit the installation URL:

```bash
  http://ip/hostname:5000
```

## <a href="#readme-top"><img align="right" border="0" src="https://github.com/kaelthasmanu/SquidStats/blob/main/assets/up_arrow.png" width="22" ></a>

## 🔀 Multi-Proxy Mode (Load Balancing)

SquidStats can monitor **multiple Squid proxies simultaneously**, aggregating their active connections into a single unified dashboard view.

### How It Works

When `SQUID_HOSTS` is set, SquidStats queries all listed proxies **in parallel** on every refresh. It then:

- Merges the active connections from all nodes into one view.
- Shows a **status bar** at the top of the dashboard indicating whether each proxy is reachable (green) or not (red).
- Adds **filter buttons** so you can isolate connections by proxy node.
- Tags each user/connection row with the originating proxy.

If `SQUID_HOSTS` is not set, SquidStats falls back to the single `SQUID_HOST` / `SQUID_PORT` values (fully backward-compatible).

### Configuration

Edit your `.env` file and set `SQUID_HOSTS` as a comma-separated list of `host:port` entries:

```bash
# Single proxy (default behaviour — keep using these)
SQUID_HOST="192.168.1.10"
SQUID_PORT="3128"

# Multi-proxy: uncomment and list all your Squid nodes.
# This overrides SQUID_HOST / SQUID_PORT for the connections page.
# Supports plain IPv4, hostnames, and IPv6 literals ([::1]:3128).
SQUID_HOSTS="192.168.1.10:3128,192.168.1.11:3128,192.168.1.12:3128"
```

> **Note:** Each Squid node must be configured to allow Cache Manager access from the SquidStats server IP. See the [Cache Manager Configuration](#-cache-manager-configuration-critical-for-squidstats) section above.

### Dashboard in Multi-Proxy Mode

| Feature | Description |
|---|---|
| **Proxy status bar** | At the top of the connections page, each proxy shows a green ✅ or red ❌ badge. |
| **Filter tabs** | Click a proxy label to show only the connections coming from that node. |
| **Proxy badge per user** | Each user accordion shows which proxy their connections were fetched from. |
| **Proxy column in table** | Each individual connection row has a "Proxy" column identifying its source node. |
| **Squid status card** | Replaced by the status bar in multi-proxy mode to avoid redundancy. |

## Accessing the Admin Panel

To access the admin panel, you need to configure the initial password and restart the service.

1. Edit the `.env` file using your preferred editor (vi, vim, or nano). Here's an example using nano:

   ```bash
   nano .env
   ```

   Add or modify the following line in the `.env` file:

   ```bash
   FIRST_PASSWORD="mipassword"
   ```

   Save the file and exit the editor (in nano, press Ctrl+X, then Y, then Enter).

2. Restart the SquidStats service:

   ```bash
   sudo systemctl restart squidstats.service
   ```

3. Access the admin panel by visiting `http://your-ip:your-port/admin` in your browser.

4. Log in with the username `admin` and the password you set in `FIRST_PASSWORD` (in this example, "mipassword").

## <a href="#readme-top"><img align="right" border="0" src="https://github.com/kaelthasmanu/SquidStats/blob/main/assets/up_arrow.png" width="22" ></a>

## 📱 Telegram Notifications Setup (Optional)

SquidStats supports sending notifications via Telegram. This feature allows you to receive real-time alerts about security events, system status, and important activities directly on your Telegram account or groups.

### Prerequisites

- A Telegram account
- Telegram API credentials (from [my.telegram.org](https://my.telegram.org))
- Optional: A Telegram Bot Token (from [@BotFather](https://t.me/botfather))

### Getting Telegram API Credentials

1. Visit [https://my.telegram.org](https://my.telegram.org)
2. Log in with your phone number
3. Go to **API development tools**
4. Create a new application
5. Copy your `api_id` and `api_hash`

### Configuration

Edit your `.env` file and configure the Telegram variables:

```bash
# Enable Telegram notifications
TELEGRAM_ENABLED="true"

# API Credentials from my.telegram.org
TELEGRAM_API_ID="your_api_id"
TELEGRAM_API_HASH="your_api_hash"

# Optional: Bot Token from @BotFather (recommended for production)
TELEGRAM_BOT_TOKEN="123456789:ABCdefGHIjklMNOpqrsTUVwxyz"

# Optional: Your phone number (format: +1234567890)
TELEGRAM_PHONE="+1234567890"

# Session name for storing Telegram connection
TELEGRAM_SESSION_NAME="squidstats_bot"

# Recipients (comma-separated)
# Can be: usernames (@username), phone numbers (+1234567890), or chat IDs (-1001234567890)
TELEGRAM_RECIPIENTS="@your_username,-1001234567890"
```

### Finding Chat IDs

To send notifications to groups or channels, you need their chat ID:

1. Add your bot to the group/channel
2. Send a message in the group
3. Visit: `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates`
4. Look for `"chat":{"id":-1001234567890}` in the response

### Proxy Support

If SquidStats runs behind a proxy, configure the proxy settings:

```bash
HTTP_PROXY="http://proxy.example.com:8080"
HTTPS_PROXY="https://proxy.example.com:8443"
NO_PROXY="localhost,127.0.0.1"
```

## <a href="#readme-top"><img align="right" border="0" src="https://github.com/kaelthasmanu/SquidStats/blob/main/assets/up_arrow.png" width="22" ></a>

### Resetting forgotten password (localhost only)

If you lose the admin password, you can reset it from the server where SquidStats runs (localhost only):

1) Make sure the app is running (default listens on `127.0.0.1:5000`, or the `LISTEN_PORT` you set in `.env`).
2) Run this from the SquidStats host:

```bash
curl -X POST http://127.0.0.1:5000/auth/reset-password \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "new_password": "NewSecurePass123"}'
```

Notes:
- Must be executed on localhost; remote calls are rejected.
- `new_password` must be at least 8 characters.
- You can also send form data if preferred:
  ```bash
  curl -X POST http://127.0.0.1:5000/auth/reset-password \
    -d "username=admin" \
    -d "new_password=NewSecurePass123"
  ```

#### Resetting a client's connections

The **Reset connections** action in a user's menu terminates the active
network states associated with that user's IP address. This is an operating
system operation, not a Squid reconfiguration, and requires root-equivalent
privileges:

- **Linux:** install `conntrack` (`apt install conntrack`) and grant
  SquidStats the required access to the binary. SquidStats runs
  `conntrack -D -s IP`.
- **macOS/BSD:** the action uses `pfctl -k IP`; PF must be enabled, and the
  process must be allowed to run `pfctl` with administrative privileges.
- **Other systems:** the interface reports that this capability is not
  available without modifying any connections.

On Linux, add the following `iptables` rules on the Squid proxy host so that
`conntrack` can track the proxy connections on port 3128:

```bash
iptables -t filter -I INPUT -p tcp --dport 3128 -m state --state NEW,ESTABLISHED -j ACCEPT
iptables -t filter -I OUTPUT -p tcp --sport 3128 -m state --state ESTABLISHED -j ACCEPT
iptables -t filter -I FORWARD -p tcp --dport 3128 -j ACCEPT
iptables -t filter -I FORWARD -p tcp --sport 3128 -j ACCEPT
```

Resetting only affects states tracked by the host firewall. In a Docker
installation, or when Squid is behind another NAT device, the operation must
run on the host that actually maintains those states; otherwise, client
connections cannot be closed by IP address.

### ⚠️ First Execution Alert ⚠️

Warning: 🚨 The first execution may cause high CPU usage.

### Update project(web) with Script

1. Get Script With curl o wget:

```bash
 wget https://github.com/kaelthasmanu/SquidStats/releases/download/2.6.1/install.sh
```

2. Add permission execution:

```bash
 sudo chmod +x install.sh
```

3. Execute the script with parameters update:

```bash
 sudo ./install.sh --update
```

🕒 Run on System Startup
To ensure the application starts automatically when the system boot :

1. Copy file service:

```bash
  cp ./utils/squidstats.service /etc/systemd/system/squidstats.service
```

2. Restart daemons:

```bash
  systemctl daemon-reload
```

3. Enable service:

```bash
  systemctl enable squidstats.service
```

3. Start service:

```bash
  systemctl start squidstats.service
```

## <a href="#readme-top"><img align="right" border="0" src="https://github.com/kaelthasmanu/SquidStats/blob/main/assets/up_arrow.png" width="22" ></a>

## Testing Information

This software has been thoroughly tested and is compatible with Squid version 6.12+ in the following distributions:

- **Ubuntu**: 24.04 LTS and 26.04 LTS
- **Debian**: 12 and 13
- **Alpine Linux**: 3.23.3

Please ensure your Squid installation matches this version or newer for optimal performance. For Docker container environments, Alpine Linux 3.23.3 is recommended due to its small size and compatibility.

## Uninstall SquidStats

The installation script now includes a complete uninstall option that cleans all system components:

### Using the Uninstall Script

1. Get the installation script (if you don't have it):

```bash
wget https://github.com/kaelthasmanu/SquidStats/releases/download/1.0/install.sh
chmod +x install.sh
```

2. Run the uninstallation:

```bash
sudo ./install.sh --uninstall
```

### What Does the Uninstall Do?

The **COMPLETE** uninstallation performs the following actions:

- **🛑 Stops and disables** the systemd service `squidstats.service`
- **🗑️ Removes files** from the `/opt/squidstats` directory
- **⚠️ Requires confirmation** from user before proceeding

### Manual Uninstallation

If you prefer to uninstall manually:

```bash
# Stop and disable service
sudo systemctl stop squidstats.service
sudo systemctl disable squidstats.service
sudo rm -f /etc/systemd/system/squidstats.service
sudo systemctl daemon-reload

# Remove project files
sudo rm -rf /opt/squidstats
```

### ⚠️ Important Note about Uninstallation

- Uninstallation will **permanently delete** all SquidStats data and configurations
- It's recommended to **backup** any custom configurations before uninstalling

### Upcoming Features

- **Optimization and Performance** ⚡
  - Enhanced data caching
  - Historical log compression
  - ~~Multi-proxy support~~ ✅ **Implemented** — see [Multi-Proxy Mode](#-multi-proxy-mode-load-balancing)

## Contributing

1. Fork the repository:
   ```bash
   git checkout -b feature-name
   ```
   2.Create a new branch for your feature or fix:

```bash
git checkout -b feature-name
```

3.Commit your changes and push the branch:

```bash
git push origin feature-name
```

4.Open a pull request.

## License

_The SquidStats project is released under the <a href="https://github.com/kaelthasmanu/SquidStats/blob/master/LICENSE.md">MIT</a> license._

<!-- CONTACT -->

## Contact

> **_Need help?_**
> **_Feel free to contact me 📨 [manuelalberto.gorrin@gmail.com](mailto:manuelalberto.gorrin@gmail.com?Subject=SquidStats_issues)_**
> **_You can also reach me on Telegram: [@king_0f_deathhh](https://t.me/king_0f_deathhh)_**

## Technologies Used

Backend: Python, Flask  
Frontend: HTML, CSS, JavaScript

## Special thanks

- _To the Cuban Sysadmins community._
- _To everyone who gave me his help when I had doubts._

## <a href="#readme-top"><img align="right" border="0" src="https://github.com/kaelthasmanu/SquidStats/blob/main/assets/up_arrow.png" width="22" ></a>
