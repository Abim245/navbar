const navEl = document.querySelector(".nav");
const navList = document.querySelector(".nav ul");
const sideEl = document.querySelector(".sidebar")
const sidelist = document.querySelector(".side")

function nav() {
  if (window.innerWidth <= 600) {
   
    if (!navEl.querySelector(".hamburger")) {
      const hamburger = document.createElement("div");
      hamburger.classList.add("hamburger");
      hamburger.innerHTML = "&#9776;"; 
      navEl.prepend(hamburger);

     
      hamburger.addEventListener("click", () => {
        navList.classList.toggle("show");
      });
    }
  } else {
    
    const hamburger = navEl.querySelector(".hamburger");
    if (hamburger) {
      hamburger.remove();
      navList.classList.remove("show");
    }
  }
}


nav();


window.addEventListener("resize", nav);

function sidebar(){
   if (window.innerWidth <= 600) {
   
    if (!sideEl.querySelector(".toggle")) {
      const toggle = document.createElement("div");
      toggle.classList.add("toggle");
      toggle.innerHTML = "<div> </div>"; 
      sideEl.prepend(toggle);

     
      toggle.addEventListener("click", () => {
        sidelist.classList.toggle("show");
      });
    }
  } else {
    
    const toggle = sideEl.querySelector(".toggle");
    if (toggle) {
      toggle.remove();
      sidelist.classList.remove("show");
    }
  }
}
window.addEventListener("resize",sidebar)