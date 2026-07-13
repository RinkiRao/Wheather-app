async function search() {
    let a = document.getElementById("city").value;

    const key = "78011fc2c8d3d7fe560cf1a6f4696158";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${a}&appid=${key}`;

    let res = await fetch(url);
    let data = await res.json();
console.log(data);
    document.querySelector(".box h3").innerHTML =
        `Temp: ${(data.main.temp - 273.15).toFixed(1)}°C`;

    document.querySelector(".box h4").innerHTML =
        data.name;

    document.getElementById("humidity").innerHTML =
        data.main.humidity;
}