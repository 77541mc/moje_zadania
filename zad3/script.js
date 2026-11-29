// script.js — Interaktywne CV (Zadanie 3)

// 1. Interakcja z przykładu prowadzącego: pokazywanie i ukrywanie sekcji #details
const button = document.querySelector("#toggle");
const details = document.querySelector("#details");

if (button && details) {
    button.addEventListener("click", () => {
        details.hidden = !details.hidden;
        const isVisible = !details.hidden;
        button.textContent = isVisible ? "Ukryj szczegóły" : "Pokaż szczegóły";
        button.setAttribute("aria-expanded", String(isVisible));
    });
}

// 2. Druga interakcja: zmiana motywu strony (jasny / ciemny) z zapamiętaniem wyboru
const themeToggle = document.querySelector("#theme-toggle");

const applyTheme = (isDark) => {
    document.documentElement.classList.toggle("dark-theme", isDark);
    document.body.classList.toggle("dark-theme", isDark);
    if (themeToggle) {
        themeToggle.textContent = isDark ? "☀ Tryb jasny" : "🌙 Tryb ciemny";
        themeToggle.setAttribute("aria-pressed", String(isDark));
    }
};

try {
    const savedTheme = localStorage.getItem("cv-theme");
    if (savedTheme === "dark") {
        applyTheme(true);
    }
} catch (error) {
    // Ignoruj brak dostępu do localStorage
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const willBeDark = !document.body.classList.contains("dark-theme");
        applyTheme(willBeDark);
        try {
            localStorage.setItem("cv-theme", willBeDark ? "dark" : "light");
        } catch (error) {
            // Brak zapisu, ale motyw działa w bieżącej sesji
        }
    });
}

// 3. Dodatkowa interakcja: filtrowanie listy umiejętności (.skills)
const filterButtons = document.querySelectorAll(".filter-btn");
const skillItems = document.querySelectorAll(".skills li");
const skillsCount = document.querySelector("#skills-count");

if (filterButtons.length > 0 && skillItems.length > 0) {
    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const selectedFilter = btn.dataset.filter;

            filterButtons.forEach((item) => item.classList.remove("active"));
            btn.classList.add("active");

            let visibleCount = 0;

            skillItems.forEach((skill) => {
                const matches =
                    selectedFilter === "all" || skill.dataset.category === selectedFilter;
                skill.hidden = !matches;
                if (matches) {
                    visibleCount += 1;
                }
            });

            if (skillsCount) {
                skillsCount.textContent = `Wyświetlane: ${visibleCount} z ${skillItems.length}`;
            }
        });
    });
}
