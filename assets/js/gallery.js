const galleryItems = [
  {
    src: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=600&q=80',
    title: 'Community garden harvest',
    category: 'gardens',
    width: 800,
    height: 1100,
  },
  {
    src: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=600&q=80',
    title: 'Neighborhood picnic',
    category: 'events',
    width: 1000,
    height: 700,
  },
  {
    src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80',
    title: 'Students learning outdoors',
    category: 'education',
    width: 900,
    height: 1200,
  },
  {
    src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
    title: 'Volunteer team planting',
    category: 'volunteers',
    width: 900,
    height: 700,
  },
  {
    src: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=600&q=80',
    title: 'Neighbors sharing stories',
    category: 'community',
    width: 900,
    height: 1150,
  },
  {
    src: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=600&q=80',
    title: 'Garden workshop',
    category: 'gardens',
    width: 1000,
    height: 700,
  },
  {
    src: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=600&q=80',
    title: 'Community event setup',
    category: 'events',
    width: 800,
    height: 1100,
  },
  {
    src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80',
    title: 'Youth education day',
    category: 'education',
    width: 900,
    height: 1200,
  },
];

const grid = document.getElementById('gallery-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
let activeFilter = 'all';

function buildGallery() {
  if (!grid) return;

  const items = galleryItems.filter((item) => activeFilter === 'all' || item.category === activeFilter);

  grid.innerHTML = items
    .map((item, index) => {
      const aspectClass = index % 3 === 0 ? 'gallery-card tall' : index % 2 === 0 ? 'gallery-card wide' : 'gallery-card';
      return `
        <figure class="gallery-card ${aspectClass}" data-category="${item.category}">
          <a href="${item.src}" class="glightbox" data-glightbox="title: ${item.title}; description: ${item.title}" aria-label="Open ${item.title} in lightbox">
            <img src="${item.thumb}" alt="${item.title}" loading="lazy" decoding="async" width="${item.width}" height="${item.height}" />
            <div class="gallery-overlay" aria-hidden="true">
              <span class="overlay-label">View Photo</span>
            </div>
          </a>
        </figure>
      `;
    })
    .join('');

  if (window.GLightbox) {
    const lightbox = GLightbox({ selector: '.glightbox' });
    lightbox.reload();
  }
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => {
      btn.classList.remove('active');
      btn.setAttribute('aria-pressed', 'false');
    });

    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');
    activeFilter = button.dataset.filter || 'all';
    buildGallery();
  });
});

buildGallery();
