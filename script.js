const apiKey = "2b4e839c4c832277a6a53f894fa2acb2"; // ✅ Your API key
const cityInput = document.getElementById("cityInput");
const btn = document.getElementById("getWeather");
const result = document.getElementById("weatherResult");

// Load last searched city on page load
window.onload = () => {
  const lastCity = localStorage.getItem("lastCity");
  if (lastCity) {
    fetchWeather(lastCity);
    cityInput.value = lastCity;
  }
};

// Fetch weather when button is clicked
btn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    fetchWeather(city);
    localStorage.setItem("lastCity", city);
  }
});

// Fetch weather data
function fetchWeather(city) {
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(res => res.json())
    .then(data => {
      console.log(data); // 👈 Debug: check full API response in browser console

      if (data.cod == 200) {
        // ✅ Success
        result.innerHTML = `
          <h2>${data.name}, ${data.sys.country}</h2>
          <p>🌡️ Temp: ${data.main.temp}°C</p>
          <p>☁️ Weather: ${data.weather[0].description}</p>
          <p>💨 Wind: ${data.wind.speed} m/s</p>
        `;
      } else {
        // ❌ Error from API
        result.innerHTML = `<p>⚠️ Error: ${data.message}</p>`;
      }
    })
    .catch(err => {
      // ❌ Fetch/network error
      result.innerHTML = `<p>🚨 Fetch error: ${err.message}</p>`;
    });
}
