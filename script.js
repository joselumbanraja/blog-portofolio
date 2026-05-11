// ============================================================
//  SCRIPT.JS — FULL VERSION
//  Jose Rafael Lumbanraja | Portfolio
//  Updated for redesigned projects section
// ============================================================


// ===== LOADING SCREEN =====
window.addEventListener('load', () => {
  const loader = document.querySelector('.loader');
  setTimeout(() => loader.classList.add('hidden'), 2000);
});


// ===== NAVBAR MOBILE TOGGLE =====
const menuToggle = document.querySelector('.menu-toggle');
const navLinks   = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  const isActive = navLinks.classList.toggle('active');
  document.body.classList.toggle('no-scroll', isActive);
  menuToggle.classList.toggle('active', isActive);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    menuToggle.classList.remove('active');
    document.body.classList.remove('no-scroll');
  });
});

document.addEventListener('click', (e) => {
  if (
    navLinks.classList.contains('active') &&
    !navLinks.contains(e.target) &&
    !menuToggle.contains(e.target)
  ) {
    navLinks.classList.remove('active');
    menuToggle.classList.remove('active');
    document.body.classList.remove('no-scroll');
  }
});


// ===== NAVBAR BACKGROUND ON SCROLL =====
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  navbar.style.background = window.scrollY > 50
    ? 'rgba(8, 12, 22, 0.98)'
    : 'rgba(8, 12, 22, 0.85)';
});


// ===== ACTIVE NAV LINK ON SCROLL =====
const sections    = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (scrollY >= section.offsetTop - 200) {
      current = section.getAttribute('id');
    }
  });

  navLinksAll.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
});


// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible', 'fade-in-up');
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

sections.forEach(s => observer.observe(s));


// ===== PROFILE 3D TILT =====
const profileImg = document.querySelector('.profile-3d img');
if (profileImg) {
  profileImg.addEventListener('mousemove', (e) => {
    const rect    = profileImg.getBoundingClientRect();
    const rotateX = ((e.clientY - rect.top)  - rect.height / 2) / 10;
    const rotateY = (rect.width / 2 - (e.clientX - rect.left)) / 10;
    profileImg.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  });
  profileImg.addEventListener('mouseleave', () => {
    profileImg.style.transform = 'rotateX(0) rotateY(0) scale(1)';
  });
}


// ===== CAREER TABS =====
document.addEventListener('DOMContentLoaded', () => {
  const tabButtons  = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.career-content');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabButtons.forEach(b  => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const el = document.getElementById(target);
      if (el) el.classList.add('active');
    });
  });
});

// ===== CAREER COLLAPSIBLE (mobile only) =====
(function () {
  const items = document.querySelectorAll('.experience-item');
  if (!items.length) return;

  items.forEach(item => {
    item.addEventListener('click', () => {
      if (window.innerWidth > 768) return; // desktop: tidak aktif
      item.classList.toggle('expanded');
    });
  });
})();

// ===== PROJECT FILTER =====
(function () {
  const filters = document.querySelectorAll('.ps-filter');
  const cards   = document.querySelectorAll('.project-card');
  if (!filters.length) return;

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.dataset.filter;

      cards.forEach(card => {
        const cats = card.dataset.cat || 'all';
        const show = cat === 'all' || cats.split(' ').includes(cat);

        if (show) {
          card.style.display = card.classList.contains('ps-featured') ? 'grid' : 'flex';
          requestAnimationFrame(() => {
            card.style.opacity   = '1';
            card.style.transform = '';
          });
        } else {
          card.style.opacity   = '0';
          card.style.transform = 'scale(0.95) translateY(10px)';
          setTimeout(() => { card.style.display = 'none'; }, 280);
        }
      });
    });
  });
})();


