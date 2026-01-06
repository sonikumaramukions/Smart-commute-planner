let map = null;
let routeLayer = null;
let lastStartTime = null;

/* ================= MAP INITIALIZATION ================= */
function initMap(lat, lon) {
    if (!map) {
        map = L.map("map");

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: "© OpenStreetMap contributors",
        }).addTo(map);
    }

    map.setView([lat, lon], 7);

    // Fix for map not rendering properly
    setTimeout(() => {
        map.invalidateSize();
    }, 200);
}

/* ================= MAIN CALCULATION ================= */
async function calculateTime() {
    const startInput = document.getElementById("start").value.trim();
    const destInput = document.getElementById("destination").value.trim();
    const arrivalInput = document.getElementById("arrivalDateTime").value;
    const stopMinutes = parseInt(
        document.getElementById("stopTime").value || 0
    );

    if (!startInput || !destInput || !arrivalInput) {
        alert("Please fill all fields");
        return;
    }

    const arrivalDate = new Date(arrivalInput);
    const now = new Date();

    if (arrivalDate <= now) {
        alert("Arrival time must be in the future");
        return;
    }

    try {
        /* ---------- 1. GEOCODING ---------- */
        const start = await geocode(startInput);
        const end = await geocode(destInput);

        /* ---------- 2. CROSS-COUNTRY CHECK ---------- */
        if (start.country !== end.country) {
            document.getElementById("result").innerHTML = `
        ✈️ <b>This route crosses countries.</b><br>
        Please travel by flight or sea.
      `;
            lastStartTime = null;
            return;
        }

        /* ---------- 3. MAP INIT ---------- */
        initMap(start.lat, start.lon);

        if (routeLayer) {
            map.removeLayer(routeLayer);
        }

        /* ---------- 4. ROUTING ---------- */
        const routeData = await getRoute(start, end);

        routeLayer = L.geoJSON(routeData.geometry, {
            style: { color: "blue", weight: 5 },
        }).addTo(map);

        L.marker([start.lat, start.lon]).addTo(map).bindPopup("Start");
        L.marker([end.lat, end.lon]).addTo(map).bindPopup("Destination");

        map.fitBounds(routeLayer.getBounds());

        /* ---------- 5. TIME CALCULATION ---------- */
        const drivingMinutes = Math.ceil(routeData.duration / 60);
        const totalTravelMinutes = drivingMinutes + stopMinutes;

        const latestStart = new Date(
            arrivalDate.getTime() - totalTravelMinutes * 60000
        );

        if (latestStart < now) {
            const lateBy = Math.ceil((now - latestStart) / 60000);

            document.getElementById("result").innerHTML = `
        ❌ You will be late by <b>${lateBy} minutes</b><br>
        ⏱️ Total travel time: <b>${(totalTravelMinutes / 60).toFixed(
                2
            )} hours</b>
      `;
            lastStartTime = null;
            return;
        }

        /* ---------- 6. 24-HOUR FORMAT ---------- */
        lastStartTime =
            latestStart.getHours().toString().padStart(2, "0") +
            ":" +
            latestStart.getMinutes().toString().padStart(2, "0");

        document.getElementById("result").innerHTML = `
      ✅ ⏱️ Travel time: <b>${(totalTravelMinutes / 60).toFixed(
            2
        )} hours</b><br>
      🛑 Stops included: ${stopMinutes} mins<br>
      🚀 ${formatStartMessage(latestStart)}
    `;
    } catch (error) {
        console.error(error);
        alert("Route or map failed to load. Please try again.");
    }
}

/* ================= SAVE REMINDER ================= */
function saveSchedule() {
    if (!lastStartTime) {
        alert("Cannot save reminder. Calculation invalid.");
        return;
    }

    localStorage.setItem("startTime", lastStartTime);

    Notification.requestPermission().then((permission) => {
        if (permission === "granted") {
            alert("Daily reminder saved successfully!");
        }
    });
}
