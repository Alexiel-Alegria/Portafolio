const countElement = document.querySelector("#visit-count");
const storageKey = "alexiel-portfolio-visits";
let visitCount = 1;

try {
  const storedCount = Number.parseInt(localStorage.getItem(storageKey) || "0", 10);
  visitCount = Number.isFinite(storedCount) ? storedCount + 1 : 1;
  localStorage.setItem(storageKey, String(visitCount));
} catch (error) {
  console.warn("No se pudo guardar el contador de visitas en este navegador.", error);
}

countElement.textContent = String(visitCount).padStart(6, "0");
document.querySelector("#current-year").textContent = String(new Date().getFullYear());

const themeKey = "alexiel-portfolio-theme";
const themeToggle = document.querySelector("#theme-toggle");
const themeLabel = themeToggle.querySelector("[data-theme-label]");
const themeMeta = document.querySelector('meta[name="theme-color"]');
const faviconLink = document.querySelector("#site-favicon");
const originalFavicon = faviconLink.getAttribute("href");
let lightFaviconDataUrl = "";

const faviconImage = new Image();
faviconImage.addEventListener("load", () => {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;

  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) {
    console.error("No se pudo preparar el favicon azul para el tema claro.");
    return;
  }

  context.drawImage(faviconImage, 0, 0, canvas.width, canvas.height);

  try {
    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;

    for (let index = 0; index < pixels.length; index += 4) {
      const redIntensity = pixels[index];
      pixels[index] = Math.round(redIntensity * 23 / 255);
      pixels[index + 1] = Math.round(redIntensity * 63 / 255);
      pixels[index + 2] = Math.round(redIntensity * 143 / 255);
    }

    context.putImageData(imageData, 0, 0);
    lightFaviconDataUrl = canvas.toDataURL("image/png");

    if (document.documentElement.dataset.theme !== "gothic") {
      faviconLink.href = lightFaviconDataUrl;
    }
  } catch (error) {
    console.warn("No se pudo adaptar el favicon al tema claro.", error);
  }
});
faviconImage.addEventListener("error", (error) => {
  console.error("No se pudo cargar el favicon para adaptarlo al tema claro.", error);
});
faviconImage.src = originalFavicon;

function applyTheme(theme) {
  const isGothic = theme === "gothic";
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(isGothic));
  themeToggle.setAttribute(
    "aria-label",
    `Cambiar a ${isGothic ? "tema claro" : "estilo gótico"}`
  );
  themeLabel.textContent = isGothic ? "Tema claro" : "Estilo gótico";
  themeToggle.querySelector(".theme-toggle-icon").textContent = isGothic ? "☀" : "☾";
  themeMeta.setAttribute("content", isGothic ? "#080809" : "#f4f7fc");
  faviconLink.href = isGothic || !lightFaviconDataUrl
    ? originalFavicon
    : lightFaviconDataUrl;
}

try {
  const savedTheme = localStorage.getItem(themeKey);
  if (savedTheme === "light" || savedTheme === "gothic") {
    applyTheme(savedTheme);
  }
} catch (error) {
  console.warn("No se pudo recuperar el tema guardado en este navegador.", error);
}

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "light" ? "gothic" : "light";
  applyTheme(nextTheme);

  try {
    localStorage.setItem(themeKey, nextTheme);
  } catch (error) {
    console.warn("No se pudo guardar la preferencia de tema en este navegador.", error);
  }
});

const backTopButton = document.querySelector("#back-top");
const navigationLinks = [...document.querySelectorAll(".nav-list a")];
const observedSections = navigationLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

window.addEventListener("scroll", () => {
  backTopButton.classList.toggle("is-visible", window.scrollY > 400);
}, { passive: true });

backTopButton.addEventListener("click", () => {
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
  document.querySelector("#inicio").scrollIntoView({ behavior });
});

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      navigationLinks.forEach((link) => {
        if (link.getAttribute("href") === `#${entry.target.id}`) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
  }, { rootMargin: "-25% 0px -60% 0px" });

  observedSections.forEach((section) => sectionObserver.observe(section));

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll(".content-section, .widget").forEach((element) => {
      element.classList.add("reveal-item");
      revealObserver.observe(element);
    });
  }
}