// ===== GALLERY DATA =====
const galleryData = {
  fermentation: {
    images: [
      "img/IoT-Project/1.jpg",
      "img/IoT-Project/2.jpeg",
      "img/IoT-Project/3.jpeg",
      "img/IoT-Project/4.jpeg",
      "img/IoT-Project/5.jpeg"
    ],
    title: "Coffee Fermentation Monitoring System",
    github: "https://github.com/joselumbanraja/fermentation-controller"
  },
  ecommerce: {
    images: [
      "img/laravel-web/Login.png",
      "img/laravel-web/Admin1.png",
      "img/laravel-web/Admin2.png",
      "img/laravel-web/User2.png",
      "img/laravel-web/User3.png",
      "img/laravel-web/User4.png",
      "img/laravel-web/User5.png"
    ],
    title: "Ijabu Coffee E-Commerce Platform",
    github: "https://github.com/joselumbanraja/Laravel-e-commerce"
  },
  flutter: {
    images: [
      "img/app-control&monitoring/0.png",
      "img/app-control&monitoring/1.png",
      "img/app-control&monitoring/2.png",
      "img/app-control&monitoring/3.png",
      "img/app-control&monitoring/4.png",
      "img/app-control&monitoring/5.jpeg"
    ],
    title: "IoT Coffee Control Mobile App",
    github: "https://github.com/joselumbanraja/Coffee-Fermentation-Monitoring-Control-App"
  },
  inventory: {
    images: [
      "img/InventoryApps/inventory-dashboard.png"
    ],
    title: "Inventory Management System",
    github: "https://github.com/joselumbanraja/inventory-app-management"
  },
  dockerised: {
    images: [
      "img/Dockerized/View.png",
      "img/Dockerized/Monitoring-Docker.png",
      "img/Dockerized/Dockerfile.png",
      "img/Dockerized/Docker-compose.png"
    ],
    title: "Dockerised Static Web Application",
    github: "https://github.com/joselumbanraja/Dockerised-Static-WebApplication"
  },
  etl: {
    images: [
      "img/etl/back.jpeg"
    ],
    title: "ETL Pipeline",
    github: "https://github.com/joselumbanraja/ETL-Pipeline/tree/main"
  }
};

let currentGalleryKey = '';
let currentIndex      = 0;


// ===== OPEN GALLERY =====
function openGallery(key) {
  const gallery = galleryData[key];
  if (!gallery) return;

  currentGalleryKey = key;
  currentIndex      = 0;

  document.getElementById('modalTitle').textContent   = gallery.title;
  document.getElementById('githubLink').href          = gallery.github;
  document.getElementById('galleryImage').src         = gallery.images[0];
  document.getElementById('imageCounter').textContent = `1 / ${gallery.images.length}`;

  const wrap = document.getElementById('modalThumbnails');
  wrap.innerHTML = '';
  gallery.images.forEach((src, i) => {
    const img         = document.createElement('img');
    img.src           = src;
    img.className     = 'thumbnail' + (i === 0 ? ' active' : '');
    img.dataset.index = i;
    img.addEventListener('click', () => goToImage(i));
    wrap.appendChild(img);
  });

  document.getElementById('galleryModal').style.display = 'block';
  document.body.style.overflow = 'hidden';
}


// ===== CLOSE GALLERY =====
function closeGallery() {
  document.getElementById('galleryModal').style.display = 'none';
  document.body.style.overflow = '';
}


// ===== NAVIGATE GALLERY =====
function goToImage(index) {
  const gallery = galleryData[currentGalleryKey];
  if (!gallery) return;

  if (index < 0) index = gallery.images.length - 1;
  if (index >= gallery.images.length) index = 0;

  currentIndex = index;

  const img = document.getElementById('galleryImage');
  img.style.opacity   = '0';
  img.style.transform = 'scale(0.97)';

  setTimeout(() => {
    img.src             = gallery.images[index];
    img.style.opacity   = '1';
    img.style.transform = 'scale(1)';
  }, 160);

  document.getElementById('imageCounter').textContent = `${index + 1} / ${gallery.images.length}`;
  document.querySelectorAll('.thumbnail').forEach((t, i) => t.classList.toggle('active', i === index));
}

