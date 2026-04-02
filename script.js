document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. Sticky Header --- */
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* --- 2. Smooth Scrolling para Anclas --- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Excluimos enlaces que no sean anclas internas
            if(this.getAttribute('href') !== '#') {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if(targetElement) {
                    const headerHeight = header.offsetHeight;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
      
                    window.scrollTo({
                         top: offsetPosition,
                         behavior: "smooth"
                    });
                }
            }
        });
    });

    /* --- 3. Animaciones al hacer Scroll (Intersection Observer) --- */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // El % del elemento que debe verse para accionar la animación
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target); // Dejamos de observarlo una vez animado
            }
        });
    }, observerOptions);

    // Seleccionamos todos los elementos con clases de asomarse
    const animatedElements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right');
    animatedElements.forEach(el => observer.observe(el));


    /* --- 4. Submisión del Formulario de Leads --- */
    const leadForm = document.getElementById('lead-form');
    const formSuccess = document.getElementById('form-success');

    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Evitamos recargar la página

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;

            if (name && email) {
                // Aquí iría el POST a tu API o CRM (Brevo, Mailchimp, etc)
                console.log(`Guardando Lead: ${name} - ${email}`);

                // Simulación de carga (UI feedback)
                const btn = leadForm.querySelector('button');
                const originalText = btn.innerHTML;
                btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Procesando...';
                btn.disabled = true;

                setTimeout(() => {
                    // Ocultar formulario y mostrar éxito
                    leadForm.classList.add('hidden');
                    formSuccess.classList.remove('hidden');
                }, 1500); // 1.5s delay simulado
            }
        });
    }

});
