const scenes = Array.from(document.querySelectorAll('.scene'));
const stage = document.querySelector('.stage');
const overlay = document.querySelector('.overlay');
const startButton = document.getElementById('startButton');
const backButton = document.getElementById('backButton');
const skipButton = document.getElementById('skipButton');
const musicButton = document.getElementById('musicButton');
const audio = document.getElementById('track');
const petalsContainer = document.querySelector('.petals-container');
let current = 0;
let sceneInterval = null;
let typewriterInterval = null;
const sceneDuration = 12000;

function createPetals() {
  for (let i = 0; i < 15; i++) {
    const petal = document.createElement('div');
    petal.className = 'petal';
    petal.style.left = Math.random() * 100 + 'vw';
    petal.style.animationDelay = Math.random() * 15 + 's';
    petal.style.animationDuration = (15 + Math.random() * 10) + 's';
    petalsContainer.appendChild(petal);
  }
}

function updateBackground(sceneIndex) {
  const bgVars = [
    '--bg-1', '--bg-2', '--bg-3', '--bg-4',
    '--bg-5', '--bg-6', '--bg-7', '--bg-8'
  ];
  document.body.style.background = `var(${bgVars[sceneIndex]})`;
}

function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.textContent = '';
  element.classList.add('typing');

  return new Promise(resolve => {
    typewriterInterval = setInterval(() => {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
      } else {
        clearInterval(typewriterInterval);
        setTimeout(() => {
          element.classList.remove('typing');
          resolve();
        }, 500);
      }
    }, speed);
  });
}

function showScene(index) {
  scenes.forEach((scene, idx) => {
    scene.classList.toggle('active', idx === index);
  });

  if (typewriterInterval) clearInterval(typewriterInterval);

  const activeScene = scenes[index];
  const textElement = activeScene.querySelector('.text');
  const text = activeScene.dataset.text;

  if (textElement && text) {
    typeWriter(textElement, text).then(() => {
      // Typing complete
    });
  }

  updateBackground(index);
  current = index;
}

function nextScene() {
  showScene((current + 1) % scenes.length);
}

function prevScene() {
  showScene((current - 1 + scenes.length) % scenes.length);
}

function startExperience() {
  overlay.classList.add('hidden');
  overlay.setAttribute('aria-hidden', 'true');
  createPetals();
  showScene(0);

  if (audio) {
    audio.volume = 0.3;
    audio.play().then(() => {
      console.log('Música tocando');
    }).catch((error) => {
      console.warn('Autoplay bloqueado:', error);
    });
  }

  musicButton.textContent = 'pausar';
  sceneInterval = setInterval(nextScene, sceneDuration);
}

function toggleMusic() {
  if (!audio) return;
  if (audio.paused) {
    audio.play().catch(() => {
      console.warn('Falha ao tocar áudio.');
    });
    musicButton.textContent = 'pausar';
  } else {
    audio.pause();
    musicButton.textContent = 'tocar';
  }
}

stage.addEventListener('click', (event) => {
  if (overlay.classList.contains('hidden')) {
    const petal = document.createElement('div');
    petal.className = 'petal';
    petal.style.left = event.clientX + 'px';
    petal.style.top = event.clientY + 'px';
    petal.style.animationDelay = '0s';
    petal.style.animationDuration = '3s';
    petalsContainer.appendChild(petal);
    setTimeout(() => petal.remove(), 3000);
  }
});

startButton.addEventListener('click', startExperience);
backButton.addEventListener('click', () => {
  prevScene();
});
skipButton.addEventListener('click', () => {
  nextScene();
});
musicButton.addEventListener('click', toggleMusic);

window.addEventListener('load', () => {
  showScene(0);
});
