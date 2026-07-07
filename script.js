async function getWeather() {

    const city = document.getElementById("city").value;
    const apiKey = "ff1ff33ec4f5483184e151745260707";

const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        if (data.error) {
            document.getElementById("result").innerHTML = "City not found.";
            return;
        }

        document.getElementById("result").innerHTML = `
            <h2>${data.location.name}, ${data.location.country}</h2>
            <p>🌡 Temperature: ${data.current.temp_c} °C</p>
            <p>☁ Weather: ${data.current.condition.text}</p>
            <p>💧 Humidity: ${data.current.humidity}%</p>
            <img src="https:${data.current.condition.icon}">
        `;

    } catch (error) {
        document.getElementById("result").innerHTML = "Something went wrong.";
        console.log(error);
    }
}