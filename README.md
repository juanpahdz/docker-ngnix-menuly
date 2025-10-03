# 🌐 Menuly - Servidor Nginx Multi-Cliente

Un servidor Nginx dockerizado que sirve contenido específico para cada cliente basado en subdominios. Configurado para el dominio **menuly.calificame.co** con soporte completo para múltiples clientes.

## 🚀 Características

- ✅ **Subdominios automáticos**: Cada cliente tiene su propio subdominio en menuly.calificame.co
- ✅ **Estructura modular**: Cada cliente tiene su carpeta con HTML, CSS y JS
- ✅ **Docker Ready**: Completamente dockerizado para fácil despliegue
- ✅ **Compatible con Dokploy**: Listo para desplegar en Dokploy
- ✅ **Desarrollo local**: Funciona con `.localhost` para desarrollo
- ✅ **Logs detallados**: Monitoreo completo del tráfico por cliente
- ✅ **Administración web**: Panel simple para gestionar clientes
- ✅ **Scripts automatizados**: Creación automática de nuevos clientes
- ✅ **Dominio personalizado**: Configurado para menuly.calificame.co

## 📁 Estructura del Proyecto

```
ngnix/
├── clients/                    # Carpetas de clientes
│   ├── default/               # Página principal
│   ├── cliente1/              # Cliente 1
│   ├── cliente2/              # Cliente 2 (tienda online)
│   └── admin/                 # Panel de administración
├── nginx/                     # Configuración Nginx
│   ├── nginx.conf             # Configuración principal
│   └── conf.d/
│       └── default.conf       # Configuración de subdominios
├── scripts/                   # Scripts de utilidad
│   ├── entrypoint.sh          # Script de inicialización
│   ├── create-client.js       # Crear nuevos clientes
│   └── test-setup.js          # Probar configuración
├── logs/                      # Logs de Nginx
├── docker-compose.yml         # Configuración Docker Compose
├── Dockerfile                 # Imagen personalizada de Nginx
├── .env                       # Variables de entorno
└── package.json               # Scripts NPM
```

## 🛠️ Instalación y Configuración

### Prerrequisitos

- Docker y Docker Compose instalados
- Node.js (opcional, para scripts de utilidad)

### 1. Clona o descarga el proyecto

```bash
# Si tienes Git
git clone <tu-repositorio>
cd ngnix

# O simplemente usa los archivos que ya tienes
```

### 2. Configuración inicial

```bash
# Instalar dependencias (opcional)
npm install

# Configurar variables de entorno
cp .env.example .env  # Si tienes un archivo ejemplo
# Edita .env con tu configuración
```

### 3. Construir y ejecutar

```bash
# Construir las imágenes
npm run build

# Iniciar el servidor
npm run start

# Ver logs en tiempo real
npm run logs
```

### 4. Probar la configuración

```bash
# Ejecutar pruebas automáticas
npm run test
```

## 🌐 URLs de Acceso

### Desarrollo Local

- **Principal**: http://localhost
- **Cliente 1**: http://cliente1.localhost  
- **Cliente 2**: http://cliente2.localhost
- **Admin**: http://localhost/admin/clientes

### Producción (menuly.calificame.co)

- **Principal**: https://menuly.calificame.co
- **Cliente 1**: https://cliente1.menuly.calificame.co
- **Cliente 2**: https://cliente2.menuly.calificame.co
- **Admin**: https://menuly.calificame.co/admin/clientes

## 👥 Gestión de Clientes

### Crear un nuevo cliente

```bash
# Usando el script automatizado
npm run new-client nombre-cliente

# Ejemplo
npm run new-client restaurante-mario
```

Esto creará:
- Carpeta `clients/restaurante-mario/`
- Archivos `index.html`, `style.css`, `script.js`
- Configuración automática de subdominio

### Estructura de cada cliente

Cada cliente debe tener estos archivos en su carpeta:

```
clients/nombre-cliente/
├── index.html          # Página principal
├── style.css           # Estilos CSS
└── script.js           # JavaScript
```

### Personalizar un cliente

1. Ve a `clients/nombre-cliente/`
2. Edita los archivos HTML, CSS y JS
3. Los cambios se reflejan inmediatamente
4. Accede via `http://nombre-cliente.localhost`

## 🔧 Configuración Nginx

### Configuración de subdominios

El archivo `nginx/conf.d/default.conf` contiene la configuración que:

1. Captura el subdominio usando regex: `~^(?<subdomain>[^.]+)\.(?<domain>.+)$`
2. Mapea al directorio correspondiente: `/var/www/clients/$subdomain`
3. Maneja errores si el cliente no existe
4. Logs por separado para cada cliente

