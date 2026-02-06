// ========================================
// MAIN JAVASCRIPT - INTERACTIVITY
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initNavbar();
    initDarkMode();
    initMenuFilter();
    initGallery();
    initMenuModal();
    initReservationForm();
    initScrollReveal();
    renderDynamicContent();
});

// ========================================
// LOADER
// ========================================
function initLoader() {
    const loader = document.querySelector('.loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 1000);
    }
}

// ========================================
// NAVBAR
// ========================================
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle?.classList.remove('active');
            navMenu?.classList.remove('active');
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ========================================
// DARK MODE
// ========================================
function initDarkMode() {
    const themeToggle = document.querySelector('.theme-toggle');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedTheme = localStorage.getItem('theme');

    // Set initial theme
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.body.classList.add('dark');
    }

    // Toggle theme
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark');
            const isDark = document.body.classList.contains('dark');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
    }
}

// ========================================
// MENU FILTER
// ========================================
function initMenuFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuGrid = document.querySelector('.menu-grid');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Filter menu items
            const category = btn.dataset.category;
            renderMenuItems(category);
        });
    });
}

function renderMenuItems(category = 'all') {
    const menuGrid = document.querySelector('.menu-grid');
    if (!menuGrid) return;

    const filteredItems = category === 'all'
        ? MENU_DATA
        : MENU_DATA.filter(item => item.kategori === category);

    menuGrid.innerHTML = filteredItems.map(item => `
    <div class="menu-card ${item.popular ? 'popular' : ''}" data-category="${item.kategori}" data-id="${item.id}">
      <div class="menu-card-image">
        <img src="${item.gambar || 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80'}" alt="${item.nama}" loading="lazy">
        ${item.popular ? '<span class="popular-badge"><img src="assets/icons/star.svg" alt="Popular"> Popular</span>' : ''}
      </div>
      <div class="menu-card-content">
        <div class="menu-card-header">
          <h4>${item.nama}</h4>
          <span class="menu-price">Rp ${formatPrice(item.harga)}</span>
        </div>
        <p>${item.deskripsi}</p>
        <span class="menu-category-badge">${item.kategori}</span>
      </div>
    </div>
  `).join('');

    // Animate cards
    const cards = menuGrid.querySelectorAll('.menu-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'all 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 50);

        // Add click event for popup
        card.addEventListener('click', () => {
            const itemId = parseInt(card.dataset.id);
            const item = MENU_DATA.find(m => m.id === itemId);
            if (item) showMenuDetail(item);
        });
    });
}

