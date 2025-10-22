-- Script de Inicialización de Base de Datos
-- Desarrollado por: Wilber Hernández Vázquez
-- Proyecto: Sistema de Gestión de Gastos - Microservicios Docker
-- Base de Datos: wilber_db

USE wilber_db;

-- Crear tabla de usuarios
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

-- Crear tabla de gastos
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

-- Insertar usuario por defecto para pruebas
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
    'wilber.hernandez@docker.example.com', 
    '$2a$10$N9qo8uLOickgx2ZMRZoMye.pDUmQJA2Vc4Y2KlsQVsEY5Z5zKLEv.', -- password: Docker2024!
    NOW(), 
    TRUE
);

-- Insertar gastos de ejemplo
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
    'gasto-ejemplo-1',
    'wilber-hernandez-2024',
    150.75,
    'Alimentación',
    'Almuerzo en restaurante - Prueba Docker',
    CURDATE(),
    NOW()
),
(
    'gasto-ejemplo-2',
    'wilber-hernandez-2024',
    89.50,
    'Transporte',
    'Taxi - Configuración Microservicios',
    CURDATE(),
    NOW()
);

-- Crear vista para estadísticas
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

-- Crear función para obtener gastos por usuario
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

-- Mensaje de confirmación
SELECT 
    'Base de datos inicializada correctamente' as mensaje,
    'Wilber Hernández Vázquez' as desarrollador,
    'Microservicios Docker' as arquitectura,
    NOW() as fecha_inicializacion;