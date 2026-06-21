// Loader Removal
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.style.opacity = '0';
    setTimeout(() => {
      loader.style.display = 'none';
      // Trigger initial scroll reveal check
      reveal();
    }, 500);
  }, 1000); // Fake premium load delay
});

// Custom Cursor Setup
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
  const posX = e.clientX;
  const posY = e.clientY;

  cursorDot.style.left = `${posX}px`;
  cursorDot.style.top = `${posY}px`;

  // Add slight delay to the outline for smooth trailing effect
  cursorOutline.animate({
    left: `${posX}px`,
    top: `${posY}px`
  }, { duration: 150, fill: "forwards" });
});

// Cursor Hover Effects for interactive elements
const interactives = document.querySelectorAll('a, button, .gallery-item');
interactives.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorOutline.style.width = '60px';
    cursorOutline.style.height = '60px';
    cursorOutline.style.backgroundColor = 'rgba(242, 183, 5, 0.1)'; // Yellow glow
  });
  el.addEventListener('mouseleave', () => {
    cursorOutline.style.width = '40px';
    cursorOutline.style.height = '40px';
    cursorOutline.style.backgroundColor = 'transparent';
  });
});

// Scroll Reveal Animation (Intersection Observer alternative)
function reveal() {
  const reveals = document.querySelectorAll('.reveal');
  const windowHeight = window.innerHeight;
  const elementVisible = 100;

  reveals.forEach(reveal => {
    const elementTop = reveal.getBoundingClientRect().top;
    if (elementTop < windowHeight - elementVisible) {
      reveal.classList.add('active');
    }
  });
}

window.addEventListener('scroll', reveal);

// Gallery Lightbox Logic
const lightbox = document.getElementById('lightbox');
const lightboxImgPlaceholder = document.getElementById('lightbox-img-placeholder');

function openLightbox(photoId) {
  lightbox.style.display = 'flex';
  // Simulating image load with text (Ready for real images)
  lightboxImgPlaceholder.textContent = `High-Res Photo ${photoId} Preview`;
  
  // Disable body scroll
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.style.display = 'none';
  // Enable body scroll
  document.body.style.overflow = 'auto';
}

// Close lightbox on clicking outside the content
lightbox.addEventListener('click', (e) => {
  if(e.target === lightbox) {
    closeLightbox();
  }
});

// Escape key to close lightbox
document.addEventListener('keydown', (e) => {
  if(e.key === 'Escape' && lightbox.style.display === 'flex') {
    closeLightbox();
  }
});