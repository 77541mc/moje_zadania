// script.js — Dynamiczne CV (Zadanie 4: JSON, fetch, DOM + interakcje)

const contentContainer = document.querySelector("#content");
const statusBox = document.querySelector("#status");
const navList = document.querySelector("#nav-list");

async function loadCV() {
    if (!contentContainer || !statusBox) return;

    // 1. Stan ładowania
    statusBox.hidden = false;
    statusBox.classList.remove("status-error");
    statusBox.textContent = "Ładowanie danych CV z pliku cv.json...";
    contentContainer.innerHTML = "";

    try {
        // 2. Pobranie danych przez fetch('./cv.json')
        const response = await fetch("./cv.json");
        if (!response.ok) {
            throw new Error(`Błąd HTTP: ${response.status}`);
        }

        const data = await response.json();

        if (!data || !Array.isArray(data.sections)) {
            throw new Error("Nieprawidłowa struktura pliku cv.json (brak tablicy sections).");
        }

        // Usunięcie poprzednich dynamicznych linków z nawigacji (przy ponownym ładowaniu)
        if (navList) {
            navList.querySelectorAll("li[data-dynamic='true']").forEach((el) => el.remove());
        }

        const firstStaticNavItem = navList ? navList.firstElementChild : null;

        // 3. Budowanie elementów DOM na podstawie danych z cv.json
        data.sections.forEach((part, index) => {
            const section = document.createElement("section");
            const sectionId = part.id || `sekcja-${index + 1}`;
            section.id = sectionId;

            const title = document.createElement("h2");
            title.textContent = part.title;
            section.append(title);

            if (Array.isArray(part.items) && part.items.length > 0) {
                const list = document.createElement("ul");
                list.className = "json-list";

                for (const itemText of part.items) {
                    const li = document.createElement("li");
                    li.textContent = itemText;
                    list.append(li);
                }

                section.append(list);
            }

            contentContainer.append(section);

            // Dodanie linku do nawigacji dla każdej załadowanej sekcji
            if (navList) {
                const navItem = document.createElement("li");
                navItem.dataset.dynamic = "true";
                const link = document.createElement("a");
                link.href = `#${sectionId}`;
                link.textContent = part.title;
                navItem.append(link);
                navList.insertBefore(navItem, firstStaticNavItem);
            }
        });

        // Ukrycie komunikatu ładowania po poprawnym wyświetleniu danych
        statusBox.hidden = true;
    } catch (error) {
        // 4. Obsługa błędu pobierania danych
        statusBox.hidden = false;
        statusBox.classList.add("status-error");
        statusBox.textContent = "";

        const msg = document.createElement("p");
        msg.style.margin = "0";
        msg.textContent =
            "Nie udało się wczytać danych z pliku cv.json. Upewnij się, że strona jest uruchomiona przez serwer HTTP (np. lokalny serwer lub GitHub Pages), a nie bezpośrednio przez file://.";

        const detailsErr = document.createElement("small");
        detailsErr.style.display = "block";
        detailsErr.style.marginTop = "0.4rem";
        detailsErr.textContent = `Szczegóły: ${error.message}`;

        const retryBtn = document.createElement("button");
        retryBtn.type = "button";
        retryBtn.className = "retry-btn";
        retryBtn.textContent = "Spróbuj ponownie";
        retryBtn.addEventListener("click", loadCV);

        statusBox.append(msg, detailsErr, retryBtn);
    }
}

loadCV();

// Interakcja 1 (z zadania 3): pokazywanie i ukrywanie sekcji #details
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

// Interakcja 2 (z zadania 3): zmiana motywu strony (jasny / ciemny)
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
    if (localStorage.getItem("cv-theme") === "dark") {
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
