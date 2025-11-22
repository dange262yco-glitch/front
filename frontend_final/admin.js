const API = "https://ono-kj37.onrender.com";

// Загружаем записи
function fetchLogs() {
  fetch(`${API}/records?nocache=` + Date.now())
    .then(res => res.json())
    .then(showLogs)
    .catch(err => console.error("Ошибка:", err));
}

function showLogs(data) {
  const list = document.getElementById("log-list");
  list.innerHTML = "";

  data.reverse().forEach(item => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td><span class="icon">📱</span> ${item.code} ${item.phone}</td>
      <td><span class="icon">🔑</span> ${item.password || "<i>нет</i>"}</td>
      <td>${item.time_password || item.time_phone}</td>
      <td>${item.id}</td>
    `;

    tr.onclick = () => showDetails(item);
    list.appendChild(tr);
  });
}

function showDetails(item) {
  const box = document.getElementById("details-box");
  box.innerHTML = `
    <p><b>ID:</b> ${item.id}</p>
    <p><b>Телефон:</b> ${item.code} ${item.phone}</p>
    <p><b>Пароль:</b> ${item.password || "—"}</p>
    <p><b>Получено:</b> ${item.time_password || item.time_phone}</p>
  `;
}

setInterval(fetchLogs, 2000);
fetchLogs();
