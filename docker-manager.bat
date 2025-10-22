@echo off
REM Script de gestión Docker para Sistema de Gestión de Gastos
REM Desarrollado por: Wilber Hernández Vázquez

echo 🐳 Sistema de Gestión de Gastos - Docker Manager
echo 👤 Desarrollado por: Wilber Hernández Vázquez
echo ================================================

if "%1"=="start" (
    echo 🚀 Iniciando arquitectura de microservicios...
    docker-compose up --build -d
    echo ✅ Servicios iniciados:
    echo    - Frontend: http://localhost:3000
    echo    - Backend API: http://localhost:5000
    echo    - Endpoint personal: http://localhost:5000/api/hernandez
    goto end
)

if "%1"=="stop" (
    echo 🛑 Deteniendo servicios...
    docker-compose down
    echo ✅ Servicios detenidos
    goto end
)

if "%1"=="restart" (
    echo 🔄 Reiniciando servicios...
    docker-compose restart
    echo ✅ Servicios reiniciados
    goto end
)

if "%1"=="status" (
    echo 📊 Estado de los servicios:
    docker-compose ps
    goto end
)

if "%1"=="logs" (
    echo 📋 Logs del sistema:
    docker-compose logs -f
    goto end
)

if "%1"=="clean" (
    echo 🧹 Limpiando contenedores y volúmenes...
    docker-compose down -v --remove-orphans
    docker system prune -f
    echo ✅ Sistema limpio
    goto end
)

if "%1"=="test" (
    echo 🧪 Ejecutando pruebas del sistema...
    echo Probando endpoint personal...
    curl -s http://localhost:5000/api/hernandez
    echo Probando health check frontend...
    curl -s http://localhost:3000/health
    echo ✅ Pruebas completadas
    goto end
)

echo 📖 Comandos disponibles:
echo   start   - Iniciar todos los servicios
echo   stop    - Detener todos los servicios
echo   restart - Reiniciar todos los servicios
echo   status  - Ver estado de los servicios
echo   logs    - Ver logs en tiempo real
echo   clean   - Limpiar contenedores y volúmenes
echo   test    - Ejecutar pruebas del sistema
echo.
echo Ejemplo: docker-manager.bat start

:end