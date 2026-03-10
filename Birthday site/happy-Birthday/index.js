document.addEventListener('DOMContentLoaded', () => {
  const typingElement = document.getElementById('typing');
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');
  const playMusicBtn = document.getElementById('playMusic');
  const song = document.getElementById('song');
  const slides = document.querySelectorAll('.slide');
  const confettiContainer = document.querySelector('.confetti');

  let currentSlide = 0;
  const text = "Happy Birthday Grandpa🎊🎉";
  let index = 0;

  // Typing effect
  function typeWriter() {
    if (index < text.length) {
      typingElement.textContent += text.charAt(index);
      index++;
      setTimeout(typeWriter, 150);
    } else {
      nextBtn.style.display = 'inline-block';
    }
  }

  // Start typing on load
  typeWriter();

  // Slide navigation
  function showSlide(slideIndex) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === slideIndex);
    });
    currentSlide = slideIndex;
  }

  nextBtn.addEventListener('click', () => {
    if (currentSlide < slides.length - 1) {
      showSlide(currentSlide + 1);
      createConfetti();
    }
  });

  prevBtn.addEventListener('click', () => {
    if (currentSlide > 0) {
      showSlide(currentSlide - 1);
    }
  });

  // Play music
  playMusicBtn.addEventListener('click', () => {
    if (song.paused) {
      song.play();
      playMusicBtn.textContent = 'Pause Music';
    } else {
      song.pause();
      playMusicBtn.textContent = 'Play Music';
    }
  });

  // Confetti effect
  function createConfetti() {
    const emojis = ['🎉', '🎊', '🎂', '❤️', '🎈', '🌟', '✨', '🎁'];
    for (let i = 0; i < 50; i++) {
      const confetti = document.createElement('div');
      confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      confetti.style.position = 'absolute';
      confetti.style.fontSize = '2rem';
      confetti.style.left = Math.random() * 100 + 'vw';
      confetti.style.top = '-50px';
      confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear`;
      confetti.style.pointerEvents = 'none';
      confettiContainer.appendChild(confetti);

      setTimeout(() => {
        confetti.remove();
      }, 5000);
    }
  }

  // Add confetti animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fall {
      to {
        transform: translateY(100vh) rotate(360deg);
      }
    }
  `;
  document.head.appendChild(style);

  // Touch/swipe support for mobile
  let startX = 0;
  document.addEventListener('touchstart', (e) => {
    startX = e.changedTouches[0].clientX;
  });
  document.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) {
      if (dx < 0 && currentSlide < slides.length - 1) {
        showSlide(currentSlide + 1);
        createConfetti();
      } else if (dx > 0 && currentSlide > 0) {
        showSlide(currentSlide - 1);
      }
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' && currentSlide < slides.length - 1) {
      showSlide(currentSlide + 1);
      createConfetti();
    } else if (e.key === 'ArrowLeft' && currentSlide > 0) {
      showSlide(currentSlide - 1);
    }
  });
});