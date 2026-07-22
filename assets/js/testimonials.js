document.addEventListener('DOMContentLoaded', () => {
  const testimonialSlider = document.querySelector('[data-testimonial-slider]');
  if (!testimonialSlider) return;

  new Swiper(testimonialSlider, {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    speed: 700,
    grabCursor: true,
    pauseOnMouseEnter: true,
    breakpoints: {
      768: {
        slidesPerView: 2,
      },
      1200: {
        slidesPerView: 3,
      },
    },
    navigation: {
      nextEl: '[data-testimonial-next]',
      prevEl: '[data-testimonial-prev]',
    },
    pagination: {
      el: '[data-testimonial-pagination]',
      clickable: true,
    },
  });
});
