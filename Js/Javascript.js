document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav-links");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("active");
    });
  }

  document.querySelectorAll(".title").forEach((el) => {
    el.classList.add("active");
  });

  const progressBars = document.querySelectorAll(".progressbar");
  progressBars.forEach((bar) => {
    const value = bar.getAttribute("aria-valuenow");
    if (value) {
      bar.style.width = value + "%";
    }
  });

  const downloadBtn = document.getElementById("downloadBtn");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", function (e) {
      e.preventDefault();

      const fileUrl = "./Assets/Saraswati_Keshatwar_3yrs.pdf";
      const a = document.createElement("a");
      a.href = fileUrl;
      a.download = "Saraswati_Keshatwar_Resume.pdf";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    });
  }

  const reveals = document.querySelectorAll(".AnimationSection");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    });

    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("active"));
  }
});