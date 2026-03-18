export function renderSlider(widgetData24, widgetData5) {
  const viewport = document.getElementById("widgetsViewport");
  const widgetsGroup = document.getElementById("widgetsGroup");
  const nextButton = document.getElementById("next");
  const prevButton = document.getElementById("prev");

  let currentData = widgetData24;
  let currentClassName = "weather-widget-24";
  let currentSlide = 0;

  const MODES = {
    "weather-widget-24": {
      slidesToShow: 5,
      slideWidth: 158,
      gap: 16,
      getViewportWidth: function () {
        return this.slidesToShow * (this.slideWidth + this.gap) - this.gap;
      },
    },
    "weather-widget-5": {
      slidesToShow: 3,
      slideWidth: 275,
      gap: 16,
      getViewportWidth: function () {
        return this.slidesToShow * (this.slideWidth + this.gap) - this.gap;
      },
    },
  };

  function getCurrentConfig() {
    return MODES[currentClassName];
  }

  function getMaxSlide() {
    const config = getCurrentConfig();
    return Math.max(0, currentData.length - config.slidesToShow);
  }

  function getSlideFullWidth() {
    const config = getCurrentConfig();
    return config.slideWidth + config.gap;
  }

  function updateViewportSize() {
    const config = getCurrentConfig();
    const viewportWidth = config.getViewportWidth();
    viewport.style.width = `${viewportWidth}px`;

    console.log(
      `Режим: ${currentClassName}, Видимых слайдов: ${config.slidesToShow}, Ширина окна: ${viewportWidth}px`
    );
  }

  function updateButtons() {
    const maxSlide = getMaxSlide();

    prevButton.style.opacity = currentSlide === 0 ? "0.5" : "1";
    prevButton.disabled = currentSlide === 0;

    nextButton.style.opacity = currentSlide >= maxSlide ? "0.5" : "1";
    nextButton.disabled = currentSlide >= maxSlide;

    console.log(
      `Текущий слайд: ${currentSlide}, Максимум: ${maxSlide}, Всего слайдов: ${currentData.length}`
    );
  }

  function scrollToSlide(slideIndex) {
    const scrollPosition = slideIndex * getSlideFullWidth();

    widgetsGroup.style.transform = `translateX(-${scrollPosition}px)`;
    currentSlide = slideIndex;
    updateButtons();
  }

  function renderWidgets(data, className) {
    const html = data.map((item) => createWidgetHTML(item, className)).join("");
    widgetsGroup.innerHTML = html;

    currentData = data;
    currentClassName = className;

    currentSlide = 0;

    setTimeout(() => {
      updateViewportSize();
      widgetsGroup.style.transform = "translateX(0px)";
      updateButtons();
    }, 50);
  }

  nextButton.addEventListener("click", () => {
    const maxSlide = getMaxSlide();
    if (currentSlide < maxSlide) {
      scrollToSlide(currentSlide + 1);
    }
  });

  prevButton.addEventListener("click", () => {
    if (currentSlide > 0) {
      scrollToSlide(currentSlide - 1);
    }
  });

  function switchTab(activeTab, inactiveTab) {
    activeTab.style.color = "#fff";
    activeTab.style.borderBottom = "3px solid";
    inactiveTab.style.color = "var(--background-color-blur)";
    inactiveTab.style.borderBottom = "none";

    const className =
      activeTab === widgetButton24 ? "weather-widget-24" : "weather-widget-5";
    const data = activeTab === widgetButton24 ? widgetData24 : widgetData5;
    renderWidgets(data, className);
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderWidgets(widgetData24, "weather-widget-24");

    if (widgetButton24 && widgetButton5) {
      widgetButton24.addEventListener("click", () => {
        switchTab(widgetButton24, widgetButton5);
      });

      widgetButton5.addEventListener("click", () => {
        switchTab(widgetButton5, widgetButton24);
      });
    }
  });

  function createWidgetHTML(data, className) {
    return `
    <div class="${className}">
      <time datetime="${data.type}" class="weather-widget__time">${data.type}</time>
      <div class="weather-widget__icon">
        <img src="${data.icon}" alt="Weather icon" loading="lazy">
      </div>
      <p class="weather-widget__temp">${data.temp}°</p>
    </div>
  `;
  }
}
