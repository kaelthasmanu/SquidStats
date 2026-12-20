# Telegram Notifications Setup (Optional)

SquidStats supports sending notifications via Telegram. This feature allows you to receive real-time alerts about security events, system status, and important activities directly on your Telegram account or groups.

## Prerequisites

- A Telegram account
- Telegram API credentials (from [my.telegram.org](https://my.telegram.org))
- Optional: A Telegram Bot Token (from [@BotFather](https://t.me/botfather))

## Getting Telegram API Credentials

1. Visit [https://my.telegram.org](https://my.telegram.org)
2. Log in with your phone number
3. Go to **API development tools**
4. Create a new application
5. Copy your `api_id` and `api_hash`

## Configuration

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

## Finding Chat IDs

To send notifications to groups or channels, you need their chat ID:

1. Add your bot to the group/channel
2. Send a message in the group
3. Visit: `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates`
4. Look for `"chat":{"id":-1001234567890}` in the response

## Proxy Support

If SquidStats runs behind a proxy, configure the proxy settings:

```bash
HTTP_PROXY="http://proxy.example.com:8080"
HTTPS_PROXY="https://proxy.example.com:8443"
NO_PROXY="localhost,127.0.0.1"
```
