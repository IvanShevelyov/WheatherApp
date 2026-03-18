import { weatherData, widgetData24, widgetData5 } from "./data.js";
import { renderSlider } from "./renderSlider.js";
import { initSearch } from "./formSearch.js";
import { renderCards } from "./renderCards.js";

document.addEventListener("DOMContentLoaded", function () {
  renderCards(weatherData);
  // startLiveClock();
  initSearch();
});
renderSlider(widgetData24, widgetData5);
