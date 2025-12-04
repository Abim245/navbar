const navEl = document.querySelector(".nav");
const navList = document.querySelector(".nav ul"); // select the ul inside nav

function update() {
  if (window.innerWidth <= 600) {
    // Add hamburger if it doesn't exist
    if (!navEl.querySelector(".hamburger")) {
      const hamburger = document.createElement("div");
      hamburger.classList.add("hamburger");
      hamburger.innerHTML = "&#9776;"; // ☰ icon
      navEl.prepend(hamburger);

      // Click event to toggle menu
      hamburger.addEventListener("click", () => {
        navList.classList.toggle("show");
      });
    }
  } else {
    // Remove hamburger if exists
    const hamburger = navEl.querySelector(".hamburger");
    if (hamburger) {
      hamburger.remove();
      navList.classList.remove("show");
    }
  }
}

// Run on page load
update();

// Run on window resize
window.addEventListener("resize", update);
