# 🐳 Sistema de Gestión de Gastos - Arquitectura de Microservicios

**Desarrollado por:** Wilber Hernández Vázquez  
**Arquitectura:** Microservicios con Docker Compose  
**Tecnologías:** Node.js, MySQL, HTML5, Bootstrap, Docker  

## 📋 Descripción General

Sistema completo de gestión de gastos personales implementado con arquitectura de microservicios utilizando Docker Compose. La aplicación integra un frontend web, una API REST intermedia y una base de datos MySQL con persistencia de datos.

## 🏗️ Arquitectura del Sistema

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│  Frontend Web   │    │   Backend API   │    │  Base de Datos  │
│ wilber-frontend │───▶│hernandez-backend│───▶│   vazquez-db    │
│   Puerto 3000   │    │   Puerto 5000   │    │   Puerto 3306   │
│    Nginx        │    │    Node.js      │    │     MySQL       │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### 📊 Diagrama de Flujo de Datos

```
Usuario ──► Frontend ──► API ──► Base de Datos
   │         (HTML)      (REST)    (MySQL)
   │           │           │          │
   └─────────── Respuesta ←─────────────┘
```

## 🎯 Componentes del Sistema

### 1️⃣ **Frontend Container (wilber-frontend)**
- **Tecnología:** HTML5, CSS3, JavaScript, Bootstrap 5
- **Servidor:** Nginx Alpine
- **Puerto:** 3000
- **Funcionalidades:**
  - Interfaz de usuario responsiva
  - Gestión completa de gastos (CRUD)
  - Registro y gestión de usuarios
  - Filtros y búsquedas
  - Categorización de gastos

### 2️⃣ **Backend Container (hernandez-backend)**
- **Tecnología:** Node.js 18, Express.js
- **Puerto:** 5000
- **Base de datos:** MySQL
- **Funcionalidades:**
  - API REST completa
  - Autenticación de usuarios
  - Operaciones CRUD para gastos
  - Validaciones de negocio
  - Endpoint personalizado `/api/hernandez`

### 3️⃣ **Database Container (vazquez-db)**
- **Tecnología:** MySQL 8.0
- **Puerto:** 3306
- **Base de datos:** `wilber_db`
- **Funcionalidades:**
  - Persistencia de datos
  - Relaciones entre tablas
  - Índices optimizados
  - Respaldos automáticos

## 🚀 Instrucciones de Instalación y Ejecución

### Prerrequisitos
- Docker >= 20.10
- Docker Compose >= 2.0
- Git

### 1. Clonar el Repositorio
```bash
git clone https://github.com/wilber023/ApiMovilesII.git
cd ApiMovilesII
```

### 2. Levantar el Entorno Completo
```bash
# Construir y ejecutar todos los servicios
docker-compose up --build -d

# Verificar que todos los contenedores estén corriendo
docker-compose ps
```

### 3. Verificar la Instalación
```bash
# Verificar logs de los servicios
docker-compose logs -f

# Probar endpoints individuales
curl http://localhost:5000/api/hernandez
curl http://localhost:3000/health
```

### 4. Acceder a la Aplicación
- **Frontend:** http://localhost:3000
- **API Backend:** http://localhost:5000
- **Endpoint Personal:** http://localhost:5000/api/hernandez

## 🔧 Configuración y Variables de Entorno

### Variables de Base de Datos
```env
MYSQL_HOST=vazquez-db
MYSQL_DATABASE=wilber_db
MYSQL_USER=wilber_user
MYSQL_PASSWORD=wilber_secure_password_2024
```

### Variables del Backend
```env
PORT=5000
NODE_ENV=production
DEVELOPER=Wilber_Hernandez_Vazquez
```

## 🌐 Comunicación Entre Servicios

### Red Interna
- **Nombre:** `hernandez-vazquez-network`
- **Tipo:** Bridge
- **Comunicación:** Por nombre de contenedor

### Dependencias
```yaml
wilber-frontend → hernandez-backend → vazquez-db
```

## 💾 Persistencia de Datos

### Volúmenes Configurados
- `wilber-mysql-volume`: Datos de MySQL
- `wilber-mysql-config`: Configuración de MySQL
- `./logs`: Logs de la aplicación

