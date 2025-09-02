# Backend - Sistema Político Electoral

## 🚀 Configuración del Proyecto

### Instalación de Dependencias
```bash
npm install
```

### Variables de Entorno
Crea un archivo `.env` en la raíz del proyecto con la siguiente configuración:

```env
# Configuración de la base de datos
DB_HOST=MSI
DB_PORT=1433
DB_NAME=dbPadronMay2024

# Configuración del servidor
PORT=3000
NODE_ENV=development

# Configuración de logging
LOG_LEVEL=debug
```

## 🏃‍♂️ Comandos de Ejecución

### Desarrollo con Nodemon (Recomendado)
```bash
npm run dev
```
- Monitorea cambios en archivos `.js` y `.json`
- Reinicia automáticamente el servidor
- Incluye logging detallado de todas las peticiones

### Desarrollo con Debug
```bash
npm run dev:debug
```
- Incluye inspector de Node.js para debugging
- Útil para desarrollo avanzado

### Producción
```bash
npm start
```
- Ejecuta el servidor en modo producción
- Sin reinicio automático

## 📊 Logging y Monitoreo

### Middleware de Logging
El sistema incluye logging detallado de todas las peticiones HTTP:

- **Morgan**: Log estándar de Express
- **Logger Personalizado**: Log detallado con emojis y formato legible
- **Timestamps**: Hora exacta de cada petición
- **Duración**: Tiempo de respuesta de cada endpoint
- **Headers**: Información de headers importantes
- **Body**: Contenido de peticiones y respuestas

### Ejemplo de Log
```
================================================================================
🚀 PETICIÓN ENTRANTE: GET /api/consulta-padron/12345678901
📅 Timestamp: 2024-01-15T10:30:00.000Z
🌐 IP: ::1
👤 User-Agent: Mozilla/5.0...
================================================================================

================================================================================
✅ RESPUESTA ENVIADA: GET /api/consulta-padron/12345678901
⏱️  Duración: 45ms
📊 Status: 200
📏 Tamaño: 1024 caracteres
📤 Response Body: {...}
================================================================================
```

## 🗄️ Base de Datos

### Configuración
- **Tipo**: SQL Server (MSSQL)
- **Host**: MSI (configurable por variable de entorno)
- **Puerto**: 1433
- **Base de Datos**: dbPadronMay2024
- **Autenticación**: Windows Authentication

### Entidades Principales
- `Cedulados`: Padrón electoral
- `Dirigente`: Líderes políticos
- `Provincia`, `Municipio`, `Circunscripción`: Entidades geográficas
- `Recinto`, `Colegio`: Centros de votación

## 🔌 APIs Disponibles

### Endpoints Principales
- `GET /api/consulta-padron` - Consulta del padrón
- `GET /api/dashboard` - Datos para dashboard
- `GET /api/dirigentes` - Gestión de dirigentes
- `POST /api/auth/*` - Autenticación
- `GET /api/filtros/*` - Filtros geográficos y demográficos

## 🛠️ Estructura del Proyecto

```
src/
├── app.js                 # Archivo principal de la aplicación
├── config/               # Configuraciones (base de datos, etc.)
├── controllers/          # Controladores de la lógica de negocio
├── entities/             # Modelos de datos (TypeORM)
├── middlewares/          # Middlewares personalizados
├── routes/               # Definición de rutas
├── services/             # Servicios de negocio
└── utils/                # Utilidades y helpers
```

## 🔍 Troubleshooting

### Problemas de Conexión a BD
1. Verificar que SQL Server esté ejecutándose
2. Confirmar que el usuario de Windows tenga permisos
3. Verificar configuración en `ormconfig.js`

### Problemas de Logging
1. Verificar que el puerto 3000 esté disponible
2. Revisar permisos de escritura en consola
3. Verificar configuración de variables de entorno

## 📝 Notas de Desarrollo

- El servidor se ejecuta en el puerto 3000 por defecto
- CORS está configurado para permitir peticiones desde `http://localhost:4200`
- Todas las peticiones HTTP son loggeadas automáticamente
- El sistema usa TypeORM para el manejo de la base de datos
