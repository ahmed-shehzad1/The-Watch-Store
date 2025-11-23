const videos = document.querySelectorAll(".hero-video");
const leftBtn = document.querySelector(".hero-nav.left");
const rightBtn = document.querySelector(".hero-nav.right");
const heroTitle = document.querySelector(".hero-content h2");
const heroText = document.querySelector(".hero-content p");

const heroContents = [
  {
    title: "TAG HEUER AQUARACER PROFESSIONAL",
    text: "Forged for the depths, a diver’s watch for all conditions."
  },
  {
    title: "OMEGA SEAMASTER COLLECTION",
    text: "Dive into elegance and performance."
  },
  {
    title: "ROLEX SUBMARINER",
    text: "Iconic design meets supreme durability."
  }
];

let current = 0;

// Show video and update content
function showVideo(index) {
  videos.forEach((v, i) => {
    v.classList.remove("active");
    v.pause(); // pause all videos
    v.currentTime = 0; // reset to start
  });
  videos[index].classList.add("active");
  videos[index].play();

  // Update hero content
  heroTitle.textContent = heroContents[index].title;
  heroText.textContent = heroContents[index].text;

  current = index;
}

// Auto-play next video when one ends
videos.forEach((video, index) => {
  video.addEventListener("ended", () => {
    const next = (index + 1) % videos.length;
    showVideo(next);
  });
});

// Manual navigation
rightBtn.addEventListener("click", () => {
  const next = (current + 1) % videos.length;
  showVideo(next);
});

leftBtn.addEventListener("click", () => {
  const prev = (current - 1 + videos.length) % videos.length;
  showVideo(prev);
});

// Start first video
showVideo(0);

const ladderItems = document.querySelectorAll(".ladder-item");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target); // optional: animate only once
    }
  });
}, { threshold: 0.2 }); // 20% visible to trigger

ladderItems.forEach(item => observer.observe(item));

const loginBtn = document.getElementById('login-btn');
const loginOverlay = document.getElementById('login-overlay');
const closeLogin = document.getElementById('close-login');

loginBtn.addEventListener('click', () => {
  loginOverlay.style.display = 'flex';
});

closeLogin.addEventListener('click', () => {
  loginOverlay.style.display = 'none';
});

window.addEventListener('click', (e) => {
  if(e.target === loginOverlay){
    loginOverlay.style.display = 'none';
  }
});

const track = document.querySelector('.carousel-track');
const items = Array.from(track.children);
const nextBtn = document.querySelector('.carousel-btn.right');
const prevBtn = document.querySelector('.carousel-btn.left');

let index = 0;

// Clone first and last items for seamless infinite loop
const firstClone = items[0].cloneNode(true);
const lastClone = items[items.length - 1].cloneNode(true);

track.appendChild(firstClone);
track.insertBefore(lastClone, items[0]);

const allItems = Array.from(track.children);
let itemWidth = allItems[0].getBoundingClientRect().width + 20; // includes margin

let position = -itemWidth; // Start at first real item
track.style.transform = `translateX(${position}px)`;

// Move carousel function
function moveCarousel(direction = 1) {
  position -= direction * itemWidth;
  track.style.transition = 'transform 0.5s ease-in-out';
  track.style.transform = `translateX(${position}px)`;

  track.addEventListener('transitionend', () => {
    if (position <= -itemWidth * (allItems.length - 1)) {
      position = -itemWidth;
      track.style.transition = 'none';
      track.style.transform = `translateX(${position}px)`;
    }
    if (position >= 0) {
      position = -itemWidth * (allItems.length - 2);
      track.style.transition = 'none';
      track.style.transform = `translateX(${position}px)`;
    }
  }, { once: true });
}

// Auto-slide every 3 seconds
let autoSlide = setInterval(() => moveCarousel(1), 3000);

// Manual buttons
nextBtn.addEventListener('click', () => {
  moveCarousel(1);
  clearInterval(autoSlide);
  autoSlide = setInterval(() => moveCarousel(1), 3000);
});

prevBtn.addEventListener('click', () => {
  moveCarousel(-1);
  clearInterval(autoSlide);
  autoSlide = setInterval(() => moveCarousel(1), 3000);
});
