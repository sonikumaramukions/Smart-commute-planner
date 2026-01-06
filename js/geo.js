async function geocode(place) {
    const url =
        `https://nominatim.openstreetmap.org/search?` +
        `format=json&addressdetails=1&limit=1&q=${encodeURIComponent(place)}`;

    const res = await fetch(url);
    const data = await res.json();

    if (!data.length) {
        throw new Error("Location not found");
    }

    return {
        lat: parseFloat(data[0].lat),
        lon: parseFloat(data[0].lon),
        country: data[0].address.country
    };
}
