async function getRoute(start, end) {
    const url =
        `https://router.project-osrm.org/route/v1/driving/` +
        `${start.lon},${start.lat};${end.lon},${end.lat}` +
        `?overview=full&geometries=geojson`;

    const res = await fetch(url);
    const data = await res.json();

    if (data.code !== "Ok") {
        throw new Error("Routing failed");
    }

    return {
        duration: data.routes[0].duration,   // seconds
        geometry: data.routes[0].geometry
    };
}
