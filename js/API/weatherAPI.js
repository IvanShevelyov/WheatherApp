const API_KEY = "9ad427fb9f3a44fc9dc171039252611";

export async function fetchWeatherData(city) {
  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${encodeURIComponent(
        city
      )}&lang=ru&days=1`
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (!data || !data.current || !data.location || !data.forecast) {
      throw new Error("Invalid data received from API");
    }

    return transformWeatherAPIData(data);
  } catch (error) {
    console.error("Ошибка получения данных:", error);
    throw new Error("Не удалось получить данные о погоде");
  }
}

function transformWeatherAPIData(apiData) {
  const current = apiData.current;
  const location = apiData.location;
  const forecast = apiData.forecast.forecastday[0];
  const astro = forecast.astro;

  return {
    city: location.name || "Неизвестный город",
    temp: Math.round(current.temp_c).toString(),
    date: getCurrentDate(),
    time: getCurrentTime(),
    weatherCondition: current.condition?.text || "Нет данных",
    perceivedTemp: Math.round(current.feelslike_c).toString(),
    main: [
      {
        type: "Влажность",
        icon: "./public/icons/humidity.svg",
        value: `${current.humidity} %`,
        range: true,
        progressPercent: true,
      },
      {
        type: "Давление",
        icon: "./public/icons/barometr.svg",
        value: Math.round(current.pressure_mb * 0.75).toString(),
        range: true,
      },
      {
        type: "Видимость",
        icon: "./public/icons/visibility.svg",
        value: `${(current.vis_km || 0).toFixed(1)} км`,
        range: true,
      },
      {
        type: "Рассвет",
        icon: "./public/icons/sunrise.svg",
        value: convertTo24Hour(astro.sunrise),
        sub: calculateTimePassed(astro.sunrise),
        range: false,
      },
      {
        type: "Закат",
        icon: "./public/icons/sunset.svg",
        value: convertTo24Hour(astro.sunset),
        sub: calculateTimeUntil(astro.sunset),
        range: false,
      },
      {
        type: "Сила ветра",
        icon: getWindDirectionIcon(current.wind_degree),
        value: `${
          current.wind_kph ? (current.wind_kph / 3.6).toFixed(1) : 0
        } м/с`,
        sub: getWindDirectionText(current.wind_degree),
        range: true,
      },
    ],
  };
}

function getCurrentDate() {
  const now = new Date();
  const options = { weekday: "long", day: "numeric", month: "long" };
  return now.toLocaleDateString("ru-RU", options);
}

function getCurrentTime() {
  const now = new Date();
  return now.toLocaleTimeString("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function convertTo24Hour(timeString) {
  if (!timeString.match(/[AP]M/i)) {
    return timeString;
  }

  const [time, period] = timeString.split(" ");
  let [hours, minutes] = time.split(":").map(Number);

  if (period.toUpperCase() === "PM" && hours < 12) {
    hours += 12;
  } else if (period.toUpperCase() === "AM" && hours === 12) {
    hours = 0;
  }

  return `${hours.toString().padStart(2, "0")}:${minutes
    .toString()
    .padStart(2, "0")}`;
}

function calculateTimePassed(sunriseTime) {
  const now = new Date();
  const sunrise = parseAstroTime(sunriseTime);

  const diffMs = now - sunrise;
  if (diffMs < 0) return "Ещё не наступил";

  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

  return `Прошло: ${diffHours.toString().padStart(2, "0")}:${diffMinutes
    .toString()
    .padStart(2, "0")}`;
}

function calculateTimeUntil(sunsetTime) {
  const now = new Date();
  const sunset = parseAstroTime(sunsetTime);

  const diffMs = sunset - now;
  if (diffMs < 0) return "Уже прошёл";

  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

  return `Осталось: ${diffHours.toString().padStart(2, "0")}:${diffMinutes
    .toString()
    .padStart(2, "0")}`;
}

function parseAstroTime(timeString) {
  const date = new Date();
  const [time, period] = timeString.split(" ");
  let [hours, minutes] = time.split(":").map(Number);

  if (period.toUpperCase() === "PM" && hours < 12) {
    hours += 12;
  } else if (period.toUpperCase() === "AM" && hours === 12) {
    hours = 0;
  }

  date.setHours(hours, minutes, 0, 0);
  return date;
}

function getWindDirectionIcon(degree) {
  if (degree === undefined) return "./public/icons/direction/north.svg";

  const directions = {
    0: "north",
    45: "northeast",
    90: "east",
    135: "southeast",
    180: "south",
    225: "southwest",
    270: "west",
    315: "northwest",
  };

  const closest = Object.keys(directions).reduce((prev, curr) => {
    return Math.abs(degree - curr) < Math.abs(degree - prev) ? curr : prev;
  });

  return `./public/icons/direction/${directions[closest]}.svg`;
}

function getWindDirectionText(degree) {
  if (degree === undefined) return "Неизвестно";

  const directions = {
    0: "Северный",
    45: "Северо-восточный",
    90: "Восточный",
    135: "Юго-восточный",
    180: "Южный",
    225: "Юго-западный",
    270: "Западный",
    315: "Северо-западный",
  };

  const closest = Object.keys(directions).reduce((prev, curr) => {
    return Math.abs(degree - curr) < Math.abs(degree - prev) ? curr : prev;
  });

  return directions[closest];
}
