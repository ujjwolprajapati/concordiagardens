const events = [
  {
    title: 'Harvest Picnic',
    date: 'Aug 17, 2026',
    location: 'North Garden Plaza',
    description: 'A family-friendly afternoon with music, shared meals, and volunteer activities.',
    image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=900&q=80',
    category: 'upcoming',
    badge: 'Community',
  },
  {
    title: 'Skills Fair',
    date: 'Sep 08, 2026',
    location: 'Concordia Center',
    description: 'Free workshops on wellness, budgeting, and career readiness for local residents.',
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80',
    category: 'upcoming',
    badge: 'Education',
  },
  {
    title: 'Garden Volunteer Day',
    date: 'Jun 12, 2026',
    location: 'River Street Garden',
    description: 'A hands-on morning of planting, composting, and neighborhood connection.',
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=80',
    category: 'upcoming',
    badge: 'Community',
  },
  {
    title: 'Spring Community Breakfast',
    date: 'Apr 22, 2026',
    location: 'Oak Street Hall',
    description: 'A welcoming morning of stories, food, and updates from our neighborhood partners.',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80',
    category: 'past',
    badge: 'Community',
  },
  {
    title: 'Youth Art Workshop',
    date: 'Mar 18, 2026',
    location: 'Westside Studio',
    description: 'An afternoon of painting, leadership, and creative expression for local youth.',
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=900&q=80',
    category: 'past',
    badge: 'Education',
  },
];

const grid = document.getElementById('events-grid');
const filterButtons = document.querySelectorAll('[data-event-filter]');
let activeFilter = 'all';

function renderEvents() {
  if (!grid) return;

  const visibleEvents = events.filter((event) => activeFilter === 'all' || event.category === activeFilter || (activeFilter === 'community' && event.badge === 'Community'));

  grid.innerHTML = visibleEvents
    .map(
      (event) => `
        <div class="col-md-6 col-xl-4">
          <article class="event-card premium-event-card">
            <img src="${event.image}" alt="${event.title}" loading="lazy" decoding="async" />
            <div class="event-card-body">
              <div class="event-meta">
                <span class="event-badge">${event.badge}</span>
                <span class="event-date">${event.date}</span>
              </div>
              <h3>${event.title}</h3>
              <p class="event-location">📍 ${event.location}</p>
              <p>${event.description}</p>
              <a href="#newsletter" class="btn btn-primary">Register</a>
            </div>
          </article>
        </div>
      `
    )
    .join('');
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => {
      btn.classList.remove('active');
      btn.setAttribute('aria-pressed', 'false');
    });

    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');
    activeFilter = button.dataset.eventFilter || 'all';
    renderEvents();
  });
});

renderEvents();
