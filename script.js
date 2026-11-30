
"use strict";

const TELEGRAM_USERNAME = "alaskacom";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    navigation.classList.toggle("open");
    const opened = navigation.classList.contains("open");
    menuButton.setAttribute("aria-expanded", String(opened));
    menuButton.textContent = opened ? "✕" : "☰";
  });

  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰";
    });
  });
}

const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const data = new FormData(contactForm);

    const name = String(data.get("name") || "").trim();
    const contact = String(data.get("contact") || "").trim();
    const service = String(data.get("service") || "").trim();
    const message = String(data.get("message") || "").trim();

    const text = [
      "Здравствуйте! Хочу обсудить проект с ALASKA RQ.",
      "",
      `Имя: ${name}`,
      `Контакт: ${contact}`,
      `Направление: ${service}`,
      "",
      "Описание проекта:",
      message || "Пока без подробного описания."
    ].join("\n");

    const url =
      `https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(text)}`;

    if (formStatus) {
      formStatus.textContent =
        "Открываем Telegram. Проверьте сообщение и нажмите «Отправить».";
    }

    window.open(url, "_blank", "noopener,noreferrer");
  });
}
