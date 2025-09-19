// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Persistent favorites using localStorage
const FAVORITES_KEY = 'homeland_favorites';
function getFavs(){
    try { return JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]'); } catch { return []; }
}
function setFavs(arr){ localStorage.setItem(FAVORITES_KEY, JSON.stringify(arr)); }
function toggleFav(id){
    const favs = new Set(getFavs());
    if (favs.has(id)) favs.delete(id); else favs.add(id);
    setFavs(Array.from(favs));
    updateFavIcons();
}
function isFav(id){ return new Set(getFavs()).has(id); }
function updateFavIcons(){
    document.querySelectorAll('[data-id]').forEach(el => {
        const id = el.getAttribute('data-id');
        const btn = el.matches('#detailFav') ? el : el.querySelector('.btn-icon');
        if (!btn) return;
        const icon = btn.querySelector('i');
        if (!icon) return;
        if (isFav(id)) { icon.classList.remove('far'); icon.classList.add('fas','text-red-500'); }
        else { icon.classList.remove('fas','text-red-500'); icon.classList.add('far'); }
    });
}

// Set active nav item by current URL (run immediately)
const path = window.location.pathname.split('/').pop() || 'index.html';
navItems.forEach(item => {
    const href = item.getAttribute('href');
    item.classList.remove('active');
    if ((path === '' && href === 'index.html') || href === path) {
        item.classList.add('active');
    }

// Property details page population
(function populatePropertyDetail(){
    const isDetail = document.getElementById('propTitle');
    if (!isDetail) return;
    const url = new URL(window.location.href);
    const id = url.searchParams.get('id') || 'l1';
    const data = {
        l1: {
            title: '871 Crenshaw Blvd',
            city: 'Los Angeles, CA',
            status: 'For Sale',
            price: '$2,250,500',
            beds: '3 Beds', baths: '2 Baths', area: '1,620 sqft',
            cover: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80',
            gallery: [
                'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80'
            ],
            description: 'Beautiful modern home situated in a prime Los Angeles neighborhood with open floor plan and ample natural light.'
        },
        l2: {
            title: '825B 5th Avenue', city: 'New York, NY', status: 'For Rent', price: '$3,600/mo',
            beds: '2 Beds', baths: '1 Bath', area: '980 sqft',
            cover: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c52f?auto=format&fit=crop&w=1200&q=80',
            gallery: [
                'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1444419988131-046ed4e5ffd6?auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1502673530728-f79b4cab31b1?auto=format&fit=crop&w=800&q=80'
            ],
            description: 'Stylish condo in the heart of NYC, close to parks, cafes, and transit. Perfect for city living.'
        },
        l3: { title: '635 Lucerne Blvd', city: 'Miami, FL', status: 'For Sale', price: '$925,500', beds: '2 Beds', baths: '2 Baths', area: '1,450 sqft', cover: 'https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=1200&q=80', gallery: [], description: 'Sunny apartment with ocean breezes, updated kitchen and pool access.' },
        l4: { title: '9215 S. Berendo St', city: 'Los Angeles, CA', status: 'For Sale', price: '$2,265,500', beds: '4 Beds', baths: '3 Baths', area: '2,700 sqft', cover: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80', gallery: [], description: 'Spacious family home with landscaped yard and 2-car garage.' },
        l5: { title: '871 Crenshaw Blvd', city: 'New York, NY', status: 'For Rent', price: '$2,050/mo', beds: '1 Bed', baths: '1 Bath', area: '620 sqft', cover: 'https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80', gallery: [], description: 'Cozy rental with skyline views and modern finishes.' },
        l6: { title: '635 Lucerne Blvd', city: 'Miami, FL', status: 'For Sale', price: '$1,225,500', beds: '3 Beds', baths: '2 Baths', area: '1,930 sqft', cover: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80', gallery: [], description: 'Contemporary apartment near downtown amenities.' }
    };
    const p = data[id] || data.l1;
    const q = (sel) => document.querySelector(sel);
    q('#propTitle').textContent = p.title;
    q('#propLocation').innerHTML = `<i class="fas fa-map-marker-alt"></i> ${p.city}`;
    q('#featBeds').innerHTML = `<i class="fas fa-bed"></i> ${p.beds}`;
    q('#featBaths').innerHTML = `<i class="fas fa-bath"></i> ${p.baths}`;
    q('#featArea').innerHTML = `<i class="fas fa-vector-square"></i> ${p.area}`;
    q('#propPrice').textContent = p.price;
    q('#propStatus').textContent = p.status;
    const main = q('#propMainImage');
    if (main) main.src = p.cover;
    q('#propDescription').textContent = p.description;
    const gallery = q('#propGallery');
    if (gallery && p.gallery && p.gallery.length) {
        gallery.innerHTML = p.gallery.map((src,idx) => `<img data-idx="${idx}" class="${idx===0?'active':''}" src="${src}" alt="thumb">`).join('');
    }

    // carousel behavior
    const thumbs = document.querySelectorAll('#propGallery img');
    let current = 0;
    function show(i){
        if (!p.gallery || !p.gallery.length) return;
        current = (i + p.gallery.length) % p.gallery.length;
        if (main) main.src = p.gallery[current];
        thumbs.forEach(t=>t.classList.remove('active'));
        const active = document.querySelector(`#propGallery img[data-idx="${current}"]`);
        if (active) active.classList.add('active');
    }
    document.getElementById('prevBtn')?.addEventListener('click', ()=> show(current-1));
    document.getElementById('nextBtn')?.addEventListener('click', ()=> show(current+1));
    thumbs.forEach(t => t.addEventListener('click', ()=> show(parseInt(t.dataset.idx,10))));
})();
});

// Properties page: filtering + pagination (static)
const propGrid = document.getElementById('propertiesGrid');
const propPagination = document.getElementById('propPagination');
const filterBar = document.getElementById('filterBar');
if (propGrid && propPagination) {
    // Helpers to read/write query params
    function getParams() {
        const url = new URL(window.location.href);
        return {
            type: url.searchParams.get('type') || 'all',
            status: url.searchParams.get('status') || 'all',
            city: url.searchParams.get('city') || 'all',
            page: parseInt(url.searchParams.get('page') || '1', 10)
        };
    }
    function setParams(params) {
        const url = new URL(window.location.href);
        Object.entries(params).forEach(([k,v]) => url.searchParams.set(k, String(v)));
        history.replaceState(null, '', url.toString());
    }

    let cards = Array.from(propGrid.querySelectorAll('.property-card'));
    const perPage = 6;
    let filtered = cards.slice();

    function applyFilters() {
        const type = (filterBar?.querySelector('select[name="type"]').value || 'all');
        const status = (filterBar?.querySelector('select[name="status"]').value || 'all');
        const city = (filterBar?.querySelector('select[name="city"]').value || 'all');
        filtered = cards.filter(card => {
            const t = card.dataset.type; const s = card.dataset.status; const c = card.dataset.city;
            const okType = type === 'all' || t === type;
            const okStatus = status === 'all' || s === status;
            const okCity = city === 'all' || c === city;
            return okType && okStatus && okCity;
        });
    }

    function renderProp(page) {
        const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
        const current = Math.min(page, totalPages);
        cards.forEach(card => { card.style.display = 'none'; });
        const start = (current - 1) * perPage;
        const end = start + perPage;
        filtered.slice(start, end).forEach(card => { card.style.display = ''; });
        propPagination.querySelectorAll('a').forEach(a => a.classList.remove('active'));
        const link = propPagination.querySelector(`a[data-page="${current}"]`);
        if (link) link.classList.add('active');
    }

    propPagination.addEventListener('click', (e) => {
        const a = e.target.closest('a[data-page]');
        if (!a) return;
        e.preventDefault();
        const page = parseInt(a.dataset.page, 10);
        renderProp(page);
        // persist page to URL
        const currentParams = getParams();
        setParams({ ...currentParams, page });
        window.scrollTo({ top: propGrid.offsetTop - 80, behavior: 'smooth' });
    });

    if (filterBar) {
        filterBar.addEventListener('submit', (e) => {
            e.preventDefault();
            applyFilters();
            renderProp(1);
            // persist filters to URL and reset page to 1
            const type = filterBar.querySelector('select[name="type"]').value;
            const status = filterBar.querySelector('select[name="status"]').value;
            const city = filterBar.querySelector('select[name="city"]').value;
            setParams({ type, status, city, page: 1 });
        });
    }

    // Initialize from URL params
    const initial = getParams();
    if (filterBar) {
        filterBar.querySelector('select[name="type"]').value = initial.type;
        filterBar.querySelector('select[name="status"]').value = initial.status;
        filterBar.querySelector('select[name="city"]').value = initial.city;
    }
    applyFilters();
    renderProp(initial.page || 1);
}

// Close mobile menu when clicking on a nav link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Sticky Navigation
const navbar = document.querySelector('.navbar');
const heroSection = document.querySelector('.hero');

const observerOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'transparent';
            navbar.style.boxShadow = 'none';
        }
    });
}, observerOptions);

