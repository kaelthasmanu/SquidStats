# Restablecer contraseña olvidada

Si olvidaste la contraseña de administrador, puedes restablecerla desde el servidor donde se ejecuta SquidStats (solo localhost):

1. Asegúrate de que la aplicación esté ejecutándose (por defecto escucha en `127.0.0.1:5000`, o en el `LISTEN_PORT` que hayas configurado en `.env`).
2. Ejecuta este comando desde el host de SquidStats:

```bash
curl -X POST http://127.0.0.1:5000/auth/reset-password \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "new_password": "NuevaClaveSegura123"}'
```

## Notas

- La solicitud debe ejecutarse en localhost; las llamadas remotas son rechazadas.
- `new_password` debe tener al menos 8 caracteres.
- También puedes enviar los datos como formulario:

  ```bash
  curl -X POST http://127.0.0.1:5000/auth/reset-password \
    -d "username=admin" \
    -d "new_password=NuevaClaveSegura123"
  ```
