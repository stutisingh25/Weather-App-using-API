console.log("JS Loaded!");

const apiKey = "b6ba4d0533c99b85e2edbe340313e3d4";

async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();

    if (city === "") {
        alert("Enter a city name");
        return;
    }

    const currentURL = 
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const forecastURL =
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const current = await fetch(currentURL).then(res => res.json());
        const forecast = await fetch(forecastURL).then(res => res.json());

        showCurrent(current);
        showForecast(forecast);

    } catch (error) {
        console.log(error);
        alert("Error fetching data");
    }
}

function showCurrent(data) {
    if (data.cod != 200) {
        document.getElementById("current").innerHTML = "<p>City not found</p>";
        return;
    }

    document.getElementById("current").innerHTML = `
        <h2>${data.name}</h2>
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" />
        <p><strong>Temperature:</strong> ${data.main.temp}°C</p>
        <p><strong>Weather:</strong> ${data.weather[0].description}</p>
        <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
        <p><strong>Wind:</strong> ${data.wind.speed} m/s</p>
    `;
}

function showForecast(forecastData) {
    let html = "";

    for (let i = 0; i < forecastData.list.length; i += 8) {
        const day = forecastData.list[i];

        html += `
            <div class="day">
                <p><strong>${day.dt_txt.split(" ")[0]}</strong></p>
                <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png" />
                <p>${day.main.temp}°C</p>
                <p>${day.weather[0].description}</p>
            </div>
        `;
    }

    document.getElementById("forecast").innerHTML = html;
}
