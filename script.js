

const weatherApiUrl =
    "https://dummyjson.com/c/1941-aef5-4950-baf9";



const cityInput =
    document.getElementById("cityInput");

const searchButton =
    document.getElementById("searchButton");

const suggestions =
    document.getElementById("suggestions");

const weatherMessage =
    document.getElementById("weatherMessage");

const weatherCard =
    document.getElementById("weatherCard");

const cityName =
    document.getElementById("cityName");

const weatherIcon =
    document.getElementById("weatherIcon");

const temperature =
    document.getElementById("temperature");

const weatherCondition =
    document.getElementById("weatherCondition");

const humidity =
    document.getElementById("humidity");

const windSpeed =
    document.getElementById("windSpeed");

const precipitation =
    document.getElementById("precipitation");

const lastUpdated =
    document.getElementById("lastUpdated");

const saveCityButton =
    document.getElementById("saveCityButton");

const favoriteButton =
    document.getElementById("favoriteButton");

const unitButton =
    document.getElementById("unitButton");

const refreshButton =
    document.getElementById("refreshButton");

const clearAllButton =
    document.getElementById("clearAllButton");

const clearRecentButton =
    document.getElementById("clearRecentButton");

const savedCitiesList =
    document.getElementById("savedCitiesList");

const recentCitiesList =
    document.getElementById("recentCitiesList");

const graphSection =
    document.getElementById("graphSection");

const forecastSection =
    document.getElementById("forecastSection");

const graphLine =
    document.getElementById("graphLine");

const graphArea =
    document.getElementById("graphArea");

const graphPoints =
    document.getElementById("graphPoints");

const graphLabels =
    document.getElementById("graphLabels");

const forecastContainer =
    document.getElementById(
        "forecastContainer"
    );




let weatherCities = [];

let currentWeather = null;

let isCelsius = true;




async function loadWeatherData() {

    try {

        showMessage(
            "Loading weather data..."
        );


        const response =
            await fetch(weatherApiUrl);


        if (!response.ok) {

            throw new Error(
                "API request failed"
            );
        }


        const data =
            await response.json();



        if (
            Array.isArray(data)
        ) {

            weatherCities = data;

        } else if (
            Array.isArray(data.cities)
        ) {

            weatherCities =
                data.cities;

        } else if (
            data.city
        ) {

            weatherCities = [data];

        } else {

            throw new Error(
                "Weather data not found"
            );
        }


        weatherCities =
            weatherCities.map(
                function (city) {

                    return {

                        city:
                            city.city ||
                            city.name ||
                            "Unknown City",

                        temperature:
                            Number(
                                city.temperature ||
                                city.temp ||
                                30
                            ),

                        condition:
                            city.condition ||
                            city.weather ||
                            "Sunny",

                        humidity:
                            Number(
                                city.humidity ||
                                60
                            ),

                        windSpeed:
                            Number(
                                city.windSpeed ||
                                city.wind ||
                                10
                            ),

                        precipitation:
                            Number(
                                city.precipitation ||
                                10
                            )

                    };

                }
            );


        weatherMessage.textContent = "";


    } catch (error) {

        console.error(
            "API Error:",
            error
        );


        showMessage(
            "Unable to fetch weather information."
        );
    }
}



function searchCity(
    cityToSearch
) {

    const enteredCity =
        cityToSearch ||
        cityInput.value.trim();


    if (
        enteredCity === ""
    ) {

        showMessage(
            "Please enter a city name."
        );

        return;
    }


    const foundCity =
        weatherCities.find(
            function (city) {

                return (
                    city.city.toLowerCase() ===
                    enteredCity.toLowerCase()
                );

            }
        );


    if (!foundCity) {

        weatherCard.classList.add(
            "hidden"
        );

        graphSection.classList.add(
            "hidden"
        );

        forecastSection.classList.add(
            "hidden"
        );


        showMessage(
            "City not found. Please try another city."
        );


        currentWeather = null;

        return;
    }


    currentWeather =
        foundCity;


    displayWeather(
        foundCity
    );


    addRecentSearch(
        foundCity.city
    );


    hideSuggestions();
}




