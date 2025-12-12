document.querySelector('#search').addEventListener('submit', async (event) => {
    event.preventDefault();

    const cityName = document.querySelector('#city_name').value;

    if (!cityName){
        clearInfo();
        return showWarning('Você precisa digitar uma cidade...');
    }

    const apiKey = '7713733fa6a0bb4c5eeb5df218350ea2';
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURI(cityName)}&appid=${apiKey}&units=metric&lang=pt_br`;

    const results = await fetch(apiUrl);
    const json = await results.json();

    if (json.cod === 200){
        showInfo({
            city: json.name,
            country: json.sys.country,
            temp: json.main.temp,
            tempMax: json.main.temp_max,
            tempMin: json.main.temp_min,
            description: json.weather[0].description,
            tempIcon: json.weather[0].icon,
            windSpeed: json.wind.speed,
            humidity: json.main.humidity,
        });

    } else {
        clearInfo();
        showWarning('Não foi possível localizar...');
    }

});


function showInfo(obj){
    showWarning('');

    document.querySelector("#weather").classList.add('show');

    document.querySelector('#title').innerHTML = `${obj.city}, ${obj.country}`;
    document.querySelector('#temp_value').innerHTML = `${obj.temp.toFixed(1).toString().replace('.',',')} <sup>C°</sup>`;
    document.querySelector('#temp_description').innerHTML = `${obj.description}`;
    document.querySelector('#temp_img').setAttribute('src', `https://openweathermap.org/img/wn/${obj.tempIcon}@2x.png`);
    document.querySelector('#temp_max').innerHTML = `${obj.tempMax.toFixed(1).toString().replace('.', ',')} <sup>C°</sup>`;
    document.querySelector('#temp_min').innerHTML = `${obj.tempMin.toFixed(1).toString().replace('.', ',')} <sup>C°</sup>`;
    document.querySelector('#humidity').innerHTML = `${obj.humidity}%`;
    document.querySelector('#wind').innerHTML = `${obj.windSpeed.toFixed(1)} km/h`;
}

function clearInfo() {
    document.querySelector("#weather").classList.remove("show");

    document.querySelector("#title").innerHTML = "";
    document.querySelector("#temp_value").innerHTML = "";
    document.querySelector("#temp_description").innerHTML = "";
    document.querySelector("#temp_img").setAttribute("src", "");
    document.querySelector("#temp_max").innerHTML = "";
    document.querySelector("#temp_min").innerHTML = "";
    document.querySelector("#humidity").innerHTML = "";
    document.querySelector("#wind").innerHTML = "";

    showWarning("");
}

function showWarning(msg){
    document.querySelector('#alert').innerHTML = msg;
}
