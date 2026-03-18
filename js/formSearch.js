import { fetchWeatherData } from "./API/weatherAPI.js";
import { renderCards } from "./renderCards.js";

export function initSearch() {
  const input = document.getElementById("searchInput");
  const searchIcon = document.getElementById("searchIcon");
  const clearIcon = document.getElementById("clearIcon");

  if (!input || !searchIcon || !clearIcon) return;

  input.addEventListener("input", () => {
    if (input.value.trim() !== "") {
      searchIcon.style.display = "none";
      clearIcon.style.display = "block";
      input.classList.add("filled");
    } else {
      searchIcon.style.display = "block";
      clearIcon.style.display = "none";
      input.classList.remove("filled");
    }
  });

  clearIcon.addEventListener("click", () => {
    input.value = "";
    input.focus();
    searchIcon.style.display = "block";
    clearIcon.style.display = "none";
    input.classList.remove("filled");
  });

  input.addEventListener("change", () => {
    input.value = "";
    input.focus();
    searchIcon.style.display = "block";
    clearIcon.style.display = "none";
    input.classList.remove("filled");
  });

  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      performSearch(input.value);
    }
  });

  async function performSearch(query) {
    const searchTerm = query.trim();
    if (searchTerm) {
      console.log("Поиск города:", searchTerm);

      try {
        const newWeatherData = await fetchWeatherData(searchTerm);
        renderCards([newWeatherData]);
      } catch (error) {
        console.error("Ошибка поиска:", error);
        alert("Город не найден. Проверьте название города.");
      }
    }
  }
}
