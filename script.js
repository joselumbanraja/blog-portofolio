// Loading Screen
window.addEventListener('load', () => {
  const loader = document.querySelector('.loader');
  setTimeout(() => {
    loader.classList.add('hidden');
  }, 2000);
});

// Navbar Mobile Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  document.body.classList.toggle('no-scroll');
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    document.body.classList.remove('no-scroll');
  });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(10, 15, 30, 0.95)';
  } else {
    navbar.style.background = 'rgba(10, 15, 30, 0.9)';
  }
});

// Smooth scroll active link
const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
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

// Scroll animations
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

// Observe all sections
sections.forEach(section => observer.observe(section));

// Profile 3D effect
const profileImg = document.querySelector('.profile-3d img');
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

// Gallery Modal (tetap sama seperti sebelumnya)
document.addEventListener('DOMContentLoaded', () => {
  // Career tabs functionality
  const tabButtons = document.querySelectorAll('.tab-btn');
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

  // Gallery modal code (sama seperti sebelumnya)
  const modal = document.getElementById('galleryModal');
  // ... rest of gallery code remains the same
});

// Prevent body scroll when mobile menu open
document.body.classList.toggle('no-scroll', navLinks.classList.contains('active'));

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
  dockerised: {
    images: [
      "img/Dockerized/View.png",
      "img/Dockerized/Monitoring-Docker.png",
      "img/Dockerized/Dockerfile.png",
      "img/Dockerized/Docker-compose.png"
    ],
    title: "Inventory Management System",
    github: "https://github.com/joselumbanraja/Dockerised-Static-WebApplication"
  }
};

let currentGalleryKey = '';
let currentIndex = 0;

function openGallery(galleryKey) {
  currentGalleryKey = galleryKey;
  currentIndex = 0;
  const gallery = galleryData[galleryKey];
  
  // Update modal content
  document.getElementById('modalTitle').textContent = gallery.title;
  document.getElementById('githubLink').href = gallery.github;
  document.getElementById('galleryImage').src = gallery.images[0];
  document.getElementById('imageCounter').textContent = `1 / ${gallery.images.length}`;
  
  // Generate thumbnails
  const thumbnailsContainer = document.getElementById('modalThumbnails');
  thumbnailsContainer.innerHTML = '';
  gallery.images.forEach((imgSrc, index) => {
      const thumbnail = document.createElement('img');
    thumbnail.src = imgSrc;
    thumbnail.className = 'thumbnail';
    thumbnail.dataset.index = index;
    if (index === 0) thumbnail.classList.add('active');
    thumbnail.addEventListener('click', () => goToImage(index));
    thumbnailsContainer.appendChild(thumbnail);
  });
  
  document.getElementById('galleryModal').style.display = 'block';
  document.body.classList.add('no-scroll');
  document.body.style.overflow = 'hidden';
}

function closeGallery() {
  document.getElementById('galleryModal').style.display = 'none';
  document.body.classList.remove('no-scroll');
  document.body.style.overflow = 'auto';
}

function goToImage(index) {
  const gallery = galleryData[currentGalleryKey];
  if (index < 0 || index >= gallery.images.length) return;
  
  currentIndex = index;
  document.getElementById('galleryImage').src = gallery.images[index];
  document.getElementById('imageCounter').textContent = `${index + 1} / ${gallery.images.length}`;
  
  // Update thumbnails
  document.querySelectorAll('.thumbnail').forEach((thumb, i) => {
    thumb.classList.toggle('active', i === index);
  });
}

// Navigation
document.getElementById('prevBtn').addEventListener('click', () => {
  goToImage(currentIndex - 1);
});

document.getElementById('nextBtn').addEventListener('click', () => {
  goToImage(currentIndex + 1);
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (document.getElementById('galleryModal').style.display === 'block') {
    switch(e.key) {
      case 'ArrowLeft':
        goToImage(currentIndex - 1);
        break;
      case 'ArrowRight':
        goToImage(currentIndex + 1);
        break;
      case 'Escape':
        closeGallery();
        break;
    }
  }
});

// Touch/swipe support
let startX = 0;
let endX = 0;

const modalMain = document.querySelector('.modal-main');
modalMain.addEventListener('touchstart', (e) => {
  startX = e.changedTouches[0].screenX;
});

modalMain.addEventListener('touchend', (e) => {
  endX = e.changedTouches[0].screenX;
  handleSwipe();
});

function handleSwipe() {
  const diff = startX - endX;
  const threshold = 50;
  
  if (Math.abs(diff) > threshold) {
    if (diff > 0) {
      goToImage(currentIndex + 1); // Swipe left -> next
    } else {
      goToImage(currentIndex - 1); // Swipe right -> prev
    }
  }
}

// Event Listeners
document.getElementById('modalClose').addEventListener('click', closeGallery);
document.getElementById('modalOverlay').addEventListener('click', closeGallery);

// Project preview buttons
document.querySelectorAll('.btn-preview, .project-overlay').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const galleryKey = e.currentTarget.closest('.project-card').dataset.gallery || 
                      e.currentTarget.dataset.gallery;
    openGallery(galleryKey);
  });
});

// Project image hover (also opens gallery)
document.querySelectorAll('.project-img').forEach(img => {
  img.addEventListener('click', (e) => {
    const galleryKey = e.currentTarget.closest('.project-card').dataset.gallery;
    openGallery(galleryKey);
  });
});

// Update renderImage function untuk project cards
function renderProjectScreen(projectId, imageSrc) {
  const screen = document.getElementById(projectId);
  if (screen) {
    screen.querySelector('.screen-img').src = imageSrc;
  }
}

// Auto-rotate screens on hover (optional)
document.querySelectorAll('.mobile-preview').forEach(card => {
  const screens = card.querySelectorAll('.screen-img');
  let currentScreen = 0;
  
  card.addEventListener('mouseenter', () => {
    const rotateInterval = setInterval(() => {
      currentScreen = (currentScreen + 1) % screens.length;
      screens.forEach((screen, index) => {
        screen.style.opacity = index === currentScreen ? '1' : '0.3';
      });
    }, 2000);
    
    card.dataset.rotateInterval = rotateInterval;
  });
  
  card.addEventListener('mouseleave', () => {
    clearInterval(card.dataset.rotateInterval);
    screens.forEach(screen => screen.style.opacity = '1');
  });
});

// Interactive Tech Tags
document.querySelectorAll('.tag').forEach(tag => {
  tag.addEventListener('click', function() {
    // Copy tech name to clipboard
    navigator.clipboard.writeText(this.textContent).then(() => {
      // Show tooltip effect
      const ripple = document.createElement('span');
      ripple.className = 'tag-ripple';
      ripple.style.left = `${event.offsetX}px`;
      ripple.style.top = `${event.offsetY}px`;
      this.appendChild(ripple);
      
      setTimeout(() => ripple.remove(), 600);
      
      // Brief scale animation
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = '';
      }, 150);
    });
  });
  
  // Mouse tracking shine effect
  tag.addEventListener('mousemove', (e) => {
    const rect = tag.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    tag.style.backgroundPosition = `${x}px ${y}px`;
  });
});