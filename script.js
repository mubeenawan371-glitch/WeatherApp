async function getWeather(){
    let city = document.getElementById("city").value;
    let apiKey = "ac74cd2ecdccf7d445856f3831c98155";

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    let res = await fetch(url);
    let data = await res.json();

    document.getElementById("result").innerHTML =
    `Temp: ${data.main.temp}°C <br> ${data.weather[0].description}`;
}