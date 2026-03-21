// Loading Screen
window.addEventListener('load', () => {
  const loader = document.querySelector('.loader');
  setTimeout(() => {
    loader.classList.add('hidden');
  }, 2000);
});

// Navbar Mobile Toggle — animated hamburger/close
const menuToggle = document.querySelector('.menu-toggle');
const navLinks   = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  const isActive = navLinks.classList.toggle('active');
  document.body.classList.toggle('no-scroll', isActive);

  // Sync .active ke tombol agar animasi ikon berjalan
  menuToggle.classList.toggle('active', isActive);
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    menuToggle.classList.remove('active');
    document.body.classList.remove('no-scroll');
  });
});

// Tutup menu kalau klik di luar area nav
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

// Navbar background on scroll
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(10, 15, 30, 0.97)';
  } else {
    navbar.style.background = 'rgba(10, 15, 30, 0.9)';
  }
});

// Smooth scroll active link highlight
const sections    = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (scrollY >= (sectionTop - 200)) {
      current = section.getAttribute('id');
    }
  });

  navLinksAll.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// Scroll reveal animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible', 'fade-in-up');
    }
  });
}, observerOptions);

sections.forEach(section => observer.observe(section));

// Profile 3D tilt (desktop only)
const profileImg = document.querySelector('.profile-3d img');
if (profileImg) {
  profileImg.addEventListener('mousemove', (e) => {
    const rect = profileImg.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    profileImg.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  });

  profileImg.addEventListener('mouseleave', () => {
    profileImg.style.transform = 'rotateX(0) rotateY(0) scale(1)';
  });
}

// Career tabs
document.addEventListener('DOMContentLoaded', () => {
  const tabButtons  = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.career-content');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabButtons.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(target).classList.add('active');
    });
  });
});

// ===== ADVANCED GALLERY SYSTEM =====
const galleryData = {
  fermentation: {
    images: [
      "img//IoT-Project/1.jpg",
      "img//IoT-Project/2.jpeg",
      "img//IoT-Project/3.jpeg",
      "img//IoT-Project/4.jpeg",
      "img//IoT-Project/5.jpeg"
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
  }
};

let currentGalleryKey = '';
let currentIndex = 0;

function openGallery(galleryKey) {
  currentGalleryKey = galleryKey;
  currentIndex = 0;
  const gallery = galleryData[galleryKey];
  if (!gallery) return;

  document.getElementById('modalTitle').textContent     = gallery.title;
  document.getElementById('githubLink').href            = gallery.github;
  document.getElementById('galleryImage').src           = gallery.images[0];
  document.getElementById('imageCounter').textContent   = `1 / ${gallery.images.length}`;

  const thumbnailsContainer = document.getElementById('modalThumbnails');
  thumbnailsContainer.innerHTML = '';
  gallery.images.forEach((imgSrc, index) => {
    const thumbnail = document.createElement('img');
    thumbnail.src           = imgSrc;
    thumbnail.className     = 'thumbnail';
    thumbnail.dataset.index = index;
    if (index === 0) thumbnail.classList.add('active');
    thumbnail.addEventListener('click', () => goToImage(index));
    thumbnailsContainer.appendChild(thumbnail);
  });

  document.getElementById('galleryModal').style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function closeGallery() {
  document.getElementById('galleryModal').style.display = 'none';
  document.body.style.overflow = 'auto';
}

function goToImage(index) {
  const gallery = galleryData[currentGalleryKey];
  if (index < 0 || index >= gallery.images.length) return;

  currentIndex = index;
  document.getElementById('galleryImage').src         = gallery.images[index];
  document.getElementById('imageCounter').textContent = `${index + 1} / ${gallery.images.length}`;

  document.querySelectorAll('.thumbnail').forEach((thumb, i) => {
    thumb.classList.toggle('active', i === index);
  });
}

document.getElementById('prevBtn').addEventListener('click', () => goToImage(currentIndex - 1));
document.getElementById('nextBtn').addEventListener('click', () => goToImage(currentIndex + 1));

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (document.getElementById('galleryModal').style.display === 'block') {
    if (e.key === 'ArrowLeft')  goToImage(currentIndex - 1);
    if (e.key === 'ArrowRight') goToImage(currentIndex + 1);
    if (e.key === 'Escape')     closeGallery();
  }
});

// Touch swipe support
let startX = 0;
const modalMain = document.querySelector('.modal-main');
modalMain.addEventListener('touchstart', (e) => { startX = e.changedTouches[0].screenX; });
modalMain.addEventListener('touchend',   (e) => {
  const diff = startX - e.changedTouches[0].screenX;
  if (Math.abs(diff) > 50) {
    diff > 0 ? goToImage(currentIndex + 1) : goToImage(currentIndex - 1);
  }
});

// Modal close triggers
document.getElementById('modalClose').addEventListener('click', closeGallery);
document.getElementById('modalOverlay').addEventListener('click', closeGallery);

// Project preview / overlay click → open gallery
document.querySelectorAll('.btn-preview, .project-overlay').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const galleryKey = e.currentTarget.closest('.project-card').dataset.gallery ||
                       e.currentTarget.dataset.gallery;
    if (galleryKey) openGallery(galleryKey);
  });
});

// Project card cover image click → open gallery
document.querySelectorAll('.project-img').forEach(img => {
  img.addEventListener('click', (e) => {
    const galleryKey = e.currentTarget.closest('.project-card').dataset.gallery;
    if (galleryKey) openGallery(galleryKey);
  });
});

// Auto-rotate phone screen on hover (mobile project card)
document.querySelectorAll('.mobile-preview').forEach(card => {
  let rotateInterval = null;
  const screens = card.querySelectorAll('.screen-img');
  let currentScreen = 0;

  card.addEventListener('mouseenter', () => {
    rotateInterval = setInterval(() => {
      currentScreen = (currentScreen + 1) % screens.length;
      screens.forEach((s, i) => {
        s.style.opacity = i === currentScreen ? '1' : '0.3';
      });
    }, 2000);
  });

  card.addEventListener('mouseleave', () => {
    clearInterval(rotateInterval);
    screens.forEach(s => s.style.opacity = '1');
    currentScreen = 0;
  });
});

// Tech tag ripple click effect
document.querySelectorAll('.tag').forEach(tag => {
  tag.addEventListener('click', function (event) {
    navigator.clipboard.writeText(this.textContent.trim()).catch(() => {});

    const ripple = document.createElement('span');
    ripple.className  = 'tag-ripple';
    ripple.style.left = `${event.offsetX}px`;
    ripple.style.top  = `${event.offsetY}px`;
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);

    this.style.transform = 'scale(0.95)';
    setTimeout(() => { this.style.transform = ''; }, 150);
  });
});

// Read More toggle untuk hero-desc di mobile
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