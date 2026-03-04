const slider = document.getElementById('autoSlider');
const dots = document.querySelectorAll('.dot');
const slides = document.querySelectorAll('.slide-item');
let index = 0;
const firstClone = slides[0].cloneNode(true);
slider.appendChild(firstClone);

function autoPlay() {
  const slideWidth = slides[0].clientWidth + 20; 
  index++;
  slider.scrollTo({
    left: index * slideWidth,
    behavior: 'smooth'
  });

  if (index >= slides.length) {
    setTimeout(() => {
      slider.scrollTo({ left: 0, behavior: 'instant' });
      index = 0;
    }, 500); 
  }

  updateDots(index % slides.length);
}

function updateDots(idx) {
  dots.forEach(dot => dot.classList.remove('active'));
  dots[idx].classList.add('active');
}

let slideInterval = setInterval(autoPlay, 3000);

slider.addEventListener('mouseenter', () => clearInterval(slideInterval));
slider.addEventListener('mouseleave', () => slideInterval = setInterval(autoPlay, 3000));