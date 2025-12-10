const sliderImages = document.querySelectorAll(".slider img");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
const dotsContainer = document.querySelector(".dots");

let index = 0;

// Create dots
sliderImages.forEach((_, i) => {
  const dot = document.createElement("span");
  dot.addEventListener("click", () => showImage(i));
  dotsContainer.appendChild(dot);
});

// Update dots
function updateDots() {
  const dots = document.querySelectorAll(".dots span");
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}

// Show image
function showImage(i) {
  sliderImages.forEach(img => img.classList.remove("active"));
  sliderImages[i].classList.add("active");
  index = i;
  updateDots();
}

// Next Image
function nextImage() {
  index = (index + 1) % sliderImages.length;
  showImage(index);
}

// Prev Image
function prevImage() {
  index = (index - 1 + sliderImages.length) % sliderImages.length;
  showImage(index);
}

next.addEventListener("click", nextImage);
prev.addEventListener("click", prevImage);

// Auto Slide
setInterval(nextImage, 3000);

// Initial
showImage(index);
