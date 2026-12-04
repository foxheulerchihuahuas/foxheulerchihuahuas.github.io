/*!
* Start Bootstrap - Freelancer v7.0.7 (https://startbootstrap.com/theme/freelancer)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-freelancer/blob/master/LICENSE)
*/
//
// Scripts
// 

window.addEventListener('DOMContentLoaded', event => {

    // Navbar shrink function
    var navbarShrink = function () {
        const navbarCollapsible = document.body.querySelector('#mainNav');
        if (!navbarCollapsible) {
            return;
        }
        if (window.scrollY === 0) {
            navbarCollapsible.classList.remove('navbar-shrink')
        } else {
            navbarCollapsible.classList.add('navbar-shrink')
        }

    };

    // Shrink the navbar 
    navbarShrink();

    // Shrink the navbar when page is scrolled
    document.addEventListener('scroll', navbarShrink);

    // Activate Bootstrap scrollspy on the main nav element
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            rootMargin: '0px 0px -40%',
        });
    };

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

});

// Álbum de fotos da página individual: abre a foto ampliada com navegação
window.addEventListener('DOMContentLoaded', () => {
    const lightbox = document.getElementById('chiLightbox');
    const allThumbs = [].slice.call(document.querySelectorAll('.chi-thumb, .chi-post-img'));
    if (!lightbox || !allThumbs.length) {
        return;
    }
    // Cada seção (álbum, blog) navega só entre as suas próprias fotos
    let thumbs = allThumbs;
    const modal = new bootstrap.Modal(lightbox);
    const img = document.getElementById('chiLightboxImg');
    const caption = document.getElementById('chiLightboxCaption');
    let current = 0;

    const show = (index) => {
        current = (index + thumbs.length) % thumbs.length;
        const thumb = thumbs[current];
        img.src = thumb.getAttribute('href');
        const thumbImg = thumb.querySelector('img');
        img.alt = thumb.dataset.caption || (thumbImg ? thumbImg.alt : '');
        caption.textContent = thumb.dataset.caption || '';
    };

    allThumbs.forEach((thumb) => {
        thumb.addEventListener('click', (event) => {
            event.preventDefault();
            // Pai/mãe ainda sem foto (silhueta): não abre
            if (thumb.closest('.chi-sem-foto')) {
                return;
            }
            const section = thumb.closest('section');
            thumbs = allThumbs.filter((t) => t.closest('section') === section && !t.closest('.chi-sem-foto'));
            show(thumbs.indexOf(thumb));
            modal.show();
        });
    });

    lightbox.querySelector('.chi-lightbox-prev').addEventListener('click', () => show(current - 1));
    lightbox.querySelector('.chi-lightbox-next').addEventListener('click', () => show(current + 1));
    lightbox.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') show(current - 1);
        if (event.key === 'ArrowRight') show(current + 1);
    });
});