// Init gallery image transition
window.addEventListener('DOMContentLoaded', () => {
  const gi = document.getElementById('galleryImage');
  if (gi) gi.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
});

// Nav buttons
document.getElementById('prevBtn').addEventListener('click', () => goToImage(currentIndex - 1));
document.getElementById('nextBtn').addEventListener('click', () => goToImage(currentIndex + 1));

// Keyboard
document.addEventListener('keydown', (e) => {
  if (document.getElementById('galleryModal').style.display !== 'block') return;
  if (e.key === 'ArrowLeft')  goToImage(currentIndex - 1);
  if (e.key === 'ArrowRight') goToImage(currentIndex + 1);
  if (e.key === 'Escape')     closeGallery();
});

// Swipe support
let touchStartX = 0;
const modalMain = document.querySelector('.modal-main');
if (modalMain) {
  modalMain.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
  modalMain.addEventListener('touchend',   e => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) diff > 0 ? goToImage(currentIndex + 1) : goToImage(currentIndex - 1);
  });
}

// Close triggers
document.getElementById('modalClose').addEventListener('click', closeGallery);
document.getElementById('modalOverlay').addEventListener('click', closeGallery);

// Open via overlay / btn-preview
document.querySelectorAll('.btn-preview, .project-overlay').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    e.stopPropagation();
    const card = e.currentTarget.closest('.project-card');
    const key  = (card && card.dataset.gallery) || e.currentTarget.dataset.gallery;
    if (key) openGallery(key);
  });
});

// Open via cover image click
document.querySelectorAll('.project-img').forEach(img => {
  img.style.cursor = 'pointer';
  img.addEventListener('click', e => {
    const key = e.currentTarget.closest('.project-card').dataset.gallery;
    if (key) openGallery(key);
  });
});


// ===== TAG COPY + RIPPLE =====
(function () {
  if (!document.getElementById('tagRippleStyle')) {
    const s = document.createElement('style');
    s.id    = 'tagRippleStyle';
    s.textContent = '@keyframes tagRipple{to{transform:translate(-50%,-50%) scale(6);opacity:0;}}';
    document.head.appendChild(s);
  }

  document.querySelectorAll('.tag').forEach(tag => {
    tag.addEventListener('click', function (e) {
      navigator.clipboard.writeText(this.textContent.trim()).catch(() => {});
      this.style.transform = 'scale(0.92)';
      setTimeout(() => { this.style.transform = ''; }, 150);

      const r = document.createElement('span');
      r.style.cssText = `
        position:absolute;left:${e.offsetX}px;top:${e.offsetY}px;
        width:8px;height:8px;background:rgba(255,255,255,0.35);
        border-radius:50%;transform:translate(-50%,-50%) scale(0);
        animation:tagRipple .5s ease forwards;pointer-events:none;
      `;
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(r);
      setTimeout(() => r.remove(), 500);
    });
  });
})();


// ===== READ MORE TOGGLE =====
(function () {
  const desc = document.querySelector('.hero-desc');
  if (!desc) return;

  const btn       = document.createElement('button');
  btn.className   = 'read-more-btn';
  btn.textContent = 'Read more ↓';

  let expanded = false;
  btn.addEventListener('click', () => {
    expanded = !expanded;
    desc.classList.toggle('expanded', expanded);
    btn.textContent = expanded ? 'Read less ↑' : 'Read more ↓';
  });

  desc.parentNode.insertBefore(btn, desc.nextSibling);
})();


// ===== DOWNLOAD PDF =====
function downloadPDF() {
  window.scrollTo(0, 0);
  setTimeout(() => {
    const el = document.getElementById('portofolio');
    html2pdf().set({
      margin: 10,
      filename: 'Jose_Lumbanraja_Portfolio.pdf',
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    }).from(el).save();
  }, 500);
}