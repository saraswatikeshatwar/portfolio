const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("nav-links");

    toggle.addEventListener("click", () => {
      nav.classList.toggle("active");
    });

    // Title
       window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
      document.querySelector('.title').classList.add('active');
    }, 1000); // slight delay to trigger transition
  });

//  Progress-bar
	
		 window.addEventListener("DOMContentLoaded", function () {
    const progressBars = document.querySelectorAll(".progressbar");
    progressBars.forEach(bar => {
      const value = bar.getAttribute("aria-valuenow");
      bar.style.width = value + "%";
    });
  });


  // download file

   document.getElementById("downloadBtn").addEventListener("click", function (e) {
    e.preventDefault(); // Prevent default anchor behavior

    const fileUrl = "./Assets/Saraswati_Keshatwar_2yrs.pdf";

    const a = document.createElement("a");
    a.href = fileUrl;
    a.download = "Saraswati_Keshatwar_Resume.pdf"; // You can rename it here
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  });


  // Animation

    const reveals = document.querySelectorAll('.AnimationSection');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  });

  reveals.forEach(el => observer.observe(el));
const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("nav-links");

    toggle.addEventListener("click", () => {
      nav.classList.toggle("active");
    });

    // Title
       window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
      document.querySelector('.title').classList.add('active');
    }, 1000); // slight delay to trigger transition
  });

//  Progress-bar
	
		 window.addEventListener("DOMContentLoaded", function () {
    const progressBars = document.querySelectorAll(".progressbar");
    progressBars.forEach(bar => {
      const value = bar.getAttribute("aria-valuenow");
      bar.style.width = value + "%";
    });
  });


  // download file

   document.getElementById("downloadBtn").addEventListener("click", function (e) {
    e.preventDefault(); // Prevent default anchor behavior

    const fileUrl = "./Assets/Saraswati_Keshatwar_2yrs.pdf";

    const a = document.createElement("a");
    a.href = fileUrl;
    a.download = "Saraswati_Keshatwar_Resume.pdf"; // You can rename it here
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  });


  // Animation

    const reveals = document.querySelectorAll('.AnimationSection');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  });

  reveals.forEach(el => observer.observe(el));