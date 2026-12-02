package com.tienda.controller;

import com.tienda.dto.AuthResponse;
import com.tienda.dto.LoginRequest;
import com.tienda.dto.RegistroRequest;
import com.tienda.model.Usuario;
import com.tienda.security.AuthInterceptor;
import com.tienda.service.AuthService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // POST http://localhost:8080/api/auth/registro   {nombre, email, password}
    @PostMapping("/registro")
    public AuthResponse registro(@RequestBody RegistroRequest req) {
        return authService.registrar(req);
    }

    // POST http://localhost:8080/api/auth/login      {email, password}
    @PostMapping("/login")
    public AuthResponse login(@RequestBody LoginRequest req) {
        return authService.login(req);
    }

    // GET http://localhost:8080/api/auth/me          (requiere token)
    @GetMapping("/me")
    public AuthResponse me(HttpServletRequest request) {
        Usuario u = (Usuario) request.getAttribute(AuthInterceptor.ATRIBUTO_USUARIO);
        return new AuthResponse(null, u.getNombre(), u.getEmail(), u.getRol());
    }

    // POST http://localhost:8080/api/auth/logout     (requiere token)
    @PostMapping("/logout")
    public ResponseEntity<Void> logout(HttpServletRequest request) {
        authService.cerrarSesion(AuthInterceptor.extraerToken(request));
        return ResponseEntity.noContent().build();
    }
}
