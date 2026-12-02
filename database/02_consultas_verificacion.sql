USE tienda_db;
GO

-- Ejecutar DESPUÉS de iniciar el backend una vez
SELECT id, nombre, email, rol, fecha_creacion FROM usuarios;   -- password_hash es BCrypt
SELECT id, usuario_id, expira_en FROM sesiones;
SELECT id, nombre, categoria, precio, stock, imagen_url FROM producto;
SELECT * FROM pedido;
GO
