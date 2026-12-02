package com.tienda.config;

import com.tienda.model.Producto;
import com.tienda.model.Usuario;
import com.tienda.repository.ProductoRepository;
import com.tienda.repository.UsuarioRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataLoader {

    @Bean
    CommandLineRunner cargarDatos(ProductoRepository repo) {
        return args -> {
            if (repo.count() == 0) {
                // CALZADO
                repo.save(new Producto("Zapatillas Running Pro", "Zapatillas ligeras con amortiguacion para correr", "CALZADO", 249.90, "40-44", 15, "👟"));
                repo.save(new Producto("Zapatos Formales Elegance", "Zapatos de cuero para ocasiones especiales", "CALZADO", 199.90, "39-44", 10, "👞"));
                repo.save(new Producto("Sandalias Verano Fresh", "Sandalias comodas para el verano", "CALZADO", 89.90, "36-40", 20, "🩴"));
                repo.save(new Producto("Botas Urban Leather", "Botas de cuero resistentes estilo urbano", "CALZADO", 299.90, "40-45", 8, "🥾"));

                // ROPA
                repo.save(new Producto("Polo Algodon Premium", "Polo 100% algodon, suave y fresco", "ROPA", 59.90, "S-XL", 30, "👕"));
                repo.save(new Producto("Camisa Casual Fit", "Camisa casual de manga larga", "ROPA", 79.90, "M-XL", 25, "👔"));
                repo.save(new Producto("Jeans Slim Blue", "Jeans ajustados color azul clasico", "ROPA", 119.90, "28-36", 18, "👖"));
                repo.save(new Producto("Chaqueta Bomber", "Chaqueta estilo bomber abrigada", "ROPA", 179.90, "M-XL", 12, "🧥"));

                // ACCESORIOS
                repo.save(new Producto("Gorra Street Style", "Gorra ajustable con visera curva", "ACCESORIO", 39.90, "Unica", 40, "🧢"));
                repo.save(new Producto("Mochila Urbana 20L", "Mochila resistente con compartimento para laptop", "ACCESORIO", 129.90, "Unica", 15, "🎒"));
                repo.save(new Producto("Cinturon Cuero Classic", "Cinturon de cuero genuino hebilla metalica", "ACCESORIO", 69.90, "Unica", 22, "🪢"));
                repo.save(new Producto("Gafas de Sol UV400", "Gafas con proteccion UV400 montura ligera", "ACCESORIO", 89.90, "Unica", 35, "🕶️"));
            }
        };
    }

    // Usuario inicial para probar el login: admin@urbanshop.com / Admin123*
    @Bean
    CommandLineRunner cargarUsuarios(UsuarioRepository repo, PasswordEncoder encoder) {
        return args -> {
            if (repo.count() == 0) {
                repo.save(new Usuario("Administrador", "admin@urbanshop.com",
                        encoder.encode("Admin123*"), "ADMIN"));
            }
        };
    }
}
