// FADE-UP ANIMATION
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("visible");
    }
  });
});

document.querySelectorAll(".fade-up").forEach(el => observer.observe(el));

document.querySelector(".whatsapp-btn")?.addEventListener("click", () => {
  window.open("https://wa.me/1234567890", "_blank");
});

// MOBILE MENU
function toggleMenu(){
  const nav = document.querySelector(".nav-links");
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
}
const buttons = document.querySelectorAll(".cat-btn");
const blogs = document.querySelectorAll(".blog");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".active").classList.remove("active");
    btn.classList.add("active");

    const category = btn.dataset.category;

    blogs.forEach(blog => {
      if(category === "all" || blog.dataset.category === category){
        blog.style.display = "block";
      } else {
        blog.style.display = "none";
      }
    });
  });
});