if (heroSection) {
    observer.observe(heroSection);
}

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Add active class to current section in navigation (for single-page sections)

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });
    
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active');
        }
    });
});

// Property Search Functionality
const searchInput = document.querySelector('.search-input input');
const searchButton = document.querySelector('.search-box .btn-primary');

if (searchButton) {
    searchButton.addEventListener('click', performSearch);
}

if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

function performSearch() {
    const searchTerm = searchInput.value.trim();
    if (searchTerm) {
        // In a real application, you would make an API call here
        alert(`Searching for: ${searchTerm}`);
        // window.location.href = `/search?q=${encodeURIComponent(searchTerm)}`;
    }
}

// Property Card Hover Effect
const propertyCards = document.querySelectorAll('.property-card');

propertyCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-5px)';
        card.style.boxShadow = '0 10px 25px -5px rgba(0, 0, 0, 0.1)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
        card.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
    });
});

// Favorite Button Toggle
document.querySelectorAll('.property-card').forEach(card => {
    const id = card.getAttribute('data-id');
    const btn = card.querySelector('.btn-icon');
    if (!btn || !id) return;
    btn.addEventListener('click', (e) => {
        e.preventDefault(); e.stopPropagation();
        toggleFav(id);
    });
});
// detail page favorite
const detailFavBtn = document.getElementById('detailFav');
if (detailFavBtn) {
    const url = new URL(window.location.href);
    const id = url.searchParams.get('id') || 'l1';
    detailFavBtn.setAttribute('data-id', id);
    detailFavBtn.addEventListener('click', (e)=>{ e.preventDefault(); toggleFav(id); });
}
// initial render
updateFavIcons();

