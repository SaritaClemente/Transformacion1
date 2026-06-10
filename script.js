// API Key de OpenWeatherMap
const API_KEY = "e41242ab3fa370dce436f8861fd8eee8";

// Obtener ubicación
function obtenerUbicacion() {

    if (!navigator.geolocation) {
        document.getElementById("ubicacion").textContent =
            "Geolocalización no soportada por este navegador.";
        return;
    }

    navigator.geolocation.getCurrentPosition(
        (posicion) => {

            const lat = posicion.coords.latitude;
            const lon = posicion.coords.longitude;

            document.getElementById("ubicacion").textContent =
                `Latitud: ${lat.toFixed(4)}, Longitud: ${lon.toFixed(4)}`;

            obtenerClima(lat, lon);
        },

        (error) => {

            document.getElementById("ubicacion").textContent =
                "No se pudo obtener la ubicación.";

            console.error("Error de ubicación:", error);

            document.getElementById("clima").textContent =
                "No disponible.";
        }
    );
}

// Obtener clima
async function obtenerClima(lat, lon) {

    try {

        document.getElementById("clima").textContent =
            "Consultando clima...";

        const url =
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&lang=es&appid=${API_KEY}`;

        const respuesta = await fetch(url);

        if (!respuesta.ok) {
            throw new Error("Error al consultar OpenWeatherMap");
        }

        const datos = await respuesta.json();

        const ciudad = datos.name;
        const temperatura = datos.main.temp;
        const descripcion = datos.weather[0].description;

        document.getElementById("clima").textContent =
            `${ciudad}: ${temperatura}°C, ${descripcion}`;

    } catch (error) {

        console.error(error);

        document.getElementById("clima").textContent =
            "No se pudo obtener el clima.";
    }
}

// Sensor de luz ambiental
function verificarLuz() {

    const luz = document.getElementById("luz");

    if ("AmbientLightSensor" in window) {

        try {

            const sensor = new AmbientLightSensor();

            sensor.addEventListener("reading", () => {

                luz.textContent =
                    `Nivel de luz: ${sensor.illuminance.toFixed(2)} lux`;

            });

            sensor.addEventListener("error", (event) => {

                luz.textContent =
                    `Error del sensor: ${event.error.name}`;

            });

            sensor.start();

        } catch (error) {

            luz.textContent =
                "Sensor de luz no disponible.";
        }

    } else {

        luz.textContent =
            "Sensor de luz no compatible (solo en algunos móviles o Firefox).";
    }
}

// Iniciar aplicación
window.onload = () => {

    obtenerUbicacion();
    verificarLuz();

};