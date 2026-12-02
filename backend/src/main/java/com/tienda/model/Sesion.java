package com.tienda.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDateTime;

// Una fila por cada inicio de sesión. Se guarda el hash SHA-256 del token, no el token.
@Entity
@Table(name = "sesiones")
public class Sesion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "token_hash", nullable = false, unique = true, length = 64)
    private String tokenHash;

    @Column(name = "usuario_id", nullable = false)
    private Long usuarioId;

    @Column(name = "expira_en", nullable = false)
    private LocalDateTime expiraEn;

    public Sesion() {
    }

    public Sesion(String tokenHash, Long usuarioId, LocalDateTime expiraEn) {
        this.tokenHash = tokenHash;
        this.usuarioId = usuarioId;
        this.expiraEn = expiraEn;
    }

    public Long getId() { return id; }
    public String getTokenHash() { return tokenHash; }
    public Long getUsuarioId() { return usuarioId; }
    public LocalDateTime getExpiraEn() { return expiraEn; }
}
