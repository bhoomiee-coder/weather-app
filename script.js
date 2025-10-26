// Wait until DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    const cityInput = document.getElementById("cityInput");
    const getWeatherBtn = document.getElementById("getWeatherBtn");

    const cityName = document.getElementById("cityName");
    const temp = document.getElementById("temp");
    const condition = document.getElementById("condition");
    const humidity = document.getElementById("humidity");
    const wind = document.getElementById("wind");

    getWeatherBtn.addEventListener('click', function() {
        const city = cityInput.value.trim();
        if(city === "") {
            alert("Enter a city name");
            return;
        }
        getWeather(city);
    });

    function getWeather(city) {
        const apiKey = "3ee5320cc232c4a99838ee3301b31571";
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        fetch(url)
        .then(res => res.json())
        .then(data => {
            if(data.cod !== 200) {
                alert("City not found");
                return;
            }
            cityName.innerText = data.name;
            temp.innerText = data.main.temp + " °C";
            condition.innerText = data.weather[0].main;
            humidity.innerText = "Humidity: " + data.main.humidity + "%";
            wind.innerText = "Wind: " + data.wind.speed + " m/s";
        })
        .catch(err => alert("Something went wrong"));
    }
});
