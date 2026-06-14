document.addEventListener('DOMContentLoaded', () => {
    // Testimonios iniciales
    let testimonials = [
        {name:"María Rodríguez", pet:"Luna", comment:"¡Excelente atención! Salvaron a mi perrita.", img:"https://randomuser.me/api/portraits/women/22.jpg", rating:5},
        {name:"Juan Pérez", pet:"Milo", comment:"El mejor grooming. Mi gato quedó espectacular.", img:"https://randomuser.me/api/portraits/men/32.jpg", rating:5},
        {name:"Ana Castillo", pet:"Kiwi", comment:"Atención rápida y profesional.", img:"https://randomuser.me/api/portraits/women/44.jpg", rating:5},
        // ... (puedes agregar más)
    ];

    const carouselInner = document.getElementById('carousel-inner');

    function renderTestimonials() {
        carouselInner.innerHTML = '';
        testimonials.forEach((t, i) => {
            const active = i === 0 ? 'active' : '';
            carouselInner.innerHTML += `
                <div class="carousel-item ${active}">
                    <div class="row justify-content-center">
                        <div class="col-md-8 col-lg-6">
                            <div class="testimonial-card p-4 rounded-4 text-center">
                                <img src="${t.img}" class="rounded-circle mb-3 heart-pulse" style="width:100px;height:100px;object-fit:cover;border:4px solid #18BC9C;">
                                <h5>${t.name}</h5>
                                <small>${t.pet}</small>
                                <p class="fst-italic mt-3">"${t.comment}"</p>
                                <div class="text-warning">${'★'.repeat(t.rating)}</div>
                            </div>
                        </div>
                    </div>
                </div>`;
        });
    }
    renderTestimonials();

    // Agregar testimonio
    const addBtn = document.getElementById('addTestimonialBtn');
    const addModal = new bootstrap.Modal(document.getElementById('addTestimonialModal'));

    addBtn.addEventListener('click', () => addModal.show());

    // Estrellas
    let currentRating = 5;
    const starDiv = document.getElementById('starRating');
    starDiv.innerHTML = Array(5).fill('<span>★</span>').join('');
    starDiv.addEventListener('click', e => {
        if(e.target.tagName === 'SPAN') {
            currentRating = Array.from(starDiv.children).indexOf(e.target) + 1;
            Array.from(starDiv.children).forEach((s,i) => s.style.color = i < currentRating ? '#ffc107' : '#ddd');
        }
    });

    document.getElementById('testimonialForm').addEventListener('submit', e => {
        e.preventDefault();
        const newT = {
            name: document.getElementById('tNombre').value,
            pet: document.getElementById('tPet').value,
            comment: document.getElementById('tComment').value,
            img: `https://randomuser.me/api/portraits/${Math.random()>0.5?'women':'men'}/${Math.floor(Math.random()*90)}.jpg`,
            rating: currentRating
        };
        testimonials.unshift(newT);
        renderTestimonials();
        addModal.hide();
        new bootstrap.Modal(document.getElementById('successModal')).show();
        e.target.reset();
    });

    // Formulario contacto
    document.getElementById('contactForm').addEventListener('submit', e => {
        e.preventDefault();
        new bootstrap.Modal(document.getElementById('successModal')).show();
        e.target.reset();
    });
});