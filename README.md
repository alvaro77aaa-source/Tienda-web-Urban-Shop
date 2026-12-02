# 👟 UrbanShop — Tienda Web (Calzado, Ropa y Accesorios)

Proyecto full-stack para el curso **Soluciones Web y Aplicaciones Distribuidas**.

## 📁 Estructura

- `backend/` → Spring Boot (Java 17 + Maven) — importar en **Eclipse**
- `frontend/` → HTML + CSS + JavaScript puro — abrir en **VS Code**
- `frontend-angular/` → Angular 22 (standalone + signals) — abrir en **VS Code**

## ⚙️ 1. Backend en Eclipse

1. Abre Eclipse → `File` → `Import` → `Maven` → `Existing Maven Projects`
2. Selecciona la carpeta `backend` → Finish
3. Espera que Maven descargue las dependencias (clic derecho → `Maven` → `Update Project`)
4. Ejecuta: clic derecho en `TiendaApplication.java` → `Run As` → `Java Application`
5. Verás: `Started TiendaApplication` ✅

**Endpoints disponibles:**
- GET `http://localhost:8080/api/productos`
- GET `http://localhost:8080/api/productos/categoria/CALZADO`
- GET/POST/PUT/DELETE `http://localhost:8080/api/productos/{id}`
- GET/POST `http://localhost:8080/api/pedidos`
- POST `/api/auth/registro`, POST `/api/auth/login`, GET `/api/auth/me`, POST `/api/auth/logout`
- `/api/pedidos` exige sesión iniciada (header `Authorization: Bearer <token>`)

## 🎨 2. Frontend en VS Code

1. Abre la carpeta `frontend` en VS Code
2. Instala la extensión **Live Server**
3. Clic derecho en `index.html` → `Open with Live Server`
4. La tienda se abre en `http://127.0.0.1:5500`

## 🛒 Funcionalidades

- Catálogo de 12 productos (calzado, ropa, accesorios) con datos precargados
- Filtros por categoría
- Carrito de compras con `localStorage` (persiste al recargar)
- Registro de pedidos en el backend (base SQL Server `tienda_db`)
- Diseño responsive

## ⚠️ Nota

El frontend consume `http://localhost:8080`, así que **el backend debe estar corriendo primero**.

## 🅰️ 3. Frontend Angular (frontend-angular/)

Requisitos: Node.js 22.22+ y npm.

```bash
cd frontend-angular
npm install
npm start          # http://localhost:4200
```

Conexión con el backend:
- `src/app/api.config.ts` → URL base (`http://localhost:8080/api`)
- `src/app/services/producto.service.ts` y `pedido.service.ts` → llamadas HttpClient (GET/POST)
- `backend/.../config/WebConfig.java` → CORS permitido para `http://localhost:4200`

El backend debe estar corriendo antes de abrir Angular.

## 🔐 4. Login + SQL Server

1. En SQL Server: habilita TCP/IP en el puerto 1433 (SQL Server Configuration Manager) y reinicia el servicio.
2. En SSMS ejecuta `database/01_crear_base_y_usuario.sql` (crea `tienda_db` y el usuario `tienda_user`).
3. Si cambias usuario/clave/puerto, edita `backend/src/main/resources/application.properties`.
4. Inicia el backend (Eclipse). Hibernate crea las tablas `usuarios`, `sesiones`, `producto`, `pedido`.
5. Inicia Angular (`npm start`) y entra con `admin@urbanshop.com` / `Admin123*` o usa **Regístrate**.
6. Verifica los datos con `database/02_consultas_verificacion.sql`.

## 📱 5. APK Android (Capacitor)

Ver `GUIA_APK.md`.
