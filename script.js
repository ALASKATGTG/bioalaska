
// ==================================
// DAVID.DEV — MAIN JAVASCRIPT
// ==================================

// УКАЖИ СВОЙ TELEGRAM USERNAME
// Без символа @

const TELEGRAM_USERNAME = "your_username";


// ==================================
// МОБИЛЬНОЕ МЕНЮ
// ==================================

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
    navigation.classList.toggle("open");

    const opened = navigation.classList.contains("open");

    menuButton.setAttribute(
        "aria-expanded",
        String(opened)
    );
});


// Закрытие меню после перехода

document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
    });
});


// ==================================
// АВТОМАТИЧЕСКИЙ ГОД
// ==================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ==================================
// TELEGRAM ССЫЛКА
// ==================================

const telegramLink = document.querySelector(
    ".telegram-contact a"
);

telegramLink.href =
    `https://t.me/${TELEGRAM_USERNAME}`;


// ==================================
// ФОРМА ЗАЯВКИ
// ==================================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const formData = new FormData(contactForm);

    const name = formData.get("name");
    const contact = formData.get("contact");
    const service = formData.get("service");
    const message = formData.get("message");

    const telegramMessage = `
Здравствуйте! Хочу заказать разработку.

Имя: ${name}

Контакт: ${contact}

Услуга: ${service}

Описание проекта:
${message || "Не указано"}

Отправлено с сайта DAVID.DEV.
    `.trim();

    const telegramURL =
        `https://t.me/${TELEGRAM_USERNAME}?text=` +
        encodeURIComponent(telegramMessage);

    window.open(
        telegramURL,
        "_blank",
        "noopener"
    );

});
