// ============================================
// Доброе утро, Веста — interactions
// ============================================

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // ------------------------------------------
  // Floating background elements
  // ------------------------------------------

  function initFloaters() {
    const container = document.getElementById("floaters");
    if (!container || prefersReducedMotion) return;

    const symbols = ["❤️", "💗", "✨", "🌸", "💫"];
    const count = window.innerWidth < 480 ? 10 : 16;

    for (let i = 0; i < count; i++) {
      const span = document.createElement("span");
      span.className = "floater";
      span.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      span.style.left = Math.random() * 100 + "%";
      span.style.fontSize = 0.9 + Math.random() * 1.3 + "rem";
      span.style.setProperty("--drift", (Math.random() * 80 - 40) + "px");

      const duration = 12 + Math.random() * 12;
      const delay = Math.random() * duration;
      span.style.animationDuration = duration + "s";
      span.style.animationDelay = "-" + delay + "s";

      container.appendChild(span);
    }
  }

  // ------------------------------------------
  // Interactive heart button
  // ------------------------------------------

  const heartMessages = [
    "Я люблю тебя ❤️",
    "Ты у меня самая прекрасная 🥺",
    "Обнимаю тебя крепко-крепко 🤗",
    "Моя Веста, ты — чудо ❤️",
    "Если бы мог, сейчас бы поцеловал тебя в лобик 😘",
    "Ты делаешь мой мир красивее.",
  ];

  let lastMessageIndex = -1;

  function pickMessage() {
    let index;
    do {
      index = Math.floor(Math.random() * heartMessages.length);
    } while (index === lastMessageIndex && heartMessages.length > 1);
    lastMessageIndex = index;
    return heartMessages[index];
  }

  function createBurstParticles(container) {
    const particleCount = prefersReducedMotion ? 0 : 14;
    const hearts = ["❤️", "💗", "💕", "💖"];
    const sparkles = ["✨", "⭐", "🌟"];

    for (let i = 0; i < particleCount; i++) {
      const el = document.createElement("span");
      el.className = "burst-particle";

      const isSparkle = i % 3 === 0;
      el.textContent = isSparkle
        ? sparkles[Math.floor(Math.random() * sparkles.length)]
        : hearts[Math.floor(Math.random() * hearts.length)];

      const angle = (Math.PI * 2 * i) / particleCount + Math.random() * 0.4;
      const distance = 70 + Math.random() * 70;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance;
      const duration = 0.7 + Math.random() * 0.6;
      const size = 0.9 + Math.random() * 0.9;
      const rot = Math.random() * 180 - 90;

      el.style.setProperty("--tx", tx + "px");
      el.style.setProperty("--ty", ty + "px");
      el.style.setProperty("--dur", duration + "s");
      el.style.setProperty("--fs", size + "rem");
      el.style.setProperty("--rot", rot + "deg");

      container.appendChild(el);

      // Clean up after animation finishes
      setTimeout(() => {
        el.remove();
      }, duration * 1000 + 100);
    }
  }

  function initHeartButton() {
    const button = document.getElementById("heartButton");
    const burstContainer = document.getElementById("heartBurst");
    const messageEl = document.getElementById("heartMessage");

    if (!button || !burstContainer || !messageEl) return;

    let messageTimeout;

    button.addEventListener("click", () => {
      // Bounce / pulse animation
      button.classList.remove("is-bouncing");
      // Force reflow so the animation can restart
      void button.offsetWidth;
      button.classList.add("is-bouncing");

      // Hearts + sparkles explosion
      createBurstParticles(burstContainer);

      // Show a random cute message
      const message = pickMessage();
      messageEl.textContent = message;
      messageEl.classList.remove("is-visible");
      void messageEl.offsetWidth;
      messageEl.classList.add("is-visible");

      clearTimeout(messageTimeout);
      messageTimeout = setTimeout(() => {
        messageEl.classList.remove("is-visible");
      }, 3200);
    });

    button.addEventListener("animationend", (event) => {
      if (event.target === button.querySelector(".heart-shape")) {
        button.classList.remove("is-bouncing");
      }
    });
  }

  // ------------------------------------------
  // Secret message reveal
  // ------------------------------------------

  function initSecretMessage() {
    const trigger = document.getElementById("secretTrigger");
    const message = document.getElementById("secretMessage");

    if (!trigger || !message) return;

    trigger.addEventListener("click", () => {
      const isOpen = trigger.getAttribute("aria-expanded") === "true";

      if (isOpen) {
        trigger.setAttribute("aria-expanded", "false");
        message.hidden = true;
        trigger.textContent = "У меня есть кое-что для тебя... 💌";
      } else {
        trigger.setAttribute("aria-expanded", "true");
        message.hidden = false;
        trigger.textContent = "Спрятать письмо 💌";
        message.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "nearest",
        });
      }
    });
  }

  // ------------------------------------------
  // Init
  // ------------------------------------------

  document.addEventListener("DOMContentLoaded", () => {
    initFloaters();
    initHeartButton();
    initSecretMessage();
  });
})();
