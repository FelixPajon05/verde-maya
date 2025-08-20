
    function scrollToSection(id) {
      document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
    }

    // Carousel Servicios
    let carouselIndex = 0;
    function moveCarousel(direction) {
      const track = document.getElementById('carouselTrack');
      const total = track.children.length;
      carouselIndex = (carouselIndex + direction + total) % total;
      track.style.transform = `translateX(-${carouselIndex * 100}%)`;
    }

    // Carousel Testimonios (automático)
    let testimonialIndex = 0;
    setInterval(() => {
      const track = document.getElementById('testimonialTrack');
      const total = track.children.length;
      testimonialIndex = (testimonialIndex + 1) % total;
      track.style.transform = `translateX(-${testimonialIndex * 100}%)`;
    }, 4000);