// Aparición suave de los bloques al entrar en pantalla. Respeta "reducir movimiento".
(function () {
    "use strict";
    var selector = ".text-center.mb-3.pb-3, .about-text, .service-item, .destination-item, .package-item, .team-item, .blog-item";
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
        return;
    }
    document.addEventListener("DOMContentLoaded", function () {
        var items = Array.prototype.slice.call(document.querySelectorAll(selector));
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) {
                    return;
                }
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            });
        }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

        items.forEach(function (el) {
            // Neighbours in the same row enter one after another, 70 ms apart (at most 5 steps).
            var row = el.closest(".row");
            var index = row ? Array.prototype.indexOf.call(row.querySelectorAll(selector), el) : 0;
            el.style.setProperty("--retraso", Math.min(Math.max(index, 0), 5) * 70 + "ms");
            el.addEventListener("transitionend", function limpiar(event) {
                if (event.propertyName === "opacity") {
                    el.style.setProperty("--retraso", "0ms");
                    el.removeEventListener("transitionend", limpiar);
                }
            });
            el.classList.add("aparece");
            observer.observe(el);
        });
    });
})();


(function ($) {
    "use strict";
    
    // Menu mouse
    $(document).ready(function () {
        function toggleNavbarMethod() {
            if ($(window).width() > 992) {
                $('.navbar .dropdown').on('mouseover', function () {
                    $('.dropdown-toggle', this).trigger('click');
                }).on('mouseout', function () {
                    $('.dropdown-toggle', this).trigger('click').blur();
                });
            } else {
                $('.navbar .dropdown').off('mouseover').off('mouseout');
            }
        }
        toggleNavbarMethod();
        $(window).resize(toggleNavbarMethod);
    });
    
    
    // Boton inicio
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Selector de fecha y hora (solo en las páginas que lo cargan)
    if ($.fn.datetimepicker) {
        $('.date').datetimepicker({
            format: 'L'
        });
        $('.time').datetimepicker({
            format: 'LT'
        });
    }


    // Comentarios carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1500,
        margin: 30,
        dots: true,
        loop: true,
        center: true,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:3
            }
        }
    });
    
})(jQuery);

