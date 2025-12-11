-- =====================================================
-- SCRIPT COMPLETO PARA CONFIGURAR BASE DE DATOS EN AWS
-- Sistema de Gestión de Gastos - Wilber Hernández Vázquez
-- =====================================================

-- 1. CREAR BASE DE DATOS
CREATE DATABASE IF NOT EXISTS wilber_db 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

-- 2. CREAR USUARIO Y ASIGNAR PERMISOS
CREATE USER IF NOT EXISTS 'wilber_admin'@'%' IDENTIFIED BY 'WilberHernandez2024!';
GRANT ALL PRIVILEGES ON wilber_db.* TO 'wilber_admin'@'%';
FLUSH PRIVILEGES;

-- 3. USAR LA BASE DE DATOS
USE wilber_db;

-- 4. CREAR TABLA DE USUARIOS
CREATE TABLE IF NOT EXISTS usuarios (
    id VARCHAR(36) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    nombre_usuario VARCHAR(50) UNIQUE NOT NULL,
    correo_electronico VARCHAR(100) UNIQUE NOT NULL,
    contrasena VARCHAR(255) NOT NULL,
    fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP,
    esta_activo BOOLEAN DEFAULT TRUE,
    INDEX idx_nombre_usuario (nombre_usuario),
    INDEX idx_correo (correo_electronico)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. CREAR TABLA DE GASTOS
CREATE TABLE IF NOT EXISTS gastos (
    id VARCHAR(36) PRIMARY KEY,
    usuario_id VARCHAR(36) NOT NULL,
    monto DECIMAL(10,2) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    descripcion TEXT NOT NULL,
    fecha DATE NOT NULL,
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    INDEX idx_usuario_id (usuario_id),
    INDEX idx_categoria (categoria),
    INDEX idx_fecha (fecha)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. CREAR VISTA PARA ESTADÍSTICAS
CREATE OR REPLACE VIEW vista_estadisticas_wilber AS
SELECT 
    u.nombre as usuario,
    COUNT(g.id) as total_gastos,
    SUM(g.monto) as monto_total,
    g.categoria,
    AVG(g.monto) as promedio_categoria
FROM usuarios u 
LEFT JOIN gastos g ON u.id = g.usuario_id 
GROUP BY u.id, u.nombre, g.categoria;

-- 7. CREAR FUNCIÓN PARA OBTENER TOTALES
DELIMITER //
CREATE FUNCTION IF NOT EXISTS obtener_total_gastos_usuario(usuario_id VARCHAR(36))
RETURNS DECIMAL(10,2)
READS SQL DATA
DETERMINISTIC
BEGIN
    DECLARE total DECIMAL(10,2) DEFAULT 0.00;
    SELECT COALESCE(SUM(monto), 0.00) INTO total 
    FROM gastos 
    WHERE gastos.usuario_id = usuario_id;
    RETURN total;
END //
DELIMITER ;

-- 8. INSERTAR USUARIO POR DEFECTO
INSERT IGNORE INTO usuarios (
    id, 
    nombre, 
    nombre_usuario, 
    correo_electronico, 
    contrasena, 
    fecha_registro, 
    esta_activo
) VALUES (
    'wilber-hernandez-2024', 
    'Wilber Hernández Vázquez', 
    'wilber_hernandez', 
    'wilber.hernandez@aws.example.com', 
    '$2a$10$N9qo8uLOickgx2ZMRZoMye.pDUmQJA2Vc4Y2KlsQVsEY5Z5zKLEv.',
    NOW(), 
    TRUE
);

-- 9. INSERTAR GASTOS DE EJEMPLO
INSERT IGNORE INTO gastos (
    id, 
    usuario_id, 
    monto, 
    categoria, 
    descripcion, 
    fecha, 
    fecha_creacion
) VALUES 
(
    'gasto-aws-1',
    'wilber-hernandez-2024',
    250.00,
    'Alimentación',
    'Almuerzo empresarial - Deploy AWS',
    CURDATE(),
    NOW()
),
(
    'gasto-aws-2',
    'wilber-hernandez-2024',
    150.75,
    'Transporte',
    'Traslado para configuración servidor',
    CURDATE(),
    NOW()
),
(
    'gasto-aws-3',
    'wilber-hernandez-2024',
    89.99,
    'Servicios',
    'Hosting AWS - Primer mes',
    CURDATE(),
    NOW()
);

-- 10. VERIFICAR INSTALACIÓN
SELECT 
    'Base de datos wilber_db configurada correctamente en AWS' as mensaje,
    'wilber_admin tiene permisos completos' as usuario,
    'Tablas: usuarios, gastos creadas' as tablas,
    'Vista y función personalizadas añadidas' as extras,
    NOW() as fecha_configuracion;

-- 11. MOSTRAR ESTADÍSTICAS INICIALES
SELECT 
    (SELECT COUNT(*) FROM usuarios) as total_usuarios,
    (SELECT COUNT(*) FROM gastos) as total_gastos,
    (SELECT SUM(monto) FROM gastos) as suma_total_gastos;