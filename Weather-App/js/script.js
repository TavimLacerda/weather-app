// Selecionando os elementos do DOM
const cityElement = document.querySelector(".city");
const tempElement = document.querySelector(".temp");
const humidityElement = document.querySelector(".humidity");
const windElement = document.querySelector(".wind");
const searchBox = document.querySelector(".input-busca");
const searchBtn = document.querySelector(".btn-busca");

//chave api
const apiKey = "149d277d70ae95c0ead448a978b77848";
// URL
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

async function checkWeather(cityName) {
  try {
    const response = await fetch(apiUrl + cityName + `&appid=${apiKey}`);

    if (response.status == 404) {
      alert("Cidade não encontrada!");
      return;
    }

    let data = await response.json();

    // Atualizando o HTML com os dados da API
    cityElement.innerHTML = data.name;
    tempElement.innerHTML = Math.round(data.main.temp) + "°C";
    humidityElement.innerHTML = data.main.humidity + "%";
    windElement.innerHTML = data.wind.speed + " km/h";

    console.log(data);
  } catch (error) {
    console.error("Erro ao buscar dados:", error);
  }
}

// Evento de clique no botão
searchBtn.addEventListener("click", () => {
  if (searchBox.value.trim() !== "") {
    checkWeather(searchBox.value);
  }
});

// Opcional: Permitir buscar ao apertar "Enter"
searchBox.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    checkWeather(searchBox.value);
  }
});