// ========================================
// MENU DETAIL POPUP
// ========================================
function showMenuDetail(item) {
    const modal = document.querySelector('.menu-modal');
    if (!modal) return;

    const modalContent = modal.querySelector('.menu-modal-content');
    modalContent.innerHTML = `
        <div class="menu-modal-image">
            <img src="${item.gambar || 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80'}" alt="${item.nama}">
            ${item.popular ? '<span class="popular-badge large"><img src="assets/icons/star.svg" alt="Popular"> Popular</span>' : ''}
        </div>
        <div class="menu-modal-info">
            <span class="menu-category-badge">${item.kategori}</span>
            <h3>${item.nama}</h3>
            <p class="menu-modal-desc">${item.deskripsi}</p>
            <div class="menu-modal-price">Rp ${formatPrice(item.harga)}</div>
            <button class="btn btn-whatsapp btn-order" onclick="orderItem('${item.nama}', ${item.harga})">
                Pesan via WhatsApp
            </button>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMenuModal() {
    const modal = document.querySelector('.menu-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function initMenuModal() {
    const modal = document.querySelector('.menu-modal');
    if (!modal) return;

    // Close modal when clicking outside content
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeMenuModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeMenuModal();
        }
    });
}

function orderItem(nama, harga) {
    const message = `Halo ${CAFE_CONFIG.nama}! 👋\n\nSaya ingin memesan:\n🍽️ ${nama}\n💰 Rp ${formatPrice(harga)}\n\nMohon konfirmasinya, terima kasih! 🙏`;
    const whatsappUrl = `https://wa.me/${CAFE_CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// ========================================
// GALLERY
// ========================================
function initGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const modal = document.querySelector('.gallery-modal');
    const modalImg = modal?.querySelector('img');
    const modalClose = modal?.querySelector('.modal-close');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            if (modalImg && img) {
                modalImg.src = img.src;
                modalImg.alt = img.alt;
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Close modal
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    function closeModal() {
        modal?.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ========================================
// RESERVATION FORM
// ========================================
function initReservationForm() {
    const form = document.querySelector('.reservation-form form');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(form);
            const nama = formData.get('nama');
            const tanggal = formData.get('tanggal');
            const jam = formData.get('jam');
            const jumlah = formData.get('jumlah');
            const catatan = formData.get('catatan') || '-';

            // Format message for WhatsApp
            const message = `Halo ${CAFE_CONFIG.nama}! 👋

Saya ingin melakukan reservasi:
📛 Nama: ${nama}
📅 Tanggal: ${formatDate(tanggal)}
⏰ Jam: ${jam}
👥 Jumlah Orang: ${jumlah}
📝 Catatan: ${catatan}

Mohon konfirmasinya, terima kasih! 🙏`;

            // Open WhatsApp
            const whatsappUrl = `https://wa.me/${CAFE_CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');

            // Reset form
            form.reset();
        });
    }
}

function formatDate(dateStr) {
    const date = new Date(dateStr);
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('id-ID', options);
}

// ========================================
// SCROLL REVEAL
// ========================================
function initScrollReveal() {
    const fadeElements = document.querySelectorAll('.fade-in');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    fadeElements.forEach(el => observer.observe(el));
}

// ========================================
// RENDER DYNAMIC CONTENT
// ========================================
function renderDynamicContent() {
    // Update cafe name and tagline
    document.querySelectorAll('.cafe-name').forEach(el => {
        el.textContent = CAFE_CONFIG.nama;
    });

    document.querySelectorAll('.cafe-tagline').forEach(el => {
        el.textContent = CAFE_CONFIG.tagline;
    });

    // Render menu items
    renderMenuItems('all');

    // Render testimonials
    renderTestimonials();

    // Update contact info
    updateContactInfo();
}

function renderTestimonials() {
    const container = document.querySelector('.testimonials-grid');
    if (!container) return;

    const starIcon = '<img src="assets/icons/star.svg" alt="star">';

    container.innerHTML = TESTIMONIALS_DATA.map(item => `
    <div class="testimonial-card fade-in">
      <div class="testimonial-rating">${starIcon.repeat(item.rating)}</div>
      <p class="testimonial-text">"${item.teks}"</p>
      <p class="testimonial-author">— ${item.nama}</p>
    </div>
  `).join('');
}

function updateContactInfo() {
    // Update address
    const addressEl = document.querySelector('.info-address');
    if (addressEl) addressEl.textContent = CAFE_CONFIG.alamat;

    // Update phone
    const phoneEl = document.querySelector('.info-phone');
    if (phoneEl) phoneEl.textContent = CAFE_CONFIG.telepon;

    // Update email
    const emailEl = document.querySelector('.info-email');
    if (emailEl) emailEl.textContent = CAFE_CONFIG.email;

    // Update hours
    const hoursWeekday = document.querySelector('.info-hours-weekday');
    if (hoursWeekday) hoursWeekday.textContent = `Senin - Jumat: ${CAFE_CONFIG.jamOperasional.weekday}`;

    const hoursWeekend = document.querySelector('.info-hours-weekend');
    if (hoursWeekend) hoursWeekend.textContent = `Sabtu - Minggu: ${CAFE_CONFIG.jamOperasional.weekend}`;

    // Update Google Maps
    const mapFrame = document.querySelector('.map-container iframe');
    if (mapFrame) mapFrame.src = CAFE_CONFIG.googleMapsEmbed;

    // Update social links
    const igLink = document.querySelector('.social-instagram');
    if (igLink) igLink.href = CAFE_CONFIG.socialMedia.instagram;

    const fbLink = document.querySelector('.social-facebook');
    if (fbLink) fbLink.href = CAFE_CONFIG.socialMedia.facebook;

    const ttLink = document.querySelector('.social-tiktok');
    if (ttLink) ttLink.href = CAFE_CONFIG.socialMedia.tiktok;
}

// ========================================
// LAZY LOADING IMAGES
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    const lazyImages = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => imageObserver.observe(img));
});
