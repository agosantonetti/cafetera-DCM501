document.addEventListener("DOMContentLoaded", () => {

    // ── NAVBAR: fondo al hacer scroll ─────────────────────────────────────────
    const header = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 40);
    });

    // ── ATRIBUTOS: aparición de tarjetas al hacer scroll ──────────────────────
    const cards = document.querySelectorAll('.attr-card');
    const attrSection = document.querySelector('.attributes');

    if (attrSection) {
        const attrObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    attrSection.classList.add('attributes--visible');
                    cards.forEach((card, i) => {
                        setTimeout(() => card.classList.add('attr-card--visible'), i * 150);
                    });
                    attrObserver.unobserve(attrSection);
                }
            });
        }, { threshold: 0.2 });

        attrObserver.observe(attrSection);
    }

    // ── FEATURE SECTION: entrada premium al estilo Apple ─────────────────────
    const featureSection = document.querySelector('.feature-section');
    const featureImg     = document.querySelector('.feature-img');
    const featureContent = document.querySelector('.feature-content');
    const featureItems   = document.querySelectorAll(
        '.feature-subtitle, .feature-title, .feature-badges, .feature-description, .feature-content .btn-wrapper'
    );

    if (featureSection) {
        // Estado inicial — todo oculto
        featureImg.style.opacity        = '0';
        featureImg.style.transform      = 'scale(1.04)';
        featureImg.style.transition     = 'opacity 1.4s cubic-bezier(0.25, 1, 0.5, 1), transform 1.6s cubic-bezier(0.25, 1, 0.5, 1)';

        featureContent.style.opacity    = '0';
        featureContent.style.transition = 'opacity 0.01s';

        featureItems.forEach(el => {
            el.style.opacity   = '0';
            el.style.transform = 'translateY(18px)';
            el.style.transition = 'opacity 0.01s, transform 0.01s';
        });

        const featureObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {

                    // 1. Imagen: fade in + zoom out suave
                    setTimeout(() => {
                        featureImg.style.opacity   = '1';
                        featureImg.style.transform = 'scale(1)';
                    }, 100);

                    // 2. Contenedor de texto: aparece con la imagen
                    setTimeout(() => {
                        featureContent.style.opacity    = '1';
                        featureContent.style.transition = 'opacity 1s cubic-bezier(0.25, 1, 0.5, 1)';
                    }, 300);

                    // 3. Cada elemento de texto: fadeUp escalonado
                    featureItems.forEach((el, i) => {
                        setTimeout(() => {
                            el.style.transition = `opacity 0.9s cubic-bezier(0.25, 1, 0.5, 1), transform 0.9s cubic-bezier(0.25, 1, 0.5, 1)`;
                            el.style.opacity    = '1';
                            el.style.transform  = 'translateY(0)';
                        }, 500 + i * 120);
                    });

                    featureObserver.unobserve(featureSection);
                }
            });
        }, { threshold: 0.15 });

        featureObserver.observe(featureSection);
    }

    // ── PARTES: aparición al hacer scroll ────────────────────────────────────
    const partsSection = document.querySelector('.parts-section');
    const partsTitle   = document.querySelector('.parts-title');
    const partCols     = document.querySelectorAll('.part-col');

    if (partsSection) {
        partsTitle.style.opacity    = '0';
        partsTitle.style.transform  = 'translateY(20px)';
        partsTitle.style.transition = 'opacity 0.01s, transform 0.01s';

        partCols.forEach(col => {
            col.style.opacity    = '0';
            col.style.transform  = 'translateY(30px)';
            col.style.transition = 'opacity 0.01s, transform 0.01s';
        });

        const partsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {

                    setTimeout(() => {
                        partsTitle.style.transition = 'opacity 1s cubic-bezier(0.25, 1, 0.5, 1), transform 1s cubic-bezier(0.25, 1, 0.5, 1)';
                        partsTitle.style.opacity    = '1';
                        partsTitle.style.transform  = 'translateY(0)';
                    }, 100);

                    partCols.forEach((col, i) => {
                        setTimeout(() => {
                            col.style.transition = 'opacity 0.9s cubic-bezier(0.25, 1, 0.5, 1), transform 0.9s cubic-bezier(0.25, 1, 0.5, 1)';
                            col.style.opacity    = '1';
                            col.style.transform  = 'translateY(0)';
                        }, 300 + i * 120);
                    });

                    partsObserver.unobserve(partsSection);
                }
            });
        }, { threshold: 0.15 });

        partsObserver.observe(partsSection);
    }

    // ── DETALLES: aparición al hacer scroll ───────────────────────────────────
    const detailsSection    = document.querySelector('.details-section');
    const detailsImg        = document.querySelector('.details-img');
    const detailsTitleRow   = document.querySelector('.details-title-row');
    const detailBlocks      = document.querySelectorAll('.detail-block');

    if (detailsSection) {
        detailsTitleRow.style.opacity    = '0';
        detailsTitleRow.style.transform  = 'translateY(16px)';
        detailsTitleRow.style.transition = 'opacity 0.01s, transform 0.01s';

        const detailsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {

                    setTimeout(() => {
                        detailsImg.classList.add('details-img--visible');
                    }, 100);

                    setTimeout(() => {
                        detailsTitleRow.style.transition = 'opacity 1s cubic-bezier(0.25, 1, 0.5, 1), transform 1s cubic-bezier(0.25, 1, 0.5, 1)';
                        detailsTitleRow.style.opacity    = '1';
                        detailsTitleRow.style.transform  = 'translateY(0)';
                    }, 300);

                    detailBlocks.forEach((block, i) => {
                        setTimeout(() => block.classList.add('detail-block--visible'), 600 + i * 180);
                    });

                    detailsObserver.unobserve(detailsSection);
                }
            });
        }, { threshold: 0.2 });

        detailsObserver.observe(detailsSection);
    }

});
