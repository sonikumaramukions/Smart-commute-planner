let map = null;
let routeLayer = L.featureGroup();
let lastStartTime = null;

/* ================= MAP INITIALIZATION ================= */
function initMap(lat, lon) {
  if (!map) {
    map = L.map("map", {
      zoomControl: false, // disable default
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
    }).addTo(map);
    L.control
      .zoom({
        position: "bottomright",
      })
      .addTo(map);
    routeLayer.addTo(map);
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
  const stopMinutes = Number(document.getElementById("stopTime").value) || 0;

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

    routeLayer.clearLayers();
    /* ---------- 4. ROUTING ---------- */
    const routeData = await getRoute(start, end);

    L.geoJSON(routeData.geometry, {
      style: { color: "blue", weight: 5 },
    }).addTo(routeLayer);

    L.marker([start.lat, start.lon]).bindPopup("Start").addTo(routeLayer);

    L.marker([end.lat, end.lon]).bindPopup("Destination").addTo(routeLayer);

    map.fitBounds(routeLayer.getBounds());

    /* ---------- 5. TIME & DISTANCE CALCULATION ---------- */

    // Distance (meters → km) — safe fallback
    const distanceMeters =
      routeData.distance ?? routeData.routes?.[0]?.distance ?? 0;

    const distanceKm = (distanceMeters / 1000).toFixed(2);

    // Driving time from API (seconds → minutes)
    const drivingMinutes = routeData.duration / 60;

    // Total travel time (driving + stops only)
    const totalTravelMinutes = Math.ceil(drivingMinutes + stopMinutes);

    // Calculate latest possible start time
    const latestStart = new Date(
      arrivalDate.getTime() - totalTravelMinutes * 60000
    );

    // Minute-level comparison (prevents false “late”)
    const nowMinutes = Math.floor(now.getTime() / 60000);
    const latestStartMinutes = Math.floor(latestStart.getTime() / 60000);

    if (latestStartMinutes < nowMinutes) {
      const lateBy = nowMinutes - latestStartMinutes;

      document.getElementById("result").innerHTML = `
    ❌ You will be late by <b>${lateBy} minutes</b><br>
    📏 Distance: <b>${distanceKm} km</b><br>
    ⏱️ Total travel time: <b>${totalTravelMinutes} mins</b>
  `;
      lastStartTime = null;
      return;
    }

    /* ---------- 6. 24-HOUR FORMAT ---------- */
    lastStartTime =
      latestStart.getHours().toString().padStart(2, "0") +
      ":" +
      latestStart.getMinutes().toString().padStart(2, "0");

    /* ---------- 7. DISPLAY RESULT ---------- */

    // Format travel time as X hr Y mins
    const hours = Math.floor(totalTravelMinutes / 60);
    const minutes = totalTravelMinutes % 60;

    const formattedTime =
      hours > 0 ? `${hours} hr ${minutes} mins` : `${minutes} mins`;

    document.getElementById("result").innerHTML = `
  ⏱️ Travel time: <b>${formattedTime}</b><br>
  🚗 Driving: ${Math.round(drivingMinutes)} mins<br>
  🛑 Stops: ${stopMinutes} mins<br>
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
