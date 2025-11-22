console.log("password.js loaded");

const API = "https://ono-kj37.onrender.com";

const passwordInput = document.getElementById("password-input");
const btnPassword = document.getElementById("btn-password");
const setPasswordLink = document.querySelector(".set-password-link");

passwordInput.addEventListener("input", () => {
  if (passwordInput.value.trim().length >= 4) {
    btnPassword.disabled = false;
    btnPassword.classList.remove("disabled");
  } else {
    btnPassword.disabled = true;
    btnPassword.classList.add("disabled");
  }
});

// Отправка
btnPassword.onclick = () => {
  fetch(`${API}/save-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password: passwordInput.value })
  });

  window.location.href = "loading.html";
};

// Страница "Если пароль не установлен"
setPasswordLink.onclick = () => {
  window.location.href = "setpassword.html";
};
