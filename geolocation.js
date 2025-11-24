// --- Геолокация + карта ---
function initMap(lat, lon) {
    const map = L.map('map').setView([lat, lon], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© OpenStreetMap'
    }).addTo(map);

    L.marker([lat, lon]).addTo(map)
        .bindPopup("Вы здесь")
        .openPopup();
}

function getLocation() {
    const locElement = document.getElementById("location");

    if (!navigator.geolocation) {
        locElement.textContent = "Геолокация не поддерживается браузером.";
        return;
    }

    navigator.geolocation.getCurrentPosition(success, error);

    function success(position) {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        locElement.textContent = `Ваши координаты: ${lat.toFixed(4)}, ${lon.toFixed(4)}`;

        // запуск карты
        initMap(lat, lon);
    }

    function error() {
        locElement.textContent = "Не удалось определить местоположение.";
    }
}

getLocation();


// --- Загрузка новостей ---
async function loadNews() {
    const container = document.getElementById("news-list");

    try {
        const response = await fetch("news.json");
        const data = await response.json();

        data.news.forEach(item => {
            const div = document.createElement("div");
            div.className = "news-item";

            div.innerHTML = `
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <div class="news-date">${item.date}</div>
            `;

            container.appendChild(div);
        });
    } catch (e) {
        container.innerHTML = "<p>Ошибка загрузки новостей.</p>";
    }
}

loadNews();
