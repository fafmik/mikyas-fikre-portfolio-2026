
// Mobile Navigation Menu
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.querySelector("nav ul");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("show");
    menuToggle.textContent = navMenu.classList.contains("show") ? "✕" : "☰";
  });
}

// Gallery Images
const galleryImages = document.getElementById("galleryImages");

const imageFiles = [
  "miki.jpg",
  "mikyas-graduation.jpg",
  "mikyas-outdoor.jpg",
  "mikyas-suit.jpg"
];

if (galleryImages) {
  imageFiles.forEach((file) => {
    const img = document.createElement("img");
    img.src = "images/" + file;
    img.alt = "Mikyas Graduation Gallery Photo";
    img.loading = "lazy";

    galleryImages.appendChild(img);
  });
}
