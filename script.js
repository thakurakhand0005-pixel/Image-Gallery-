const photos = [
  { title: "Mountain Morning", category: "nature", url: "https://images.unsplash.com/photo- mountain" },
  { title: "Forest Path", category: "nature", url: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900" },
  { title: "City Lights", category: "city", url: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900" },
  { title: "New York Streets", category: "city", url: "https://images.unsplash.com/photo-149街" },
  { title: "Ocean Escape", category: "travel", url: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=900" },
  { title: "Desert Journey", category: "travel", url: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=900" },
  { title: "Green Hills", category: "nature", url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900" },
  { title: "Coastal Town", category: "travel", url: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=900" }
];
// Use reliable public Unsplash image URLs.
photos[0].url = "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900";
photos[3].url = "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=900";
const gallery = document.querySelector("#gallery");
const lightbox = document.querySelector("#lightbox");
const largeImage = document.querySelector("#largeImage");
const caption = document.querySelector("#caption");
let visiblePhotos = photos;
let activeIndex = 0;
function renderGallery(filter = "all") {
  visiblePhotos = photos.filter(photo => filter === "all" || photo.category === filter);
  gallery.innerHTML = visiblePhotos.map((photo, index) => `
    <article class="photo" data-index="${index}">
      <img src="${photo.url}" alt="${photo.title}" loading="lazy">
      <span>${photo.title}</span>
    </article>`).join("");
}
function showPhoto(index) {
  activeIndex = (index + visiblePhotos.length) % visiblePhotos.length;
  const photo = visiblePhotos[activeIndex];
  largeImage.src = photo.url;
  largeImage.alt = photo.title;
  caption.textContent = `${photo.title} • ${photo.category}`;
  lightbox.hidden = false;
}
document.querySelector(".filters").addEventListener("click", event => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;
  document.querySelectorAll(".filters button").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  renderGallery(button.dataset.filter);
});
gallery.addEventListener("click", event => {
  const card = event.target.closest(".photo");
  if (card) showPhoto(Number(card.dataset.index));
});
document.querySelector("#close").addEventListener("click", () => lightbox.hidden = true);
document.querySelector("#prev").addEventListener("click", () => showPhoto(activeIndex - 1));
document.querySelector("#next").addEventListener("click", () => showPhoto(activeIndex + 1));
lightbox.addEventListener("click", event => { if (event.target === lightbox) lightbox.hidden = true; });
document.addEventListener("keydown", event => {
  if (lightbox.hidden) return;
  if (event.key === "Escape") lightbox.hidden = true;
  if (event.key === "ArrowLeft") showPhoto(activeIndex - 1);
  if (event.key === "ArrowRight") showPhoto(activeIndex + 1);
});
renderGallery();
