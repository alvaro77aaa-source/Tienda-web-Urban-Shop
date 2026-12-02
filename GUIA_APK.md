# Guía APK UrbanShop (Angular + Capacitor + Spring Boot + SQL Server)

## 0. Requisitos (una sola vez)
- Node.js 22.22+ (ya lo usas con Angular)
- Android Studio (incluye JDK 21 y Android SDK). Instala "Android SDK Platform 35/36" desde SDK Manager.
- Backend y SQL Server funcionando como en el README (secciones 1 y 4).

## 1. Backend accesible desde el celular
1. Inicia el backend en Eclipse (puerto 8080). Spring escucha en todas las interfaces por defecto.
2. Windows: permite el puerto 8080 en el firewall (PowerShell como administrador):
   netsh advfirewall firewall add rule name="UrbanShop 8080" dir=in action=allow protocol=TCP localport=8080
3. Prueba en el navegador del celular: http://<IP-de-tu-PC>:8080/api/productos  (debe verse el JSON).
   Tu IP: `ipconfig` -> "Dirección IPv4" (ej. 192.168.1.50). PC y celular en el mismo Wi-Fi.
4. Reinicia el backend: se cambió WebConfig.java (CORS para la APK).

## 2. Configurar la IP
Edita frontend-angular/src/app/api.config.ts:
- Emulador de Android Studio:  HOST_BACKEND = '10.0.2.2'
- Celular real:                HOST_BACKEND = '192.168.1.50'  (tu IP)

## 3. Compilar y generar la APK
cd frontend-angular
npm install
npm run apk:sync        # ng build + copia la web al proyecto Android
npm run apk:abrir       # abre Android Studio

En Android Studio: espera "Gradle sync" -> Build > Build Bundle(s) / APK(s) > Build APK(s).
La APK queda en: frontend-angular/android/app/build/outputs/apk/debug/app-debug.apk
Cópiala al celular (o conéctalo por USB con depuración activada y pulsa Run ▶).

Por consola (alternativa, con JAVA_HOME apuntando al JDK de Android Studio):
cd android && gradlew.bat assembleDebug

## 4. Probar
Login: admin@urbanshop.com / Admin123*  (o Regístrate). Catálogo, filtros, carrito y "Finalizar compra" usan el mismo backend y SQL Server.
Cada vez que cambies código Angular: npm run apk:sync y vuelve a generar la APK.

## Problemas típicos
- "No se pudo conectar al backend": IP incorrecta, firewall, o PC y celular en distintas redes.
- Error CORS / 403: no reiniciaste el backend tras cambiar WebConfig.java.
- Pantalla blanca: ejecutaste cap sync sin `ng build` antes (usa npm run apk:sync).
