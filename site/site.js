"use strict";

const root = document.documentElement;
const language = document.querySelector("#language");
const languageText = language.querySelector("span");
const filters = document.querySelector("#filters");
const filterButtons = [...filters.querySelectorAll("button")];
const dishes = [...document.querySelectorAll("[data-category]")];
const filterStatus = document.querySelector("#filter-status");
const nav = document.querySelector("nav");
const navLinks = [...nav.querySelectorAll("a")];
const localizable = [...document.querySelectorAll("[data-en], [data-en-label], [data-en-alt]")]
  .map(node => ({
    node,
    arText: node.hasAttribute("data-en") ? node.textContent : null,
    arLabel: node.getAttribute("aria-label"),
    arAlt: node.getAttribute("alt"),
  }));
const titles = { ar: document.title, en: "Farfalli | Italian Restaurant & Café in Abha" };
const description = document.querySelector('meta[name="description"]');
const descriptions = {
  ar: description.content,
  en: "An independent design preview for Farfalli, an Italian restaurant and café in Abha, with menu highlights, directions and a phone number.",
};
let selected = "all";

function updateStatus() {
  const count = dishes.filter(dish => !dish.hidden).length;
  filterStatus.textContent = root.lang === "en"
    ? `${count} ${count === 1 ? "highlight" : "highlights"} shown`
    : new Intl.NumberFormat("ar-SA").format(count) + " من مختارات القائمة";
}

function applyLanguage() {
  const english = new URLSearchParams(location.search).get("lang") === "en";
  const lang = english ? "en" : "ar";
  root.lang = lang;
  root.dir = english ? "ltr" : "rtl";
  document.title = titles[lang];
  description.content = descriptions[lang];
  localizable.forEach(({ node, arText, arLabel, arAlt }) => {
    if (arText !== null) node.textContent = english ? node.dataset.en : arText;
    if (arLabel !== null) node.setAttribute("aria-label", english ? node.dataset.enLabel : arLabel);
    if (arAlt !== null) node.alt = english ? node.dataset.enAlt : arAlt;
  });
  languageText.textContent = english ? "العربية" : "English";
  languageText.lang = english ? "ar" : "en";
  languageText.dir = english ? "rtl" : "ltr";
  if (selected !== "all") updateStatus();
}

function applyNav() {
  const active = ["#menu", "#visit"].includes(location.hash) ? location.hash : "#top";
  navLinks.forEach(link => {
    if (link.hash === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

language.addEventListener("click", () => {
  const url = new URL(location.href);
  if (root.lang === "ar") url.searchParams.set("lang", "en");
  else url.searchParams.delete("lang");
  history.pushState(null, "", url);
  applyLanguage();
});
window.addEventListener("popstate", () => { applyLanguage(); applyNav(); });
window.addEventListener("hashchange", applyNav);

filters.addEventListener("click", event => {
  const filter = event.target.closest("[data-filter]");
  if (!filter || selected === filter.dataset.filter) return;
  selected = filter.dataset.filter;
  filterButtons.forEach(button => button.setAttribute("aria-pressed", String(button === filter)));
  dishes.forEach(dish => { dish.hidden = selected !== "all" && dish.dataset.category !== selected; });
  updateStatus();
});

applyLanguage();
applyNav();
language.hidden = false;
filters.hidden = false;
