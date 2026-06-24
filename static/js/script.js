let tempChart;
let pieChart;

// ======================
// WEATHER
// ======================

async function loadWeather() {

    const city =
        document.getElementById("cityInput").value;

    const response =
        await fetch(`/weather/${city}`);

    const data =
        await response.json();

    console.log(data);

    if (!data.success) {

        alert(data.message);
        return;
    }

    // Cards

    document.getElementById("temp").innerHTML =
        data.temperature + "°C";

    document.getElementById("humidity").innerHTML =
        data.humidity + "%";

    document.getElementById("wind").innerHTML =
        data.wind_speed + " m/s";

    document.getElementById("pressure").innerHTML =
        data.pressure + " hPa";

    // Details

    document.getElementById("cityName").innerHTML =
        data.city;

    document.getElementById("condition").innerHTML =
        data.condition;

    document.getElementById("description").innerHTML =
        data.description;

    document.getElementById("feels").innerHTML =
        data.feels_like + " °C";

    document.getElementById("visibility").innerHTML =
        data.visibility + " km";

    document.getElementById("icon").src =
        `https://openweathermap.org/img/wn/${data.icon}@2x.png`;

    // ======================
    // LINE CHART
    // ======================

    if (tempChart) {
        tempChart.destroy();
    }

    tempChart = new Chart(
        document.getElementById("tempChart"),
        {
            type: "line",

            data: {
                labels: [
                    "6 AM",
                    "9 AM",
                    "12 PM",
                    "3 PM",
                    "6 PM",
                    "9 PM"
                ],

                datasets: [{
                    label: "Temperature °C",

                    data: [
                        data.temperature - 3,
                        data.temperature - 2,
                        data.temperature,
                        data.temperature + 1,
                        data.temperature - 1,
                        data.temperature - 2
                    ],

                    borderWidth: 3,
                    fill: true
                }]
            }
        }
    );

    // ======================
    // PIE CHART
    // ======================

    if (pieChart) {
        pieChart.destroy();
    }

    pieChart = new Chart(
        document.getElementById("weatherPie"),
        {
            type: "pie",

            data: {

                labels: [
                    "Temperature",
                    "Humidity",
                    "Wind",
                    "Pressure"
                ],

                datasets: [{
                    data: [
                        data.temperature,
                        data.humidity,
                        data.wind_speed,
                        data.pressure / 50
                    ]
                }]
            }
        }
    );
}

// ======================
// CHATBOT
// ======================

async function sendMessage() {

    const input =
        document.getElementById("chatInput");

    const message =
        input.value;

    if (!message) return;

    const chat =
        document.getElementById("chatMessages");

    chat.innerHTML +=
        `<div><b>You:</b> ${message}</div>`;

    input.value = "";

    const response =
        await fetch("/chat", {

            method: "POST",

            headers: {
                "Content-Type":
                "application/json"
            },

            body: JSON.stringify({
                message: message
            })
        });

    const data =
        await response.json();

    chat.innerHTML +=
        `<div><b>AI:</b> ${data.reply}</div>`;
}

// ======================
// DARK MODE
// ======================

function toggleTheme() {

    document.body.classList.toggle(
        "dark-mode"
    );
}

// ======================
// VOICE
// ======================

function startVoice() {

    const recognition =
        new webkitSpeechRecognition();

    recognition.onresult = function(event) {

        document.getElementById(
            "chatInput"
        ).value =
        event.results[0][0].transcript;
    };

    recognition.start();
}

// ======================
// PAGE LOAD
// ======================

window.onload = function () {

    loadWeather();
};