// URL base del backend Spring Boot.
//
// - Navegador en la misma PC (ng serve):  http://localhost:8080/api
// - APK en EMULADOR de Android Studio:    http://10.0.2.2:8080/api
// - APK en CELULAR REAL (mismo Wi-Fi):    http://<IP-de-tu-PC>:8080/api   (ej. 192.168.1.50)
//
// Cambia SOLO la constante HOST_BACKEND y vuelve a compilar.
const HOST_BACKEND = 'localhost';
const PUERTO_BACKEND = 8080;

export const API_URL = `http://${HOST_BACKEND}:${PUERTO_BACKEND}/api`;
