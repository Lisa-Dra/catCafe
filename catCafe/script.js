 
  document.addEventListener("DOMContentLoaded", () => {
  const switcher = document.getElementById("modeSwitch");
    const savedMode = localStorage.getItem("theme");
    if (savedMode) {
      applyTheme(savedMode);
      switcher.checked = savedMode === "dark";
    } else {
      applyTheme("light"); 
    }
  
    switcher.addEventListener("change", () => {
      const mode = switcher.checked ? "dark" : "light";
      applyTheme(mode);
      localStorage.setItem("theme", mode);
    });
  });
  
  function applyTheme(mode) {
  console.log("applyStyle")
    if (mode==="dark") {
      document.body.classList.add("dark");
      document.querySelector("header").classList.add("dark");
      document.querySelector("form")?.classList.add("dark");
      document.querySelector("img").src = "img/logo-drk.png";
      document.querySelector(".navbar")?.classList.add("dark");
      document.querySelectorAll(".nav-link")?.forEach(navLink =>navLink.classList.add("dark") )
      document.querySelector("footer").classList.add("dark");
      document.getElementById("quiz-box")?.classList.add("dark");
      document.getElementById("result-box")?.classList.add("dark")
    } else {
      document.body.classList.remove("dark");
      document.querySelector("header").classList.remove("dark");
      document.querySelector("form")?.classList.remove("dark");
      document.querySelector(".navbar")?.classList.remove("dark");
      document.querySelector("img").src = "img/logo.png";
      document.querySelectorAll(".nav-link")?.forEach(navLink =>navLink.classList.remove("dark") )
      document.querySelector("footer").classList.remove("dark");
      document.getElementById("quiz-box")?.classList.remove("dark");
      document.getElementById("result-box")?.classList.remove("dark");
    }
  }



const openingHour = 10;
const closingHour = 16;

function isCafeOpen() {
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  const currentTime = currentHour + currentMinute / 60;

  return currentTime >= openingHour && currentTime < closingHour;
}

function updateMenu() {
  const nav = document.querySelector(".navbar");

  if (isCafeOpen()) {
  
    if (!document.getElementById("reservation")) {
      const resLink = document.createElement("a");
      resLink.className = "nav-link";
      resLink.href = "reservation.html";
      resLink.id = "reservation";
      resLink.textContent = "Reservierung";
      nav?.appendChild(resLink);
    }

    const phoneInfo = document.getElementById("info");
    if (phoneInfo) {
      phoneInfo.textContent = "📞 01234 567890";
      phoneInfo.hidden = false;
    }
  } else {
    const resLink = document.getElementById("reservation");
    if (resLink) {
      resLink.remove();
    }

    const phoneInfo = document.getElementById("info");
    if (phoneInfo) {
      phoneInfo.textContent =
        "Derzeit geschlossen – Reservierungen nur über Kontaktformular oder während Öffnungszeiten auf der Reservierungsseite möglich.";
      phoneInfo.hidden = false;
    }
  }
}
document.addEventListener("DOMContentLoaded", updateMenu);


setInterval(updateMenu, 60000);


document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    updateMenu();
  }
});
