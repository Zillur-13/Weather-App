
const btnClick = () =>{
   let cityInput = document.querySelector('#cityInput').value
   let apiKey = '4023a2c71c7c8859ebf45127cd513158'
   let api = `https://api.openweathermap.org/data/2.5/weather?q=${cityInput}&appid=${apiKey}`
   
   fetch(api)
   .then(res => res.json())
   .then(data =>{

     let weatherInfo = document.querySelector('#weatherInfo')
     let description = data.weather[0].description
     let temp = (data.main.temp - 273.15).toFixed(2);

     let humidity = data.main.humidity
     let speed = data.wind.speed
     let country = data.sys.country

    weatherInfo.innerHTML = `
    <h2>Description : ${description}</h2>
    <h2>Temperature : ${temp} °C</h2>
    <h2>Humidity : ${humidity} %</h2>
    <h2>Wind Speed : ${speed} m/s</h2> 
    <h2>Country : ${country}</h2>
    `

   })

  }

  console.log(true);
  