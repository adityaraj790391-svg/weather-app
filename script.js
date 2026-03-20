
        const API_KEY = "03c3d9e514cbb4b402100a6d028f7d1d";
        //    const API_KEY = "af9f63c59a649f27d602b96a43d0bd14";

        const weatherBox = document.getElementById("weather");
        const historyBox = document.getElementById("history");

        /* ---------- WEATHER FETCH ---------- */
        async function getWeather(city) {

            // small delay for smoother UI
            // await new Promise(r => setTimeout(r, 500));

            const res = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
            );
            if (!res.ok) {
                alert("city not found");
                throw new Error("City not found");
            }
            const data = await res.json();
            return data;
        }

         /* ---------- BUTTON CLICK ---------- */
        document.getElementById("searchBtn").onclick = () => {
            const city = cityInput.value.trim();
            if (city) {
                search(city);
            }
        };

        /* ---------- UI RENDER ---------- */
        function renderWeather(d) {
            weatherBox.innerHTML = `
        <div class="weather-item"><label>City</label><span>${d.name}, ${d.sys.country}</span></div>
        <div class="weather-item"><label>Temperature</label><span>${d.main.temp} °C</span></div>
        <div class="weather-item"><label>Weather</label><span>${d.weather[0].main}</span></div>
        <div class="weather-item"><label>Humidity</label><span>${d.main.humidity}%</span></div>
        <div class="weather-item"><label>Wind Speed</label><span>${d.wind.speed} m/s</span></div>
    `;
        }

        /* ---------- SAVE SEARCH HISTORY ---------- */
        function saveHistory(city) {
            
        }

        /* ---------- SHOW HISTORY ---------- */
        function showHistory() {
           
        }

        /* ---------- SEARCH FUNCTION ---------- */
        async function search(city) {
            weatherBox.innerHTML = "";
            try {
                const data = await getWeather(city);
                renderWeather(data);
                saveHistory(data.name); 
            } catch (error) {
                weatherBox.innerHTML = `<p style="color:red">${error.message}</p>`;
            }
        }
       
        /* ---------- ENTER KEY SEARCH ---------- */
        cityInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                const city = cityInput.value.trim();
                if (city) {
                    search(city);
                }
            }
        });
        /* ---------- INITIAL LOAD ---------- */
        showHistory();



    // Set your MapTiler API key
    maptilersdk.config.apiKey = "58M2CyA4xXH6lvJ0CTn5";

    // Initialize map
    const map = new maptilersdk.Map({
      container: "map",
      style: maptilersdk.MapStyle.STREETS,
      center: [78.9629, 20.5937], // Default: India [lng, lat]
      zoom: 4,
    });

    let marker = null;

    // Search location using MapTiler Geocoding API
    async function searchLocation() {
      const input = document.getElementById("location-input").value.trim();
      if (!input) return alert("Please enter a location!");

      try {
        const res = await fetch(
          `https://api.maptiler.com/geocoding/${encodeURIComponent(input)}.json?key=58M2CyA4xXH6lvJ0CTn5`
        );
        const data = await res.json();

        if (!data.features || data.features.length === 0) {
          alert("Location not found!");
          return;
        }

        const [lng, lat] = data.features[0].center;
        const placeName = data.features[0].place_name;

        // Fly to location
        map.flyTo({ center: [lng, lat], zoom: 12 });

        // Remove old marker
        if (marker) marker.remove();

        // Add new marker
        marker = new maptilersdk.Marker({ color: "#4285f4" })
          .setLngLat([lng, lat])
          .setPopup(new maptilersdk.Popup().setHTML(`<p>${placeName}</p>`))
          .addTo(map);

        marker.togglePopup();

      } catch (err) {
        alert("Error fetching location: " + err.message);
      }
    }

    // Enter key support
    document.getElementById("location-input").addEventListener("keypress", (e) => {
      if (e.key === "Enter") searchLocation();
    });