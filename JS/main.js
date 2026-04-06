document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. Menú Móvil (Hamburger Menu)
    // ==========================================
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Cerrar el menú al hacer clic en un enlace
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // ==========================================
    // 2. Validación de Formulario de Contacto
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    const inputNombre = document.getElementById('nombre');
    const inputEmail = document.getElementById('email');
    const errorNombre = document.getElementById('error-nombre');
    const errorEmail = document.getElementById('error-email');
    const formSuccess = document.getElementById('form-success');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Evita que la página se recargue (reemplazando a contacto.php)

            let isValid = true;

            // Validar Nombre
            if (inputNombre.value.trim() === '') {
                errorNombre.style.display = 'block';
                isValid = false;
            } else {
                errorNombre.style.display = 'none';
            }

            // Validar Email con Expresión Regular simple
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(inputEmail.value.trim())) {
                errorEmail.style.display = 'block';
                isValid = false;
            } else {
                errorEmail.style.display = 'none';
            }

            // Si es válido, simulamos envío exitoso
            if (isValid) {
                // Aquí iría el código real para enviar por Fetch API a un backend
                formSuccess.style.display = 'block';
                contactForm.reset();

                // Ocultar el mensaje después de 4 segundos
                setTimeout(() => {
                    formSuccess.style.display = 'none';
                }, 4000);
            }
        });
    }

    // ==========================================
    // 3. Header Sticky y Animación on Scroll
    // ==========================================
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(15, 23, 42, 0.98)';
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.5)';
        } else {
            header.style.background = 'rgba(15, 23, 42, 0.9)';
            header.style.boxShadow = 'none';
        }
    });
});
