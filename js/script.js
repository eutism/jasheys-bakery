const heroBg = document.querySelector('.hero-bg');
const hero = document.querySelector('.hero');

let isDragging = false;
let startX = 0, startY = 0;
let bgPosX = 50, bgPosY = 50;
let velocityX = 0, velocityY = 0;
const friction = 0.92;

heroBg.style.backgroundPosition = `${bgPosX}% ${bgPosY}%`;

// --- Mouse Drag ---
hero.addEventListener('mousedown', e => {
  isDragging = true;
  startX = e.clientX;
  startY = e.clientY;
  hero.style.cursor = 'grabbing';
});

window.addEventListener('mouseup', () => {
  isDragging = false;
  hero.style.cursor = 'grab';
});

window.addEventListener('mousemove', e => {
  if (!isDragging) return;
  const deltaX = e.clientX - startX;
  const deltaY = e.clientY - startY;

  velocityX = deltaX * 0.1;
  velocityY = deltaY * 0.1;

  bgPosX = Math.min(100, Math.max(0, bgPosX + velocityX));
  bgPosY = Math.min(100, Math.max(0, bgPosY + velocityY));

  heroBg.style.backgroundPosition = `${bgPosX}% ${bgPosY}%`;

  startX = e.clientX;
  startY = e.clientY;
});

// --- Touch Drag ---
hero.addEventListener('touchstart', e => {
  if(e.touches.length === 1){
    isDragging = true;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }
});

hero.addEventListener('touchend', () => isDragging = false);

hero.addEventListener('touchmove', e => {
  if(!isDragging || e.touches.length !== 1) return;
  const deltaX = e.touches[0].clientX - startX;
  const deltaY = e.touches[0].clientY - startY;

  velocityX = deltaX * 0.1;
  velocityY = deltaY * 0.1;

  bgPosX = Math.min(100, Math.max(0, bgPosX + velocityX));
  bgPosY = Math.min(100, Math.max(0, bgPosY + velocityY));

  heroBg.style.backgroundPosition = `${bgPosX}% ${bgPosY}%`;

  startX = e.touches[0].clientX;
  startY = e.touches[0].clientY;
  e.preventDefault();
});

// --- Inertia Animation ---
function animate() {
  if(!isDragging){
    velocityX *= friction;
    velocityY *= friction;

    if(Math.abs(velocityX) < 0.01) velocityX = 0;
    if(Math.abs(velocityY) < 0.01) velocityY = 0;

    bgPosX = Math.min(100, Math.max(0, bgPosX + velocityX));
    bgPosY = Math.min(100, Math.max(0, bgPosY + velocityY));
    heroBg.style.backgroundPosition = `${bgPosX}% ${bgPosY}%`;
  }
  requestAnimationFrame(animate);
}
animate();

// --- Smooth Scroll & Active Link ---
const navLinks = document.querySelectorAll('nav a, .hero-content a');

// Smooth scroll already included
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// --- Active Link Highlight on Scroll ---
const sections = document.querySelectorAll('section, #hero');

window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY + window.innerHeight / 3;

  sections.forEach(section => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;

    const id = section.getAttribute('id');

    navLinks.forEach(link => {
      if (link.getAttribute('href') === `#${id}`) {
        if (scrollPos >= top && scrollPos < bottom) {
          link.classList.add('active-link');
        } else {
          link.classList.remove('active-link');
        }
      }
    });
  });

  // --- Parallax on scroll ---
  const scrollY = window.scrollY;
  const parallaxY = 50 + scrollY * 0.05;
  heroBg.style.backgroundPosition = `${bgPosX}% ${parallaxY}%`;
});