### Verificar Persistencia
```bash
# Reiniciar contenedores
docker-compose restart

# Verificar que los datos persisten
docker-compose exec vazquez-db mysql -u wilber_user -p wilber_db -e "SELECT COUNT(*) FROM usuarios;"
```

## 🧪 Pruebas del Sistema

### 1. Pruebas de Conectividad
```bash
# Frontend → Backend
curl http://localhost:3000

# Backend → Base de Datos
docker-compose exec hernandez-backend npm run test

# Base de Datos
docker-compose exec vazquez-db mysqladmin ping
```

### 2. Pruebas de CRUD
1. **Crear Usuario:** Usar interfaz web en http://localhost:3000
2. **Crear Gasto:** Asignar gasto al usuario creado
3. **Leer Datos:** Verificar que aparecen en la tabla
4. **Actualizar:** Editar un gasto existente
5. **Eliminar:** Borrar un gasto

### 3. Pruebas de Persistencia
```bash
# Detener contenedores
docker-compose down

# Iniciar nuevamente
docker-compose up -d

# Verificar que los datos siguen ahí
```

## 📁 Estructura del Proyecto

```
ApiMovilesII/
├── 📁 client/                 # Frontend files
│   ├── index.html            # Main HTML file
│   ├── script.js            # JavaScript logic
│   └── 📁 styles/           # CSS files
├── 📁 controllers/          # Backend controllers
├── 📁 models/              # Data models
├── 📁 routes/              # API routes
├── 📁 config/              # Configuration files
├── 📁 database/            # Database scripts
│   └── init.sql            # Database initialization
├── 📁 logs/                # Application logs
├── Dockerfile.backend      # Backend container config
├── Dockerfile.frontend     # Frontend container config
├── docker-compose.yml      # Orchestration config
├── package.json           # Node.js dependencies
└── README.md             # This file
```

## 🔒 Seguridad

### Medidas Implementadas
- Usuarios no-root en contenedores
- Contraseñas seguras para MySQL
- Validación de entrada en la API
- Encriptación de contraseñas con bcrypt
- Health checks para todos los servicios

## 🛠️ Comandos Útiles

### Gestión de Contenedores
```bash
# Ver logs en tiempo real
docker-compose logs -f [servicio]

# Reiniciar un servicio específico
docker-compose restart [servicio]

# Escalar servicios (si es necesario)
docker-compose up --scale hernandez-backend=2

# Limpiar volúmenes y contenedores
docker-compose down -v --remove-orphans
```

### Respaldos
```bash
# Respaldar base de datos
docker-compose exec vazquez-db mysqldump -u wilber_user -p wilber_db > backup.sql

# Restaurar base de datos
docker-compose exec -T vazquez-db mysql -u wilber_user -p wilber_db < backup.sql
```

## 🐛 Troubleshooting

### Problemas Comunes

1. **Error de conexión a la base de datos**
   ```bash
   docker-compose logs vazquez-db
   ```

2. **Frontend no puede conectar al backend**
   ```bash
   docker-compose exec wilber-frontend wget -O- http://hernandez-backend:5000/api/hernandez
   ```

3. **Reiniciar todo el stack**
   ```bash
   docker-compose down && docker-compose up --build -d
   ```

## 📊 Monitoreo

### Health Checks
Todos los servicios incluyen health checks automáticos:
- **Frontend:** `/health`
- **Backend:** `/api/hernandez`
- **Database:** `mysqladmin ping`

### Verificar Estado
```bash
docker-compose ps
docker-compose top
```

## 🎓 Objetivos de Aprendizaje Cumplidos

✅ **Arquitectura de Microservicios con Docker Compose**  
✅ **Comunicación entre contenedores por nombres**  
✅ **Persistencia de datos con volúmenes**  
✅ **Redes internas configuradas**  
✅ **Dependencias entre servicios (`depends_on`)**  
✅ **Dockerfiles personalizados para cada servicio**  
✅ **Variables de entorno para configuración**  
✅ **Health checks y monitoreo**  
✅ **Documentación completa con diagramas**  

## 👨‍💻 Información del Desarrollador

**Nombre Completo:** Wilber Hernández Vázquez  
**Proyecto:** Sistema de Gestión de Gastos  
**Arquitectura:** Microservicios Docker Compose  
**Repositorio:** https://github.com/wilber023/ApiMovilesII  

---

**¡Aplicación lista para implementación en EC2! 🚀**