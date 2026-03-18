import { validationData } from "./validationData.js";

export function renderCards(weatherData) {
  const cardsContainer = document.querySelector(".main__cards");
  if (!cardsContainer) {
    console.error("Контейнер .main__cards не найден!");
    return;
  }

  cardsContainer.innerHTML = "";

  const cityData = weatherData[0];

  updateMainForecast(cityData);

  cityData.main.forEach((item) => {
    const card = createWeatherCard(item);
    cardsContainer.appendChild(card);
  });
}

function updateMainForecast(cityData) {
  const cityElement = document.querySelector(".main__forecast-city");
  const dateElement = document.querySelector(".main__forecast-date time");
  const timeElement = document.querySelector(".main__forecast-time time");
  const tempElement = document.querySelector(".main__forecast-temp");
  const weatherCondElement = document.querySelector(
    ".main__forecast-weather-cond span"
  );
  const perceivedTempElement = document.querySelector(
    ".main__forecast-perceived-temp"
  );

  if (cityElement) cityElement.textContent = cityData.city || "Город не указан";
  if (dateElement) {
    const date = cityData.date || getCurrentDate();
    dateElement.textContent = date;
    dateElement.setAttribute("datetime", getISODate(date));
  }
  if (timeElement) {
    const time = cityData.time || getCurrentTime();
    timeElement.textContent = time;
    timeElement.setAttribute("datetime", time);
  }
  if (tempElement) tempElement.textContent = `${cityData.temp || "0"}°`;
  if (weatherCondElement) {
    weatherCondElement.textContent = cityData.weatherCondition || "Облачно";
  }
  if (perceivedTempElement) {
    const perceivedTemp =
      cityData.perceivedTemp ||
      (cityData.temp ? parseInt(cityData.temp) - 4 : "-11");
    perceivedTempElement.textContent = `Ощущается как ${perceivedTemp}°`;
  }
}

function getCurrentTime() {
  const now = new Date();
  return now.toLocaleTimeString("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function getCurrentDate() {
  const now = new Date();
  const options = { weekday: "long", day: "numeric", month: "long" };
  return now.toLocaleDateString("ru-RU", options);
}

function getISODate(dateString) {
  const months = {
    января: "01",
    февраля: "02",
    марта: "03",
    апреля: "04",
    мая: "05",
    июня: "06",
    июля: "07",
    августа: "08",
    сентября: "09",
    октября: "10",
    ноября: "11",
    декабря: "12",
  };

  const parts = dateString.split(", ");
  if (parts.length === 2) {
    const day = parts[1].split(" ")[0];
    const month = months[parts[1].split(" ")[1]];
    return `2025-${month}-${day.padStart(2, "0")}`;
  }
  return "2025-01-06";
}

function createWeatherCard(weatherItem) {
  const validatedData = validationData(weatherItem);

  const card = document.createElement("div");
  card.className = "main-card";

  card.innerHTML = `
        <div class="main-card__header">
            <div class="main-card__type">${validatedData.type}</div>
            <div class="main-card__icon">
                <img src="${validatedData.icon}" alt="${
    validatedData.type
  }" width="32px" height="32px"/>           
        </div>
        <div class="main-card__value">${validatedData.value}</div>
            
        </div>
        <div class="main-card__bottom">
            ${createProgressBar(validatedData)}
            ${
              validatedData.sub
                ? `<div class="main-card__sub">${validatedData.sub}</div>`
                : ""
            }           
        </div>
    `;

  return card;
}

function createProgressBar(data) {
  if (!data.range || data.position === undefined) return "";

  return `
        <div class="progress">
            <div class="progress__bar">
                <div class="progress__track"></div>
                <div class="progress__fill" style="width: ${
                  data.position
                }%;"></div>
                <div class="progress__dot" style="left: ${
                  data.position
                }%;"></div>
            </div>
            ${
              data.progressPercent
                ? `
            <div class="progress__labels">
                <span>0%</span>
                <span>100%</span>
            </div>
            `
                : ""
            }
        </div>
    `;
}
