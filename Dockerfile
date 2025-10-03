FROM nginx:alpine

# Instalar openssl para generar certificados SSL si es necesario
RUN apk add --no-cache openssl

# Copiar configuración personalizada
COPY nginx/nginx.conf /etc/nginx/nginx.conf
COPY nginx/conf.d /etc/nginx/conf.d

# Crear directorio para clientes
RUN mkdir -p /var/www/clients

# Crear directorio para logs
RUN mkdir -p /var/log/nginx

# Copiar script de inicio
COPY scripts/entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

# Exponer puertos
EXPOSE 80 443

# Usar script personalizado de inicio
ENTRYPOINT ["/entrypoint.sh"]
CMD ["nginx", "-g", "daemon off;"]