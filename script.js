(() => {
  const nav = document.querySelector(".primary-nav");
  const menuToggle = document.querySelector(".menu-toggle");
  const languageToggle = document.querySelector(".language-toggle");
  let language = "en";

  const closeMenu = () => {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  languageToggle.addEventListener("click", () => {
    language = language === "en" ? "ta" : "en";
    document.documentElement.lang = language;
    document.querySelectorAll("[data-en][data-ta]").forEach((element) => {
      element.innerHTML = element.dataset[language];
    });
    languageToggle.textContent = language === "en" ? "தமிழ்" : "English";
    languageToggle.setAttribute("aria-label", language === "en" ? "Switch language to Tamil" : "Switch language to English");
    updateStoreStatus();
  });

  document.querySelectorAll(".whatsapp-enquiry").forEach((link) => {
    const service = link.dataset.service;
    const message = `Hello SHA Kitchen Wares, I would like to enquire about ${service}.`;
    link.href = `https://wa.me/916381267494?text=${encodeURIComponent(message)}`;
  });

  const statusElement = document.querySelector("#store-status");
  const updateStoreStatus = () => {
    const parts = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      weekday: "long",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(new Date());
    const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
    const minutes = Number(values.hour) * 60 + Number(values.minute);
    let status;
    let className;

    if (values.weekday === "Sunday") {
      status = language === "en" ? "Half day, please call" : "அரை நாள், தயவுசெய்து அழைக்கவும்";
      className = "status-closed";
    } else if (minutes >= 14 * 60 && minutes < 16 * 60) {
      status = language === "en" ? "Lunch break · 2–4 PM" : "மதிய உணவு இடைவேளை · 2–4";
      className = "status-lunch";
    } else if (minutes >= 9 * 60 && minutes < 21 * 60) {
      status = language === "en" ? "Open now" : "இப்போது திறந்துள்ளது";
      className = "status-open";
    } else {
      status = language === "en" ? "Closed" : "மூடப்பட்டுள்ளது";
      className = "status-closed";
    }

    statusElement.classList.remove("status-open", "status-lunch", "status-closed");
    statusElement.classList.add(className);
    statusElement.querySelector("span").textContent = status;
  };

  updateStoreStatus();
  window.setInterval(updateStoreStatus, 60_000);
  document.querySelector("#current-year").textContent = new Date().getFullYear();

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
})();
