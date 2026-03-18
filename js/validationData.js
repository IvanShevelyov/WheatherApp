export function validationHumidity(data) {
  const result = { ...data };
  if (result.value) {
    const numericValue = parseFloat(result.value.replace(" %", "")) || 0;
    result.position = numericValue;
  }
  return result;
}

export function validationPressure(data) {
  const result = { ...data };
  const numericValue = Number(result.value) || 0;
  result.sub = numericValue >= 761 ? "Повышенное" : "Пониженное";
  result.position = (numericValue * 100) / 1013.25;
  return result;
}

export function validationVisibility(data) {
  const result = { ...data };
  if (result.value) {
    const numericValue = parseFloat(result.value.replace(" км", "")) || 0;
    result.sub = numericValue >= 15 ? "Нормальная" : "Низкая";
    result.position = Math.min((numericValue * 100) / 120, 100);
  }
  return result;
}

export function validationWind(data) {
  const result = { ...data };
  const directions = {
    northwest: "./public/icons/direction/northwest.svg",
    north: "./public/icons/direction/north.svg",
    northeast: "./public/icons/direction/northeast.svg",
    east: "./public/icons/direction/east.svg",
    southeast: "./public/icons/direction/southeast.svg",
    south: "./public/icons/direction/south.svg",
    southwest: "./public/icons/direction/southwest.svg",
    west: "./public/icons/direction/west.svg",
  };

  if (directions[result.icon]) {
    result.icon = directions[result.icon];
  }

  const windSpeed = parseFloat(result.value) || 0;
  result.position = Math.min((windSpeed * 100) / 10, 100);

  return result;
}

export function validationData(item) {
  if (!item || !item.type) return item;

  const data = { ...item };

  switch (data.type) {
    case "Влажность":
      return validationHumidity(data);
    case "Давление":
      return validationPressure(data);
    case "Видимость":
      return validationVisibility(data);
    case "Сила ветра":
      return validationWind(data);
    case "Рассвет":
    case "Закат":
      data.position = 0;
      return data;
    default:
      return data;
  }
}