function displayWeather(
    weatherData
) {

    cityName.textContent =
        weatherData.city;


    displayTemperature(
        weatherData.temperature
    );


    weatherCondition.textContent =
        weatherData.condition;


    humidity.textContent =
        `${weatherData.humidity}%`;


    windSpeed.textContent =
        `${weatherData.windSpeed} km/h`;


    precipitation.textContent =
        `${weatherData.precipitation}%`;


    weatherIcon.textContent =
        getWeatherIcon(
            weatherData.condition
        );


    lastUpdated.textContent =
        `Last updated: ${getCurrentTime()}`;


    updateWeatherTheme(
        weatherData.condition
    );


    updateFavoriteButton(
        weatherData.city
    );


    weatherCard.classList.remove(
        "hidden"
    );


    createTemperatureGraph(
        weatherData
    );


    createForecast(
        weatherData
    );


    weatherMessage.textContent = "";
}



function getWeatherIcon(
    condition
) {

    const text =
        condition.toLowerCase();


    if (
        text.includes("storm")
    ) {

        return "⛈️";
    }


    if (
        text.includes("rain")
    ) {

        return "🌧️";
    }


    if (
        text.includes("snow")
    ) {

        return "❄️";
    }


    if (
        text.includes("cloud")
    ) {

        return "☁️";
    }


    return "☀️";
}




function updateWeatherTheme(
    condition
) {

    document.body.classList.remove(
        "sunny",
        "cloudy",
        "rainy",
        "stormy"
    );


    const text =
        condition.toLowerCase();


    if (
        text.includes("storm")
    ) {

        document.body.classList.add(
            "stormy"
        );

        return;
    }


    if (
        text.includes("rain")
    ) {

        document.body.classList.add(
            "rainy"
        );

        return;
    }


    if (
        text.includes("cloud")
    ) {

        document.body.classList.add(
            "cloudy"
        );

        return;
    }


    document.body.classList.add(
        "sunny"
    );
}




function displayTemperature(
    celsius
) {

    if (isCelsius) {

        temperature.textContent =
            `${celsius}°C`;

        unitButton.textContent =
            "🌡️ °C";

        return;
    }


    const fahrenheit =
        (
            celsius * 9 / 5
        ) + 32;


    temperature.textContent =
        `${fahrenheit.toFixed(1)}°F`;


    unitButton.textContent =
        "🌡️ °F";
}




function toggleUnit() {

    if (!currentWeather) {

        showMessage(
            "Search for a city first."
        );

        return;
    }


    isCelsius =
        !isCelsius;


    displayTemperature(
        currentWeather.temperature
    );
}




function createTemperatureGraph(
    weatherData
) {

    const base =
        Number(
            weatherData.temperature
        );


    const temperatures = [

        base,

        base - 2,

        base - 4,

        base - 5,

        base - 6,

        base - 3,

        base - 1,

        base + 1,

        base + 2

    ];


    const labels = [

        "4 PM",
        "7 PM",
        "10 PM",
        "1 AM",
        "4 AM",
        "7 AM",
        "10 AM",
        "1 PM",
        "4 PM"

    ];


    const graphWidth = 630;

    const graphHeight = 200;

    const startX = 50;

    const startY = 40;


    const minTemperature =
        Math.min(
            ...temperatures
        ) - 2;


    const maxTemperature =
        Math.max(
            ...temperatures
        ) + 2;


    const points =
        temperatures.map(
            function (
                temp,
                index
            ) {

                const x =
                    startX +
                    (
                        index *
                        (
                            graphWidth /
                            (
                                temperatures.length - 1
                            )
                        )
                    );


                const y =
                    startY +
                    graphHeight -
                    (
                        (
                            temp -
                            minTemperature
                        ) /
                        (
                            maxTemperature -
                            minTemperature
                        )
                    ) *
                    graphHeight;


                return {
                    x: x,
                    y: y,
                    temperature: temp
                };

            }
        );


    const pointString =
        points.map(
            function (point) {

                return `${point.x},${point.y}`;

            }
        ).join(" ");


    graphLine.setAttribute(
        "points",
        pointString
    );


    const areaString =
        `${startX},${startY + graphHeight} ` +
        pointString +
        ` ${startX + graphWidth},${startY + graphHeight}`;


    graphArea.setAttribute(
        "points",
        areaString
    );


    graphPoints.innerHTML = "";


    points.forEach(
        function (point) {

            const circle =
                document.createElementNS(
                    "http://www.w3.org/2000/svg",
                    "circle"
                );


            circle.setAttribute(
                "cx",
                point.x
            );


            circle.setAttribute(
                "cy",
                point.y
            );


            circle.setAttribute(
                "r",
                "6"
            );


            circle.setAttribute(
                "class",
                "graph-point"
            );


            graphPoints.appendChild(
                circle
            );

        }
    );


    graphLabels.innerHTML = "";


    labels.forEach(
        function (label) {

            const span =
                document.createElement(
                    "span"
                );


            span.textContent =
                label;


            graphLabels.appendChild(
                span
            );

        }
    );


    graphSection.classList.remove(
        "hidden"
    );
}


