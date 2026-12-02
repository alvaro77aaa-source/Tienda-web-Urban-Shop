package com.tienda.service;

import com.tienda.dto.AuthResponse;
import com.tienda.dto.LoginRequest;
import com.tienda.dto.RegistroRequest;
import com.tienda.model.Sesion;
import com.tienda.model.Usuario;
import com.tienda.repository.SesionRepository;
import com.tienda.repository.UsuarioRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Base64;
import java.util.HexFormat;
import java.util.Optional;
import java.util.regex.Pattern;

@Service
public class AuthService {

    private static final long HORAS_SESION = 8;
    private static final Pattern EMAIL = Pattern.compile("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$");

    private final UsuarioRepository usuarioRepository;
    private final SesionRepository sesionRepository;
    private final PasswordEncoder passwordEncoder;
    private final SecureRandom random = new SecureRandom();

    public AuthService(UsuarioRepository usuarioRepository,
                       SesionRepository sesionRepository,
                       PasswordEncoder passwordEncoder) {
        this.usuarioRepository = usuarioRepository;
        this.sesionRepository = sesionRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public AuthResponse registrar(RegistroRequest req) {
        String nombre = req.nombre() == null ? "" : req.nombre().trim();
        String email = normalizar(req.email());
        String password = req.password() == null ? "" : req.password();

        if (nombre.isEmpty() || nombre.length() > 100) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Ingresa tu nombre");
        }
        if (!EMAIL.matcher(email).matches() || email.length() > 150) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Ingresa un correo válido");
        }
        if (password.length() < 6 || password.length() > 72) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "La contraseña debe tener entre 6 y 72 caracteres");
        }
        if (usuarioRepository.existsByEmail(email)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Ese correo ya está registrado");
        }

        Usuario usuario = usuarioRepository.save(
                new Usuario(nombre, email, passwordEncoder.encode(password), "CLIENTE"));
        return abrirSesion(usuario);
    }

    @Transactional
    public AuthResponse login(LoginRequest req) {
        String email = normalizar(req.email());
        String password = req.password() == null ? "" : req.password();

        Usuario usuario = usuarioRepository.findByEmail(email).orElse(null);
        if (usuario == null || !passwordEncoder.matches(password, usuario.getPasswordHash())) {
            // Mismo mensaje para correo inexistente o contraseña errada
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Correo o contraseña incorrectos");
        }
        return abrirSesion(usuario);
    }

    @Transactional
    public Optional<Usuario> validar(String token) {
        if (token == null || token.isBlank()) {
            return Optional.empty();
        }
        Optional<Sesion> sesion = sesionRepository.findByTokenHash(hash(token));
        if (sesion.isEmpty()) {
            return Optional.empty();
        }
        if (sesion.get().getExpiraEn().isBefore(LocalDateTime.now())) {
            sesionRepository.delete(sesion.get());
            return Optional.empty();
        }
        return usuarioRepository.findById(sesion.get().getUsuarioId());
    }

    @Transactional
    public void cerrarSesion(String token) {
        if (token != null && !token.isBlank()) {
            sesionRepository.deleteByTokenHash(hash(token));
        }
    }

    // ---------- helpers ----------

    private AuthResponse abrirSesion(Usuario usuario) {
        byte[] bytes = new byte[32];
        random.nextBytes(bytes);
        String token = Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);

        sesionRepository.save(new Sesion(hash(token), usuario.getId(),
                LocalDateTime.now().plusHours(HORAS_SESION)));
        return new AuthResponse(token, usuario.getNombre(), usuario.getEmail(), usuario.getRol());
    }

    private String normalizar(String email) {
        return email == null ? "" : email.trim().toLowerCase();
    }

    private String hash(String token) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            return HexFormat.of().formatHex(md.digest(token.getBytes(StandardCharsets.UTF_8)));
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException(e);
        }
    }
}
