package com.tienda.config;

import com.tienda.security.AuthInterceptor;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    private final AuthInterceptor authInterceptor;

    public WebConfig(AuthInterceptor authInterceptor) {
        this.authInterceptor = authInterceptor;
    }

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                // 4200 = Angular, 5500 = Live Server, "http://localhost" = WebView de la APK (Capacitor)
                .allowedOrigins("http://localhost:4200", "http://127.0.0.1:5500",
                                "http://localhost", "https://localhost", "capacitor://localhost")
                .allowedHeaders("*")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS");
    }

    // Rutas que exigen haber iniciado sesión
    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(authInterceptor)
                .addPathPatterns("/api/pedidos", "/api/pedidos/**",
                                 "/api/auth/me", "/api/auth/logout");
    }
}
