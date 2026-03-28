
const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });
}


const popup = document.getElementById("popup-whats");

if (popup && !localStorage.getItem("popupShown")) {
  setTimeout(() => {
    popup.style.display = "flex";
    popup.style.opacity = "0";

    setTimeout(() => {
      popup.style.transition = "opacity 0.4s ease";
      popup.style.opacity = "1";
    }, 50);

    localStorage.setItem("popupShown", "true");
  }, 3000);
}


const closeBtn = document.querySelector(".close");

if (closeBtn) {
  closeBtn.addEventListener("click", () => {
    popup.style.display = "none";
  });
}



