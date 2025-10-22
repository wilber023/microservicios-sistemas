#!/bin/bash
# Script de gestión Docker para Sistema de Gestión de Gastos
# Desarrollado por: Wilber Hernández Vázquez

echo "🐳 Sistema de Gestión de Gastos - Docker Manager"
echo "👤 Desarrollado por: Wilber Hernández Vázquez"
echo "================================================"

case "$1" in
    "start")
        echo "🚀 Iniciando arquitectura de microservicios..."
        docker-compose up --build -d
        echo "✅ Servicios iniciados:"
        echo "   - Frontend: http://localhost:3000"
        echo "   - Backend API: http://localhost:5000"
        echo "   - Endpoint personal: http://localhost:5000/api/hernandez"
        ;;
    "stop")
        echo "🛑 Deteniendo servicios..."
        docker-compose down
        echo "✅ Servicios detenidos"
        ;;
    "restart")
        echo "🔄 Reiniciando servicios..."
        docker-compose restart
        echo "✅ Servicios reiniciados"
        ;;
    "status")
        echo "📊 Estado de los servicios:"
        docker-compose ps
        ;;
    "logs")
        echo "📋 Logs del sistema:"
        docker-compose logs -f
        ;;
    "clean")
        echo "🧹 Limpiando contenedores y volúmenes..."
        docker-compose down -v --remove-orphans
        docker system prune -f
        echo "✅ Sistema limpio"
        ;;
    "backup")
        echo "💾 Creando respaldo de la base de datos..."
        docker-compose exec vazquez-db mysqldump -u wilber_user -pwilber_secure_password_2024 wilber_db > "backup_$(date +%Y%m%d_%H%M%S).sql"
        echo "✅ Respaldo creado"
        ;;
    "test")
        echo "🧪 Ejecutando pruebas del sistema..."
        echo "Probando endpoint personal..."
        curl -s http://localhost:5000/api/hernandez | jq .
        echo "Probando health check frontend..."
        curl -s http://localhost:3000/health
        echo "✅ Pruebas completadas"
        ;;
    *)
        echo "📖 Comandos disponibles:"
        echo "  start   - Iniciar todos los servicios"
        echo "  stop    - Detener todos los servicios"
        echo "  restart - Reiniciar todos los servicios"
        echo "  status  - Ver estado de los servicios"
        echo "  logs    - Ver logs en tiempo real"
        echo "  clean   - Limpiar contenedores y volúmenes"
        echo "  backup  - Crear respaldo de la base de datos"
        echo "  test    - Ejecutar pruebas del sistema"
        echo ""
        echo "Ejemplo: ./docker-manager.sh start"
        ;;
esac