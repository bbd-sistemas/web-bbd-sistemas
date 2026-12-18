const year = document.getElementById("year");

if (year) {
  year.textContent = String(new Date().getFullYear());
}

// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const mainNav = document.getElementById("mainNav");

if (menuBtn && mainNav) {
  const setMenu = (open) => {
    mainNav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  };

  menuBtn.addEventListener("click", () => {
    setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mainNav.classList.contains("open")) {
      setMenu(false);
      menuBtn.focus();
    }
  });
}

// Hero preview tabs (WAI-ARIA tabs pattern with automatic activation)
document.querySelectorAll('[role="tablist"]').forEach((tablist) => {
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));

  const select = (tab) => {
    tabs.forEach((t) => {
      const active = t === tab;
      t.setAttribute("aria-selected", String(active));
      t.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(t.getAttribute("aria-controls"));
      if (panel) panel.hidden = !active;
    });
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", (event) => {
      let next = null;
      if (event.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
      if (event.key === "ArrowLeft") next = tabs[(index - 1 + tabs.length) % tabs.length];
      if (event.key === "Home") next = tabs[0];
      if (event.key === "End") next = tabs[tabs.length - 1];
      if (next) {
        event.preventDefault();
        select(next);
        next.focus();
      }
    });
  });
});

// Time-saved calculator: 22 working days/month, 60% of tasks automated.
const tasksSlider = document.getElementById("tasksSlider");
const minutesSlider = document.getElementById("minutesSlider");

if (tasksSlider && minutesSlider) {
  const WORKDAYS_PER_MONTH = 22;
  const AUTOMATION_RATE = 0.6;
  const HOURS_PER_WORKDAY = 8;
  const decimal = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 1 });

  const tasksValue = document.getElementById("tasksValue");
  const minutesValue = document.getElementById("minutesValue");
  const hoursSaved = document.getElementById("hoursSaved");
  const workdaysSaved = document.getElementById("workdaysSaved");

  const updateCalc = () => {
    const tasksPerDay = Number(tasksSlider.value);
    const minutesPerTask = Number(minutesSlider.value);
    const monthlyHours = Math.round((tasksPerDay * minutesPerTask * WORKDAYS_PER_MONTH * AUTOMATION_RATE) / 60);

    tasksValue.textContent = `${tasksPerDay} / día`;
    minutesValue.textContent = `${minutesPerTask} min`;
    hoursSaved.textContent = `${monthlyHours} hs`;
    workdaysSaved.textContent = `${decimal.format(monthlyHours / HOURS_PER_WORKDAY)} jornadas`;
  };

  tasksSlider.addEventListener("input", updateCalc);
  minutesSlider.addEventListener("input", updateCalc);
  updateCalc();
}

const revealItems = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

revealItems.forEach((item) => observer.observe(item));
