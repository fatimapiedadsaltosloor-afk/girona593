/**
 * GIRONA 593 - JavaScript Principal
 * Funcionalidades: Menú móvil, tabs del menú, formulario WhatsApp,
 * scroll suave, header dinámico, animaciones, back-to-top
 */

(function() {
    'use strict';

    // ========================================
    // Utilidades
    // ========================================
    const $ = (selector, context = document) => context.querySelector(selector);
    const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

    const debounce = (fn, delay) => {
        let timeoutId;
        return (...args) => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => fn.apply(null, args), delay);
        };
    };

    const throttle = (fn, limit) => {
        let inThrottle;
        return (...args) => {
            if (!inThrottle) {
                fn.apply(null, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    };

    // ========================================
    // Header: Scroll effect & Menú móvil
    // ========================================
    const header = $('#header');
    const navToggle = $('.nav__toggle');
    const navMenu = $('#nav-menu');
    const navLinks = $$('.nav__link:not(.nav__link--whatsapp)');

    // Header scroll
    const handleHeaderScroll = throttle(() => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }, 100);

    window.addEventListener('scroll', handleHeaderScroll, { passive: true });

    // Menú móvil toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !isExpanded);
            navMenu.classList.toggle('is-open');
            document.body.style.overflow = isExpanded ? '' : 'hidden';
        });

        // Cerrar menú al hacer click en un enlace
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.setAttribute('aria-expanded', 'false');
                navMenu.classList.remove('is-open');
                document.body.style.overflow = '';
            });
        });

        // Cerrar menú con Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
                navToggle.setAttribute('aria-expanded', 'false');
                navMenu.classList.remove('is-open');
                document.body.style.overflow = '';
                navToggle.focus();
            }
        });

        // Cerrar menú al hacer click fuera
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('is-open') &&
                !navMenu.contains(e.target) &&
                !navToggle.contains(e.target)) {
                navToggle.setAttribute('aria-expanded', 'false');
                navMenu.classList.remove('is-open');
                document.body.style.overflow = '';
            }
        });
    }

    // ========================================
    // Tabs del Menú
    // ========================================
    const menuTabs = $$('.menu__tab');
    const menuPanels = $$('.menu__panel');

    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetId = tab.getAttribute('aria-controls');

            // Actualizar tabs
            menuTabs.forEach(t => {
                t.classList.remove('is-active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('is-active');
            tab.setAttribute('aria-selected', 'true');

            // Actualizar paneles
            menuPanels.forEach(panel => {
                if (panel.id === targetId) {
                    panel.classList.add('is-active');
                    panel.hidden = false;
                } else {
                    panel.classList.remove('is-active');
                    panel.hidden = true;
                }
            });
        });

        // Navegación por teclado
        tab.addEventListener('keydown', (e) => {
            const tabsArray = Array.from(menuTabs);
            const currentIndex = tabsArray.indexOf(tab);
            let nextIndex = currentIndex;

            switch (e.key) {
                case 'ArrowRight':
                    e.preventDefault();
                    nextIndex = (currentIndex + 1) % tabsArray.length;
                    break;
                case 'ArrowLeft':
                    e.preventDefault();
                    nextIndex = (currentIndex - 1 + tabsArray.length) % tabsArray.length;
                    break;
                case 'Home':
                    e.preventDefault();
                    nextIndex = 0;
                    break;
                case 'End':
                    e.preventDefault();
                    nextIndex = tabsArray.length - 1;
                    break;
                default:
                    return;
            }
            tabsArray[nextIndex].focus();
            tabsArray[nextIndex].click();
        });
    });

    // ========================================
    // Formulario de Contacto → WhatsApp
    // ========================================
    const contactForm = $('#contact-form');
    const submitBtn = contactForm ? contactForm.querySelector('button[type="submit"]') : null;

    if (contactForm && submitBtn) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Validación básica
            const requiredFields = contactForm.querySelectorAll('[required]');
            let isValid = true;
            let firstInvalid = null;

            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = 'var(--color-error)';
                    if (!firstInvalid) firstInvalid = field;
                } else {
                    field.style.borderColor = '';
                }
            });

            if (!isValid) {
                firstInvalid?.focus();
                showToast('Por favor completa todos los campos obligatorios', 'error');
                return;
            }

            // Construir mensaje para WhatsApp
            const formData = new FormData(contactForm);
            const nombre = formData.get('nombre');
            const telefono = formData.get('telefono');
            const email = formData.get('email');
            const tipo = formData.get('tipo');
            const mensaje = formData.get('mensaje');

            const tipoLabels = {
                'reserva': '📅 Reserva de mesa',
                'pedido': '📦 Pedido para llevar',
                'evento': '🎉 Evento privado / Grupo',
                'alergias': '🌱 Consulta alergias/dietas',
                'otro': '💬 Otra consulta'
            };

            const whatsappMessage = [
                `Hola GIRONA 593,`,
                ``,
                `${tipoLabels[tipo] || 'Consulta'}`,
                ``,
                `👤 Nombre: ${nombre}`,
                `📞 Teléfono: ${telefono}`,
                email ? `📧 Email: ${email}` : '',
                ``,
                `💬 Mensaje:`,
                mensaje
            ].filter(Boolean).join('\n');

            const encodedMessage = encodeURIComponent(whatsappMessage);
            const whatsappUrl = `https://wa.me/593987455173?text=${encodedMessage}`;

            // Feedback visual
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;

            // Pequeño delay para UX
            setTimeout(() => {
                window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
                showToast('¡Abriendo WhatsApp! Tu mensaje está listo para enviar.', 'success');
                // contactForm.reset(); // Opcional: limpiar formulario
            }, 300);
        });

        // Limpiar estilos de error al escribir
        $$('input, select, textarea', contactForm).forEach(field => {
            field.addEventListener('input', () => {
                if (field.style.borderColor === 'rgb(198, 40, 40)') {
                    field.style.borderColor = '';
                }
            });
        });
    }

    // ========================================
    // Toast notifications
    // ========================================
    function showToast(message, type = 'info') {
        // Eliminar toast existente
        const existingToast = $('.toast');
        if (existingToast) existingToast.remove();

        const toast = document.createElement('div');
        toast.className = `toast toast--${type}`;
        toast.setAttribute('role', 'alert');
        toast.setAttribute('aria-live', 'polite');
        toast.innerHTML = `
            <span class="toast__message">${message}</span>
            <button class="toast__close" aria-label="Cerrar">×</button>
        `;

        // Estilos inline para el toast
        Object.assign(toast.style, {
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            padding: '1rem 1.5rem',
            background: type === 'success' ? 'var(--color-success)' :
                        type === 'error' ? 'var(--color-error)' :
                        'var(--color-primary)',
            color: 'white',
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-xl)',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            zIndex: 'var(--z-toast)',
            animation: 'slideIn 0.3s ease',
            maxWidth: '90vw',
            minWidth: '280px'
        });

        const closeBtn = toast.querySelector('.toast__close');
        Object.assign(closeBtn.style, {
            background: 'none',
            border: 'none',
            color: 'white',
            fontSize: '1.5rem',
            cursor: 'pointer',
            lineHeight: '1',
            padding: '0',
            opacity: '0.8'
        });

        closeBtn.addEventListener('click', () => removeToast(toast));
        setTimeout(() => removeToast(toast), 5000);

        document.body.appendChild(toast);

        // Animación de entrada
        requestAnimationFrame(() => {
            toast.style.transform = 'translateY(0)';
            toast.style.opacity = '1';
        });
    }

    function removeToast(toast) {
        toast.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }

    // Agregar keyframes para toast
    const toastStyles = document.createElement('style');
    toastStyles.textContent = `
        @keyframes slideIn {
            from { transform: translateY(100px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateY(0); opacity: 1; }
            to { transform: translateY(100px); opacity: 0; }
        }
    `;
    document.head.appendChild(toastStyles);

    // ========================================
    // Back to Top Button
    // ========================================
    const backToTop = $('.back-to-top');

    const handleBackToTop = throttle(() => {
        if (window.scrollY > 300) {
            backToTop.hidden = false;
            requestAnimationFrame(() => backToTop.classList.add('visible'));
        } else {
            backToTop.classList.remove('visible');
            setTimeout(() => { if (!backToTop.classList.contains('visible')) backToTop.hidden = true; }, 300);
        }
    }, 100);

    window.addEventListener('scroll', handleBackToTop, { passive: true });

    backToTop.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ========================================
    // Scroll Suave para enlaces internos
    // ========================================
    $$('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = $(targetId);
            if (target) {
                e.preventDefault();
                const headerHeight = header.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

                window.scrollTo({ top: targetPosition, behavior: 'smooth' });

                // Actualizar URL sin recargar
                history.pushState(null, '', targetId);

                // Focus para accesibilidad
                target.setAttribute('tabindex', '-1');
                target.focus({ preventScroll: true });
            }
        });
    });

    // ========================================
    // Intersection Observer para Animaciones
    // ========================================
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion) {
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -50px 0px',
            threshold: 0.1
        };

        const animationObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                    animationObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observar elementos con clase animate-fade-up
        $$('.animate-fade-up').forEach((el, index) => {
            el.style.animation = `fadeUp 0.6s ease forwards`;
            el.style.animationDelay = `${index * 0.1}s`;
            el.style.animationPlayState = 'paused';
            animationObserver.observe(el);
        });

        // Agregar animaciones a secciones automáticamente
        $$('.section__header, .nosotros__content, .nosotros__image, .menu__item, .galeria__item, .testimonio, .contacto__item, .contacto__form-wrapper').forEach((el, index) => {
            if (!el.classList.contains('animate-fade-up')) {
                el.classList.add('animate-fade-up');
                el.style.animationDelay = `${(index % 6) * 0.1}s`;
                el.style.animationPlayState = 'paused';
                animationObserver.observe(el);
            }
        });
    }

    // ========================================
    // Lazy Loading para iframe del mapa
    // ========================================
    const mapIframe = $('.contacto__map-embed iframe');
    if (mapIframe) {
        const mapObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const iframe = entry.target;
                    if (iframe.dataset.src && !iframe.src) {
                        iframe.src = iframe.dataset.src;
                    }
                    mapObserver.unobserve(iframe);
                }
            });
        }, { rootMargin: '100px' });

        mapIframe.dataset.src = mapIframe.src;
        mapIframe.removeAttribute('src');
        mapObserver.observe(mapIframe);
    }

    // ========================================
    // Detección de iOS para ajustes de viewport
    // ========================================
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    if (isIOS) {
        document.documentElement.classList.add('is-ios');
        // Fix para 100vh en iOS
        const setVH = () => {
            document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`);
        };
        setVH();
        window.addEventListener('resize', debounce(setVH, 100));
    }

    // ========================================
    // Inicialización completa
    // ========================================
    document.addEventListener('DOMContentLoaded', () => {
        // Trigger scroll handlers iniciales
        handleHeaderScroll();
        handleBackToTop();

        // Marcar body como cargado para animaciones CSS
        document.body.classList.add('loaded');

        console.log('🍽️ GIRONA 593 - Sitio cargado correctamente');
    });

})();