function createForecast(
    weatherData
) {

    forecastContainer.innerHTML = "";


    const days = [

        "Today",
        "Wed",
        "Thu",
        "Fri",
        "Sat",
        "Sun",
        "Mon"

    ];


    const baseTemperature =
        Number(
            weatherData.temperature
        );


    for (
        let i = 0;
        i < 7;
        i++
    ) {

        const forecastCard =
            document.createElement(
                "div"
            );


        forecastCard.className =
            "forecast-card";


        const temperatureVariation =
            (
                i % 3
            ) - 1;


        const dayTemperature =
            baseTemperature +
            temperatureVariation;


        const condition =
            getForecastCondition(
                weatherData.condition,
                i
            );


        const icon =
            getWeatherIcon(
                condition
            );


        forecastCard.innerHTML = `

            <div class="forecast-day">
                ${days[i]}
            </div>

            <div class="forecast-icon">
                ${icon}
            </div>

            <div class="forecast-temperature">
                ${dayTemperature}°C
            </div>

            <div class="forecast-condition">
                ${condition}
            </div>

        `;


        forecastContainer.appendChild(
            forecastCard
        );
    }


    forecastSection.classList.remove(
        "hidden"
    );
}




function getForecastCondition(
    currentCondition,
    index
) {

    const text =
        currentCondition.toLowerCase();


    if (
        text.includes("rain")
    ) {

        if (
            index % 3 === 0
        ) {

            return "Rainy";
        }

        return "Cloudy";
    }


    if (
        text.includes("cloud")
    ) {

        if (
            index % 3 === 0
        ) {

            return "Sunny";
        }

        return "Cloudy";
    }


    if (
        text.includes("storm")
    ) {

        return index % 2 === 0
            ? "Stormy"
            : "Rainy";
    }


    if (
        index % 3 === 0
    ) {

        return "Cloudy";
    }


    return "Sunny";
}




function saveCity() {

    if (!currentWeather) {

        showMessage(
            "Search for a city first."
        );

        return;
    }


    const savedCities =
        getSavedCities();


    const alreadySaved =
        savedCities.some(
            function (city) {

                return (
                    city.city.toLowerCase() ===
                    currentWeather.city.toLowerCase()
                );

            }
        );


    if (alreadySaved) {

        showMessage(
            "This city is already saved."
        );

        return;
    }


    const newCity = {

        id: Date.now(),

        city:
            currentWeather.city,

        temperature:
            currentWeather.temperature,

        condition:
            currentWeather.condition,

        humidity:
            currentWeather.humidity,

        windSpeed:
            currentWeather.windSpeed,

        precipitation:
            currentWeather.precipitation,

        favorite: false

    };


    savedCities.push(
        newCity
    );


    saveSavedCities(
        savedCities
    );


    showMessage(
        "City saved successfully."
    );


    displaySavedCities();
}


function getSavedCities() {

    const saved =
        localStorage.getItem(
            "savedCities"
        );


    if (!saved) {

        return [];
    }


    return JSON.parse(
        saved
    );
}




function saveSavedCities(
    savedCities
) {

    localStorage.setItem(
        "savedCities",
        JSON.stringify(
            savedCities
        )
    );
}




