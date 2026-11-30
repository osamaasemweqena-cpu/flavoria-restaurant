const menuItems = [
  {
    name: 'Creamy Alfredo Pasta',
    price: '$18',
    description: 'Creamy parmesan sauce with fresh herbs.',
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=85',
    alt: 'Creamy pasta'
  },
  {
    name: 'Margherita Pizza',
    price: '$16',
    description: 'Tomato, mozzarella, basil, and olive oil.',
    image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=800&q=85',
    alt: 'Margherita pizza'
  },
  {
    name: 'Grilled Salmon',
    price: '$26',
    description: 'Grilled salmon served with seasonal sides.',
    image: 'https://images.unsplash.com/photo-1464054313797-e27fb58e90a9?auto=format&fit=crop&w=800&q=85',
    alt: 'Grilled salmon'
  },
  {
    name: 'Chocolate Lava Cake',
    price: '$12',
    description: 'Warm chocolate cake with a soft center.',
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62edad51?auto=format&fit=crop&w=800&q=85',
    alt: 'Chocolate lava cake'
  },
  {
    name: 'Classic Beef Burger',
    price: '$19',
    description: 'Juicy beef patty with crisp lettuce and sauce.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=85',
    alt: 'Beef burger'
  },
  {
    name: 'Fresh Garden Salad',
    price: '$11',
    description: 'A fresh mix of greens and seasonal vegetables.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=85',
    alt: 'Fresh garden salad'
  }
];

const menuGrid = document.getElementById('menu-grid');
const toast = document.getElementById('toast');

let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

menuItems.forEach((item) => {

  const card = document.createElement('article');

  card.className = 'food-card';

  card.innerHTML = `
    <img src="${item.image}" alt="${item.alt}" loading="lazy">

    <div class="food-info">
      <h3>${item.name}</h3>

      <strong>${item.price}</strong>

      <p>${item.description}</p>

      <button type="button"
        aria-label="Add ${item.name}"
        title="Ask about ${item.name}">
        +
      </button>
    </div>
  `;

  card.querySelector('button').addEventListener('click', () => {
    showToast(`${item.name} added to your enquiry!`);
  });

  menuGrid.appendChild(card);

});

const slides = [

  {
    eyebrow: 'GOOD FOOD. GOOD MOOD.',
    title: 'Welcome to<br><span>Flavoria</span>',
    copy: 'A unique dining experience where great food meets a warm atmosphere.'
  },

  {
    eyebrow: 'FRESH FROM OUR KITCHEN',
    title: 'Made with<br><span>Passion</span>',
    copy: 'Discover delicious dishes prepared with care and the finest ingredients.'
  },

  {
    eyebrow: 'YOUR TABLE IS READY',
    title: 'Moments to<br><span>Remember</span>',
    copy: 'Bring your favorite people together and make every meal special.'
  }

];

let currentSlide = 0;
let sliderTimer;

const dotsContainer = document.getElementById('slide-dots');

const heroEyebrow = document.getElementById('hero-eyebrow');
const heroTitle = document.getElementById('hero-title');
const heroCopy = document.getElementById('hero-copy');
const slideCount = document.getElementById('slide-count');

// Create slider dots

slides.forEach((_, index) => {

  const dot = document.createElement('button');

  dot.className = `slide-dot${index === 0 ? ' active' : ''}`;

  dot.type = 'button';

  dot.setAttribute('aria-label', `Go to slide ${index + 1}`);

  dot.addEventListener('click', () => {
    showSlide(index);
    restartSlider();
  });

  dotsContainer.appendChild(dot);

});

function showSlide(index) {

  currentSlide = (index + slides.length) % slides.length;

  const slide = slides[currentSlide];

  heroEyebrow.textContent = slide.eyebrow;

  heroTitle.innerHTML = slide.title;

  heroCopy.textContent = slide.copy;

  slideCount.textContent =
    `0${currentSlide + 1} / 0${slides.length}`;

  [...dotsContainer.children].forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });

}

function restartSlider() {

  clearInterval(sliderTimer);

  sliderTimer = setInterval(() => {
    showSlide(currentSlide + 1);
  }, 5000);

}

document.getElementById('prev-slide').addEventListener('click', () => {

  showSlide(currentSlide - 1);

  restartSlider();

});

document.getElementById('next-slide').addEventListener('click', () => {

  showSlide(currentSlide + 1);

  restartSlider();

});

restartSlider();

const contactForm = document.getElementById('contact-form');

const feedback = document.getElementById('form-feedback');

const nameInput = document.getElementById('name');

const emailInput = document.getElementById('email');

const messageInput = document.getElementById('message');

function setFieldState(field, valid) {

  field.classList.toggle('invalid', !valid);

}

contactForm.addEventListener('submit', (event) => {

  event.preventDefault();

  const nameValid = nameInput.value.trim().length >= 2;

  const emailValid =
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailInput.value.trim());

  const messageValid = messageInput.value.trim().length >= 10;

  setFieldState(nameInput, nameValid);

  setFieldState(emailInput, emailValid);

  setFieldState(messageInput, messageValid);

  if (!nameValid || !emailValid || !messageValid) {

    feedback.textContent =
      'Please enter a valid name and email, and a message of at least 10 characters.';

    feedback.className = 'form-feedback error';

    return;

  }

  feedback.textContent =
    'Thank you! Your message has passed validation. (Demo form: no message was sent.)';

  feedback.className = 'form-feedback success';

  contactForm.reset();

  [nameInput, emailInput, messageInput].forEach((field) => {
    field.classList.remove('invalid');
  });

});

[nameInput, emailInput, messageInput].forEach((field) => {

  field.addEventListener('input', () => {
    field.classList.remove('invalid');
  });

});

const menuToggle = document.querySelector('.menu-toggle');

const mainNav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {

  const isOpen = mainNav.classList.toggle('open');

  menuToggle.setAttribute('aria-expanded', String(isOpen));

  menuToggle.textContent = isOpen ? '×' : '☰';

});

mainNav.querySelectorAll('a').forEach((link) => {

  link.addEventListener('click', () => {

    mainNav.classList.remove('open');

    menuToggle.setAttribute('aria-expanded', 'false');

    menuToggle.textContent = '☰';

  });

});

const lightbox = document.getElementById('lightbox');

const lightboxImage = document.getElementById('lightbox-image');

function closeLightbox() {

  lightbox.classList.remove('open');

  lightbox.setAttribute('aria-hidden', 'true');

  lightboxImage.src = '';

  document.body.style.overflow = '';

}

document.querySelectorAll('.gallery-card').forEach((card) => {

  card.addEventListener('click', () => {

    lightboxImage.src = card.dataset.full;

    lightboxImage.alt = card.querySelector('img').alt;

    lightbox.classList.add('open');

    lightbox.setAttribute('aria-hidden', 'false');

    document.body.style.overflow = 'hidden';

  });

});

document.getElementById('lightbox-close')
  .addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (event) => {

  if (event.target === lightbox) {
    closeLightbox();
  }

});

document.addEventListener('keydown', (event) => {

  if (event.key === 'Escape') {
    closeLightbox();
  }

});

const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {

  backToTop.classList.toggle(
    'visible',
    window.scrollY > 400
  );

});

backToTop.addEventListener('click', () => {

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });

});
