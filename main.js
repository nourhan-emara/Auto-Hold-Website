// Scroll Animation

const scrollElements = document.querySelectorAll(".scroll-hidden");

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("scroll-show");
            observer.unobserve(entry.target); 
    }
    });
}, { threshold: 0.2 }); 

scrollElements.forEach(el => observer.observe(el));


// Back to Up


const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