function displaySavedCities() {

    const savedCities =
        getSavedCities();


    savedCitiesList.innerHTML = "";


    if (
        savedCities.length === 0
    ) {

        savedCitiesList.innerHTML =
            "<p>No saved cities yet.</p>";

        return;
    }


    savedCities.forEach(
        function (city) {

            const cityItem =
                document.createElement(
                    "div"
                );


            cityItem.className =
                "city-item";


            const favorite =
                city.favorite
                    ? "⭐"
                    : "";


            cityItem.innerHTML = `

                <div class="city-information">

                    <strong>
                        ${city.city}
                        ${favorite}
                    </strong>

                    <br>

                    <small>

                        🌡️
                        ${city.temperature}°C

                        -

                        ${city.condition}

                        <br>

                        💧
                        Humidity:
                        ${city.humidity}%

                        <br>

                        💨
                        Wind:
                        ${city.windSpeed} km/h

                        <br>

                        🌧️
                        Rain:
                        ${city.precipitation}%

                    </small>

                </div>


                <div class="city-actions">

                    <button
                        class="edit-button"
                        onclick="editCity(${city.id})"
                    >
                        ✏️ Edit
                    </button>


                    <button
                        class="delete-button"
                        onclick="deleteCity(${city.id})"
                    >
                        🗑️ Delete
                    </button>

                </div>

            `;


            savedCitiesList.appendChild(
                cityItem
            );
        }
    );
}



function editCity(cityId) {

    const savedCities =
        getSavedCities();


    const city =
        savedCities.find(
            function (item) {

                return item.id === cityId;

            }
        );


    if (!city) {

        return;
    }


    const newName =
        prompt(
            "Enter city name:",
            city.city
        );


    if (
        newName === null
    ) {

        return;
    }


    const cleanedName =
        newName.trim();


    if (
        cleanedName === ""
    ) {

        alert(
            "City name cannot be empty."
        );

        return;
    }


    const newWeather =
        weatherCities.find(
            function (item) {

                return (
                    item.city.toLowerCase() ===
                    cleanedName.toLowerCase()
                );

            }
        );


    if (!newWeather) {

        alert(
            "City is not available in the API data."
        );

        return;
    }


    city.city =
        newWeather.city;

    city.temperature =
        newWeather.temperature;

    city.condition =
        newWeather.condition;

    city.humidity =
        newWeather.humidity;

    city.windSpeed =
        newWeather.windSpeed;

    city.precipitation =
        newWeather.precipitation;


    saveSavedCities(
        savedCities
    );


    displaySavedCities();


    showMessage(
        "City updated successfully."
    );
}




function deleteCity(cityId) {

    const confirmed =
        confirm(
            "Are you sure you want to delete this city?"
        );


    if (!confirmed) {

        return;
    }


    const savedCities =
        getSavedCities();


    const remainingCities =
        savedCities.filter(
            function (city) {

                return city.id !== cityId;

            }
        );


    saveSavedCities(
        remainingCities
    );


    displaySavedCities();


    showMessage(
        "City deleted successfully."
    );
}



function toggleFavorite() {

    if (!currentWeather) {

        return;
    }


    const savedCities =
        getSavedCities();


    const city =
        savedCities.find(
            function (item) {

                return (
                    item.city.toLowerCase() ===
                    currentWeather.city.toLowerCase()
                );

            }
        );


    if (!city) {

        showMessage(
            "Save the city first."
        );

        return;
    }


    city.favorite =
        !city.favorite;


    saveSavedCities(
        savedCities
    );


    updateFavoriteButton(
        currentWeather.city
    );


    displaySavedCities();
}




function updateFavoriteButton(
    cityNameText
) {

    const savedCities =
        getSavedCities();


    const city =
        savedCities.find(
            function (item) {

                return (
                    item.city.toLowerCase() ===
                    cityNameText.toLowerCase()
                );

            }
        );


    if (
        city &&
        city.favorite
    ) {

        favoriteButton.textContent =
            "⭐";

    } else {

        favoriteButton.textContent =
            "☆";
    }
}




function getRecentSearches() {

    const recent =
        localStorage.getItem(
            "recentSearches"
        );


    if (!recent) {

        return [];
    }


    return JSON.parse(
        recent
    );
}




