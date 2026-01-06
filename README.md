🚦 Smart Commute Planner

A web-based smart travel planning application that calculates the exact start time a user must leave to reach their destination on time, considering road distance, breaks, and future schedules, using 100% open-source technologies.

📌 Problem Statement

In daily life, people often:

Underestimate travel time

Forget to account for breaks (lunch, tea, meetings)

Leave too late and reach destinations late

Most navigation apps show current traffic, but they do not:

Plan for future dates

Add custom stop durations

Warn users before they become late

💡 Solution

Smart Commute Planner solves this by:

Calculating real road travel time

Allowing users to add stop/break duration

Suggesting the latest safe start time

Showing the complete route on a map

Warning users if they will be late

Using strict 24-hour time format

Using open-source APIs only

✨ Key Features

📍 Location-based routing

🛣️ Real road distance calculation

🕒 24-hour time format

⏳ Future date & time planning

🛑 Stop / break time support

🚨 Late arrival warning

🗺️ Route visualization on map

🌍 Cross-country detection (flight/sea suggestion)

🔔 Daily reminder (browser-based)

💯 Fully open-source (no paid APIs)

🧰 Tech Stack
Frontend

HTML5

CSS3

JavaScript (Vanilla JS)

Maps & Routing

OpenStreetMap

OSRM (Open Source Routing Machine)

Leaflet.js

Browser Features

LocalStorage

Web Notifications API

📁 Project Structure
smart-commute-planner/
│
├── index.html
├── style.css
├── README.md
└── js/
    ├── geo.js        # Geocoding & country detection
    ├── routing.js    # Route & distance calculation
    ├── timeUtils.js  # Time formatting & logic
    └── main.js       # Main application logic

⚙️ How It Works

User enters:

Start location

Destination

Arrival date & time

Stop / break duration (minutes)

The system:

Converts place names into coordinates

Calculates road distance using OSRM

Adds stop time to travel duration

Calculates the latest safe start time

Output:

Displays travel time (in hours)

Shows recommended start time

Warns if the user will be late

Displays the route on an interactive map

🧠 Core Logic (Simplified)
Total Travel Time =
  Road Travel Time
+ Stop / Break Time

Start Time =
  Arrival Time − Total Travel Time


If calculated start time is before current time:

The app warns the user that they will be late.

🌍 Cross-Country Handling

If the start and destination are in different countries:

Road routing is skipped

The app suggests:

“Please travel by flight or sea”

🗺️ Map Visualization

Uses Leaflet.js

OpenStreetMap tiles

Displays:

Start marker

Destination marker

Full route polyline

🕓 Time Format

Entire application uses 24-hour format

Prevents AM/PM confusion

Ensures accurate time calculations

🔔 Reminder Feature

Users can save their calculated start time

Stored using localStorage

Browser notifications can remind users daily

(No backend required)

🧪 Sample Test Case
Start: Hyderabad
Destination: Vizag
Arrival: 14 Jan 2026, 14:30
Stops: 25 minutes


Output:

Travel time: 7.93 hours
Stops included: 25 mins
Start by: 06:09 on Wed Jan 14 2026

🎓 Academic Use

This project is suitable for:

Mini Project

Major Project foundation

Viva / Practical exams

Portfolio & resume

Hackathons & prototypes

🔮 Future Enhancements

Multiple dynamic stops

Public transport integration

Flight & train recommendations

Mobile app (PWA)

User accounts & cloud reminders

Live traffic prediction (ML-based)

📜 License

This project is open-source and free to use for educational purposes.
