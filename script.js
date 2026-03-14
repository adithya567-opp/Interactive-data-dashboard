const button = document.getElementById("generateUser");
const userCard = document.getElementById("userCard");

button.addEventListener("click",getUser);

async function getUser(params) {
    userCard.innerHTML = "Loading user...";
    userCard.innerHTML = '<div class="spinner"></div>';
    const response = await fetch("https://randomuser.me/api/");
    const data = await response.json();
    const user = data.results[0];
    const name = user.name.first + " " +user.name.last;
    const email = user.email;
    const country = user.location.country;
    const image = user.picture.large;
    
    userCard.innerHTML = `
      <img src="${image}" width="200" height="200">
      <h3>${name}</h3>
      <p>Email:${email}</p>
      <p>Country:${country}</p>
    `;

}


const weatherbtn = document.getElementById("searchWeather");
const weatherResult = document.getElementById("weatherResult");

weatherbtn.addEventListener("click",getWeather);

async function getWeather(){
    const cities = {
      bangalore: { lat: 12.97, lon: 77.59 },
      delhi: { lat: 28.61, lon: 77.20 },
      mumbai: { lat: 19.07, lon: 72.87 }
};
    const city = document.getElementById("cityInput").value.toLowerCase();

    if(!cities[city]){
        weatherResult.innerHTML = "City not found";
        return;
    }

    weatherResult.innerHTML = "Loading weather...";
    weatherResult.innerHTML = '<div class="spinner"></div>';

    const lat = cities[city].lat;
    const lon = cities[city].lon;

    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
    const data = await response.json();

    const temperature = data.current_weather.temperature;
    const windspeed = data.current_weather.windspeed;

    weatherResult.innerHTML = `
    <p>Temperature: ${temperature} celsius</p>
    <p>Wind Speed: ${windspeed} km/h</p>
    `;
}

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addTask");
const taskList = document.getElementById("tasklist");

addBtn.addEventListener("click",addTask);

function addTask(){
    const taskText = taskInput.value;

    if(taskText == ""){
        return;
    }

const li = document.createElement("li");
li.textContent = taskText;

const deleteBtn = document.createElement("button");
deleteBtn.textContent = "Delete";

deleteBtn.addEventListener("click",function(){
    li.remove();
});

li.addEventListener("click",function(){
    if(li.classList.contains("completed")){
    li.classList.remove("completed");
}
else{
    li.classList.add("completed");
}
});

li.appendChild(deleteBtn); 

taskList.appendChild(li);

taskInput.value = "";
}

const searchBox = document.getElementById("searchBox");
const products = document.querySelectorAll("#productList li");

searchBox.addEventListener("input", filterProducts);

function filterProducts(){
    const searchText = searchBox.value.toLowerCase();

    products.forEach(function(product){

        const productName = product.textContent.toLowerCase();

        if(productName.includes(searchText)){
            product.style.display = "list-item";
        }
        else{
            product.style.display = "none";
        }

    });
}
document.getElementById("toggleBtn").onclick = toggleMode;
function toggleMode(){
    document.body.classList.toggle("dark");
}