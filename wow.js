const apiKey = "d2953255f257a8e21c32ad15444ffd0a";

async function getWeather() {

    const city = document.getElementById("city").value;

    const weatherCard = document.getElementById("weather-card");
    const error = document.getElementById("error");

    error.textContent = "";

    if(city === ""){
        error.textContent = "Please enter a city.";
        return;
    }

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(url);

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("city-name").textContent =
            `${data.name}, ${data.sys.country}`;

        document.getElementById("description").textContent =
            data.weather[0].description;

        document.getElementById("temp").textContent =
            `${data.main.temp} °C`;

        document.getElementById("humidity").textContent =
            `${data.main.humidity}%`;

        document.getElementById("wind").textContent =
            `${data.wind.speed} m/s`;

        weatherCard.style.display = "block";

    }
    catch(err){

        weatherCard.style.display = "none";
        error.textContent = err.message;

    }
}