function addRecentSearch(
    city
) {

    let recent =
        getRecentSearches();


    recent =
        recent.filter(
            function (item) {

                return (
                    item.toLowerCase() !==
                    city.toLowerCase()
                );

            }
        );


    recent.unshift(
        city
    );


    recent =
        recent.slice(
            0,
            5
        );


    localStorage.setItem(
        "recentSearches",
        JSON.stringify(
            recent
        )
    );


    displayRecentSearches();
}


function displayRecentSearches() {

    const recent =
        getRecentSearches();


    recentCitiesList.innerHTML = "";


    if (
        recent.length === 0
    ) {

        recentCitiesList.innerHTML =
            "<p>No recent searches.</p>";

        return;
    }


    recent.forEach(
        function (city) {

            const button =
                document.createElement(
                    "button"
                );


            button.className =
                "small-button";


            button.textContent =
                city;


            button.onclick =
                function () {

                    cityInput.value =
                        city;

                    searchCity(
                        city
                    );

                };


            recentCitiesList.appendChild(
                button
            );
        }
    );
}




function clearRecentSearches() {

    localStorage.removeItem(
        "recentSearches"
    );


    displayRecentSearches();
}




function clearAllSavedCities() {

    const savedCities =
        getSavedCities();


    if (
        savedCities.length === 0
    ) {

        showMessage(
            "No saved cities to delete."
        );

        return;
    }


    const confirmed =
        confirm(
            "Delete all saved cities?"
        );


    if (!confirmed) {

        return;
    }


    localStorage.removeItem(
        "savedCities"
    );


    displaySavedCities();


    favoriteButton.textContent =
        "☆";


    showMessage(
        "All cities deleted."
    );
}




function showSuggestions() {

    const text =
        cityInput.value
            .trim()
            .toLowerCase();


    suggestions.innerHTML = "";


    if (
        text === ""
    ) {

        hideSuggestions();

        return;
    }


    const matches =
        weatherCities.filter(
            function (city) {

                return city.city
                    .toLowerCase()
                    .includes(text);

            }
        ).slice(0, 5);


    if (
        matches.length === 0
    ) {

        hideSuggestions();

        return;
    }


    matches.forEach(
        function (city) {

            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "suggestion-item";


            item.textContent =
                city.city;


            item.onclick =
                function () {

                    cityInput.value =
                        city.city;

                    searchCity(
                        city.city
                    );

                };


            suggestions.appendChild(
                item
            );
        }
    );


    suggestions.classList.remove(
        "hidden"
    );
}



function hideSuggestions() {

    suggestions.classList.add(
        "hidden"
    );
}




async function refreshWeather() {

    if (!currentWeather) {

        showMessage(
            "Search for a city first."
        );

        return;
    }


    const city =
        currentWeather.city;


    await loadWeatherData();


    searchCity(
        city
    );
}




function getCurrentTime() {

    return new Date().toLocaleTimeString(
        [],
        {
            hour: "2-digit",
            minute: "2-digit"
        }
    );
}




function showMessage(
    message
) {

    weatherMessage.textContent =
        message;
}




searchButton.addEventListener(
    "click",
    function () {

        searchCity();

    }
);


cityInput.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Enter"
        ) {

            searchCity();

        }

    }
);


cityInput.addEventListener(
    "input",
    showSuggestions
);


unitButton.addEventListener(
    "click",
    toggleUnit
);


refreshButton.addEventListener(
    "click",
    refreshWeather
);


saveCityButton.addEventListener(
    "click",
    saveCity
);


favoriteButton.addEventListener(
    "click",
    toggleFavorite
);


clearAllButton.addEventListener(
    "click",
    clearAllSavedCities
);


clearRecentButton.addEventListener(
    "click",
    clearRecentSearches
);


document.addEventListener(
    "click",
    function (event) {

        if (
            !event.target.closest(
                ".search-wrapper"
            )
        ) {

            hideSuggestions();

        }

    }
);




async function initializeApplication() {

    await loadWeatherData();

    displaySavedCities();

    displayRecentSearches();
}


initializeApplication();