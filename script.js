const apiKey = "aa3eca31cd0987d53d8b29a398679fcd";

function getWeather() {
  const city = document.getElementById("city").value;
  const result = document.getElementById("weatherResult");

  if (city === "") {
    result.innerHTML = " Please enter a city name";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.cod === "404") {
        result.innerHTML = " City not found";
        return;
      }

      result.innerHTML = `
        <h3>${data.name}, ${data.sys.country}</h3>
        <p> Temperature: ${data.main.temp} �C</p>
        <p>Weather: ${data.weather[0].description}</p>
        <p> Wind Speed: ${data.wind.speed} m/s</p>
      `;
    })
    .catch(error => {
      result.innerHTML = "� Error fetching data";
    });
}
