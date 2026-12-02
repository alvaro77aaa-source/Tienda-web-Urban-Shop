/* =====================================================================
   UrbanShop - SQL Server (2019/2021/2022)
   Ejecutar en SSMS conectado como administrador (sa / Windows Auth).
   Crea la base de datos y el usuario que usa Spring Boot.
   Las TABLAS las crea Hibernate solo al iniciar el backend
   (usuarios, sesiones, producto, pedido).
   ===================================================================== */

IF DB_ID(N'tienda_db') IS NULL
    CREATE DATABASE tienda_db;
GO

USE tienda_db;
GO

IF NOT EXISTS (SELECT 1 FROM sys.server_principals WHERE name = N'tienda_user')
    CREATE LOGIN tienda_user WITH PASSWORD = N'Tienda2026*Str0ng', CHECK_POLICY = OFF;
GO

IF NOT EXISTS (SELECT 1 FROM sys.database_principals WHERE name = N'tienda_user')
    CREATE USER tienda_user FOR LOGIN tienda_user;
GO

-- db_owner: necesario para que Hibernate cree las tablas (ddl-auto=update)
ALTER ROLE db_owner ADD MEMBER tienda_user;
GO

