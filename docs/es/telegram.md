# Configuración de Notificaciones de Telegram (Opcional)

SquidStats soporta el envío de notificaciones vía Telegram. Esta característica te permite recibir alertas en tiempo real sobre eventos de seguridad, estado del sistema y actividades importantes directamente en tu cuenta o grupos de Telegram.

## Prerrequisitos

- Una cuenta de Telegram
- Credenciales API de Telegram (de [my.telegram.org](https://my.telegram.org))
- Opcional: Un Token de Bot de Telegram (de [@BotFather](https://t.me/botfather))

## Obtener Credenciales de Telegram API

1. Visita [https://my.telegram.org](https://my.telegram.org)
2. Inicia sesión con tu número de teléfono
3. Ve a **API development tools**
4. Crea una nueva aplicación
5. Copia tu `api_id` y `api_hash`

## Configuración

Edita tu archivo `.env` y configura las variables de Telegram:

```bash
# Habilitar notificaciones de Telegram
TELEGRAM_ENABLED="true"

# Credenciales API de my.telegram.org
TELEGRAM_API_ID="tu_api_id"
TELEGRAM_API_HASH="tu_api_hash"

# Opcional: Token de Bot de @BotFather (recomendado para producción)
TELEGRAM_BOT_TOKEN="123456789:ABCdefGHIjklMNOpqrsTUVwxyz"

# Opcional: Tu número de teléfono (formato: +1234567890)
TELEGRAM_PHONE="+1234567890"

# Nombre de sesión para almacenar la conexión de Telegram
TELEGRAM_SESSION_NAME="squidstats_bot"

# Destinatarios (separados por comas)
# Pueden ser: nombres de usuario (@username), números de teléfono (+1234567890) o chat IDs (-1001234567890)
TELEGRAM_RECIPIENTS="@tu_usuario,-1001234567890"
```

## Encontrar Chat IDs

Para enviar notificaciones a grupos o canales, necesitas su chat ID:

1. Agrega tu bot al grupo/canal
2. Envía un mensaje en el grupo
3. Visita: `https://api.telegram.org/bot<TU_BOT_TOKEN>/getUpdates`
4. Busca `"chat":{"id":-1001234567890}` en la respuesta

## Probar la Configuración

Después de la configuración, puedes probar las notificaciones de Telegram desde el panel de admin:

1. Ve a **Configuración → Telegram**
2. Verifica tus configuraciones
3. Haz clic en **"Reiniciar Servicio"** para aplicar los cambios sin reiniciar la app

## Características

- 🔔 Notificaciones en tiempo real para eventos de seguridad
- 📊 Alertas de estado del sistema
- 🚨 Notificaciones de errores críticos
- 👥 Alertas de actividad de usuarios
- 🔄 Recarga dinámica de configuración (sin necesidad de reinicio)

## Soporte de Proxy

Si SquidStats corre detrás de un proxy, configura los ajustes de proxy:

```bash
HTTP_PROXY="http://proxy.example.com:8080"
HTTPS_PROXY="https://proxy.example.com:8443"
NO_PROXY="localhost,127.0.0.1"
```
