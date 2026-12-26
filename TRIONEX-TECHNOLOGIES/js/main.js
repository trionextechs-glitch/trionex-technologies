(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "×" : "☰";
    });

    nav.querySelectorAll("a").forEach(link =>
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
      })
    );
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const email = window.TRIONEX_CONFIG?.contactEmail;
  const number = window.TRIONEX_CONFIG?.whatsappNumber;

  const contactLink = document.getElementById("contact-link");
  if (contactLink && email) {
    contactLink.href =
      `mailto:${email}?subject=${encodeURIComponent("Project enquiry — TRIONEX Technologies")}`;
  }

  const whatsappLink = document.getElementById("whatsapp-link");
  if (whatsappLink && number) {
    whatsappLink.href =
      `https://wa.me/${number}?text=${encodeURIComponent("Hello TRIONEX Technologies, I would like to make an enquiry.")}`;
  }
})();