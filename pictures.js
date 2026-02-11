const slides = document.querySelectorAll(".slide");
const heartsContainer = document.querySelector(".hearts-container");
let currentIndex = 0;

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.style.left = Math.random() * 90 + "%";
  heart.style.fontSize = 16 + Math.random() * 24 + "px";
  heart.textContent = "❤️";
  heartsContainer.appendChild(heart);
  setTimeout(() => heartsContainer.removeChild(heart), 2000);
}

function showNextSlide() {
  slides.forEach(slide => {
    slide.classList.remove("active");
    const video = slide.querySelector("video");
    if (video) video.pause();
  });

  const currentSlide = slides[currentIndex];
  currentSlide.classList.add("active");

  const video = currentSlide.querySelector("video");
  if (video) {
    video.currentTime = 0;
    video.play();
  }

  for (let i = 0; i < 10; i++) createHeart();

  const isVideo = currentSlide.querySelector("video") !== null;
  const duration = isVideo ? 10000 : 5000;

  currentIndex = (currentIndex + 1) % slides.length;
  setTimeout(showNextSlide, duration);
}

showNextSlide();

const song = document.getElementById("love-song");
song.volume = 0.3;
