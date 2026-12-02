package com.tienda.controller;

import com.tienda.model.Pedido;
import com.tienda.model.Usuario;
import com.tienda.repository.PedidoRepository;
import com.tienda.security.AuthInterceptor;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

// Todas las rutas de /api/pedidos exigen sesión iniciada (ver WebConfig)
@RestController
@RequestMapping("/api/pedidos")
public class PedidoController {

    private final PedidoRepository pedidoRepository;

    public PedidoController(PedidoRepository pedidoRepository) {
        this.pedidoRepository = pedidoRepository;
    }

    private Usuario usuarioActual(HttpServletRequest request) {
        return (Usuario) request.getAttribute(AuthInterceptor.ATRIBUTO_USUARIO);
    }

    private boolean esAdmin(Usuario u) {
        return "ADMIN".equals(u.getRol());
    }

    // GET http://localhost:8080/api/pedidos  (ADMIN ve todos; CLIENTE solo los suyos)
    @GetMapping
    public List<Pedido> listar(HttpServletRequest request) {
        Usuario u = usuarioActual(request);
        return esAdmin(u) ? pedidoRepository.findAll() : pedidoRepository.findByEmailIgnoreCase(u.getEmail());
    }

    // POST http://localhost:8080/api/pedidos
    @PostMapping
    public Pedido crear(@RequestBody Pedido pedido, HttpServletRequest request) {
        Usuario u = usuarioActual(request);
        pedido.setId(null);
        // El cliente sale de la sesión, no de lo que envíe el navegador
        pedido.setCliente(u.getNombre());
        pedido.setEmail(u.getEmail());
        pedido.setFecha(LocalDateTime.now());
        return pedidoRepository.save(pedido);
    }

    // GET http://localhost:8080/api/pedidos/1
    @GetMapping("/{id}")
    public ResponseEntity<Pedido> obtener(@PathVariable Long id, HttpServletRequest request) {
        Usuario u = usuarioActual(request);
        return pedidoRepository.findById(id)
                .filter(p -> esAdmin(u) || u.getEmail().equalsIgnoreCase(p.getEmail()))
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
