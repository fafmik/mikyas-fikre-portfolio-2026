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

async function loadGalleryImages() {
  if (!galleryImages) return;

  try {
    const response = await fetch("/api/images");

    if (!response.ok) {
      throw new Error("Could not load gallery images");
    }

    const images = await response.json();

    galleryImages.innerHTML = "";

    if (images.length === 0) {
      galleryImages.textContent = "No photos available yet.";
      return;
    }

    images.forEach((src) => {
      const img = document.createElement("img");

      img.src = src;
      img.alt = "Mikyas Graduation Gallery Photo";
      img.loading = "lazy";

      galleryImages.appendChild(img);
    });
  } catch (error) {
    console.error("Gallery loading error:", error);
    galleryImages.textContent = "Unable to load gallery photos.";
  }
}

loadGalleryImages();
