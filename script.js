const apikey = "39b858a1128d6bb37c2ac4eb478e0551";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");

async function checkWeather(city){
    const response = await fetch(apiUrl+city+`&appid=$(apiKey)`);
    var data = await response.json();

    console.log(data);

    document.querySelector(".city").innerHtml = data.name;
    document.querySelector(".temp").innerHtml = Math.round(data.main.temp)+"°C";
    document.querySelector(".humidity").innerHtml = data.mine.humidity+"%";
    document.querySelector(".wind").innerHtml = data.wind.speed+"km/h";

}
searchBtn.addEventListener("click", ()=>{
    checkWeather(searchBox.value);
})