### Agregar dominios personalizados

Para producción, edita `nginx/conf.d/default.conf` y agrega:

```nginx
server {
    listen 80;
    server_name tudominio.com *.tudominio.com;
    # ... resto de configuración
}
```

## 🐳 Despliegue con Docker

### Desarrollo

```bash
# Iniciar en modo desarrollo
docker-compose up -d

# Ver logs
docker-compose logs -f nginx

# Parar
docker-compose down
```

### Producción

```bash
# Construir para producción
docker-compose build --no-cache

# Iniciar en producción
docker-compose up -d
```

## 🚀 Despliegue con Dokploy

### 1. Preparar para Dokploy

1. Sube tu código a un repositorio Git
2. Asegúrate de que el archivo `.env` esté configurado
3. El `docker-compose.yml` ya está optimizado para Dokploy

### 2. Configurar en Dokploy

1. **Crear nueva aplicación** en Dokploy
2. **Tipo**: Docker Compose
3. **Repositorio**: Tu repositorio Git
4. **Variables de entorno**:
   ```
   NGINX_HOST=tudominio.com
   COMPOSE_PROJECT_NAME=nginx-multicliente
   ```

### 3. Configurar DNS

En tu proveedor de DNS, crea registros:

```
A    tudominio.com         → IP_DE_TU_SERVIDOR
A    *.tudominio.com       → IP_DE_TU_SERVIDOR
```

### 4. SSL (Opcional)

Dokploy puede manejar SSL automáticamente con Let's Encrypt.

## 📊 Monitoreo y Logs

### Ver logs en tiempo real

```bash
# Todos los logs
npm run logs

# Solo logs de acceso
docker-compose exec nginx tail -f /var/log/nginx/access.log

# Solo logs de errores
docker-compose exec nginx tail -f /var/log/nginx/error.log
```

### Logs por cliente

Los logs incluyen información del subdominio para análisis por cliente:

```
192.168.1.1 - - [03/Oct/2024:10:30:00 +0000] "GET / HTTP/1.1" 200 1234 
"-" "Mozilla/5.0..." host: "cliente1.localhost" subdomain: "cliente1"
```

## 🛠️ Scripts Disponibles

```bash
npm run dev         # Iniciar en modo desarrollo
npm run build       # Construir imágenes Docker
npm run start       # Iniciar servidor
npm run stop        # Parar servidor
npm run restart     # Reiniciar servidor
npm run logs        # Ver logs en tiempo real
npm run shell       # Acceder al contenedor
npm run new-client  # Crear nuevo cliente
npm run test        # Probar configuración
```

## 🔍 Resolución de Problemas

### El sitio no carga

1. Verificar que Docker esté corriendo:
   ```bash
   docker-compose ps
   ```

2. Revisar logs:
   ```bash
   npm run logs
   ```

3. Probar configuración:
   ```bash
   npm run test
   ```

### Subdominio no funciona

1. Verificar que la carpeta del cliente existe
2. Comprobar que tiene `index.html`
3. Revisar logs de Nginx para errores

### Puerto 80 ocupado

Si el puerto 80 está ocupado, edita `docker-compose.yml`:

```yaml
ports:
  - "8080:80"  # Cambia 80 por 8080
```

Luego accede via `http://localhost:8080`

## 🆘 Comandos de Emergencia

```bash
# Reiniciar todo desde cero
docker-compose down -v
docker system prune -f
npm run build
npm run start

# Verificar configuración de Nginx
docker-compose exec nginx nginx -t

# Recargar configuración sin reiniciar
docker-compose exec nginx nginx -s reload

# Ver configuración activa
docker-compose exec nginx nginx -T
```

## 📈 Próximos Pasos

1. **SSL/HTTPS**: Configurar certificados SSL para producción
2. **CDN**: Integrar CloudFlare o similar para mejor rendimiento
3. **Monitoring**: Agregar Prometheus + Grafana para métricas
4. **Backup**: Configurar respaldos automáticos de clientes
5. **CI/CD**: Automatizar despliegues con GitHub Actions

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📝 Licencia

MIT License - ve el archivo `LICENSE` para más detalles.

## 📞 Soporte

Si necesitas ayuda:

1. Revisa la documentación
2. Ejecuta `npm run test` para diagnósticos
3. Revisa los logs con `npm run logs`
4. Abre un issue en el repositorio

---

**¡Listo para usar!** 🎉 Tu servidor multi-cliente está configurado y listo para desplegar.