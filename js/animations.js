// =======================================
// ANIMACIONES AL HACER SCROLL
// =======================================

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.2
});

document.querySelectorAll(

".card,.promo-card,.service,.section-header,.about-grid,.contact-grid"

).forEach(el=>{

    el.classList.add("fade-up");

    observer.observe(el);

});