// Lazy Loading Images
const lazyImages = document.querySelectorAll('img[data-src]');

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => {
        imageObserver.observe(img);
    });
}

// Contact form validation and submission (static)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const status = document.getElementById('formStatus');
        const data = new FormData(form);
        const name = data.get('name')?.toString().trim();
        const email = data.get('email')?.toString().trim();
        const subject = data.get('subject')?.toString().trim();
        const message = data.get('message')?.toString().trim();

        // simple validations
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!name || !email || !subject || !message) {
            status.textContent = 'Please fill in all fields.';
            status.style.color = '#ef4444';
            return;
        }
        if (!emailRegex.test(email)) {
            status.textContent = 'Please enter a valid email address.';
            status.style.color = '#ef4444';
            return;
        }

        status.textContent = 'Sending...';
        status.style.color = '#6b7280';
        setTimeout(() => {
            status.textContent = 'Message sent successfully! We will get back to you soon.';
            status.style.color = '#10b981';
            form.reset();
        }, 800);
    });
}

// Simple client-side pagination for blog cards (static demo)
const blogGrid = document.getElementById('blogGrid');
const pagination = document.getElementById('pagination');
if (blogGrid && pagination) {
    const cards = Array.from(blogGrid.querySelectorAll('.blog-card'));
    const perPage = 6;
    function render(page) {
        const start = (page - 1) * perPage;
        const end = start + perPage;
        cards.forEach((card, idx) => {
            card.style.display = (idx >= start && idx < end) ? '' : 'none';
        });
        pagination.querySelectorAll('a').forEach(a => a.classList.remove('active'));
        const current = pagination.querySelector(`a[data-page="${page}"]`);
        if (current) current.classList.add('active');
    }
    pagination.addEventListener('click', (e) => {
        const a = e.target.closest('a[data-page]');
        if (!a) return;
        e.preventDefault();
        const page = parseInt(a.dataset.page, 10);
        render(page);
        window.scrollTo({ top: blogGrid.offsetTop - 80, behavior: 'smooth' });
    });
    render(1);
}
