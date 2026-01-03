console.log("Sidebar loaded successfully!"); 
const menuToggle = document.createElement('div');
menuToggle.textContent = '☰';
menuToggle.classList.add('menu-toggle');
document.querySelector('.main-content').prepend(menuToggle);

const sidebar = document.querySelector('.sidebar');

function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("active");
}


// ----------------------
// Register
// ----------------------
document.getElementById("registerForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const body = {
        username: document.getElementById("reg_username").value,
        email: document.getElementById("reg_email").value,
        password: document.getElementById("reg_password").value
    };

    const res = await fetch("http://127.0.0.1:8000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
    });

    const data = await res.json();
    console.log("Register response:", data);
    alert("Registered successfully!");
});

// ----------------------
// Login
// ----------------------
document.getElementById("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const body = {
        identifier: document.getElementById("log_identifier").value,
        password: document.getElementById("log_password").value
    };

    const res = await fetch("http://127.0.0.1:8000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
    });

    const data = await res.json();
    console.log("Login response:", data);

    if (res.ok) {
        alert("Logged in as " + data.user.username);
    } else {
        alert("Login failed: " + data.detail);
    }
}); 

document.getElementById("fetchBtn").addEventListener("click", () => {
    fetch("http://backend:8000/api/hello")  // "backend" = service name in Docker Compose
        .then(res => res.json())
        .then(data => {
            document.getElementById("output").textContent = JSON.stringify(data, null, 2);
        })
        .catch(err => console.error(err));
}); 





const apiKey = '8da394d8c9996eead3d9cdc7f6e4b350'; // Replace with your OpenWeatherMap API key

async function getWeather() {
    const city = document.getElementById('cityInput').value;
    const weatherDiv = document.getElementById('weather');

    if (!city) {
        weatherDiv.innerHTML = "Please enter a city.";
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('City not found');
        }
        const data = await response.json();

        weatherDiv.innerHTML = `
            <h2>${data.name}, ${data.sys.country}</h2>
            <p>Temperature: ${data.main.temp}°C</p>
            <p>Weather: ${data.weather[0].description}</p>
            <p>Humidity: ${data.main.humidity}%</p>
        `;
    } catch (error) {
        weatherDiv.innerHTML = error.message;
    }
} 


fetch("http://127.0.0.1:8000/calculate", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(data)
}); 
