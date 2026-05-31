const smoothLinks = document.querySelectorAll('[data-scroll]');
const revealElements = document.querySelectorAll('.reveal');
const sections = document.querySelectorAll('section[id]');
const activityButtons = document.querySelectorAll('.activity-filter [data-category]');
const activityCards = document.querySelectorAll('.activity-card');

function handleScroll() {
  const scrollPosition = window.scrollY + 140;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const navLink = document.querySelector(`.nav-link[href="#${id}"]`);
    if (!navLink) return;
    if (scrollPosition >= top && scrollPosition < top + height) {
      document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
      navLink.classList.add('active');
    }
  });
}

function filterActivities(category) {
  activityButtons.forEach(button => button.classList.toggle('active', button.dataset.category === category));
  activityCards.forEach(card => {
    const cardCategory = card.dataset.category;
    if (category === 'all' || cardCategory === category) {
      card.parentElement.style.display = 'block';
    } else {
      card.parentElement.style.display = 'none';
    }
  });
}

activityButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterActivities(button.dataset.category);
  });
});

function revealOnScroll() {
  revealElements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (elementTop < windowHeight - 120) {
      element.classList.add('visible');
    }
  });
}

smoothLinks.forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      const offset = target.offsetTop - 90;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  });
});

window.addEventListener('scroll', () => {
  handleScroll();
  revealOnScroll();
});

window.addEventListener('load', () => {
  revealOnScroll();
  handleScroll();
});
