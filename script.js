
const planets = {
    Mercury: {
        description: "Mercury is the smallest planet and the closest planet to the Sun.",
        distance: "57.9 million km",
        diameter: "4,879 km",
        day: "58.6 Earth days",
        year: "88 Earth days"
    },

    Venus: {
        description: "Venus is the hottest planet in our solar system.",
        distance: "108.2 million km",
        diameter: "12,104 km",
        day: "243 Earth days",
        year: "225 Earth days"
    },

    Earth: {
        description: "Earth is our home planet and the only known planet with life.",
        distance: "149.6 million km",
        diameter: "12,742 km",
        day: "24 hours",
        year: "365.25 days"
    },

    Mars: {
        description: "Mars is known as the Red Planet because of its reddish surface.",
        distance: "227.9 million km",
        diameter: "6,779 km",
        day: "24.6 hours",
        year: "687 Earth days"
    },

    Jupiter: {
        description: "Jupiter is the largest planet in our solar system.",
        distance: "778.5 million km",
        diameter: "139,820 km",
        day: "9.9 hours",
        year: "11.86 Earth years"
    },

    Saturn: {
        description: "Saturn is famous for its beautiful and large ring system.",
        distance: "1.43 billion km",
        diameter: "116,460 km",
        day: "10.7 hours",
        year: "29.4 Earth years"
    },

    Uranus: {
        description: "Uranus is an ice giant that rotates almost on its side.",
        distance: "2.87 billion km",
        diameter: "50,724 km",
        day: "17.2 hours",
        year: "84 Earth years"
    },

    Neptune: {
        description: "Neptune is the farthest planet from the Sun and has very strong winds.",
        distance: "4.50 billion km",
        diameter: "49,244 km",
        day: "16.1 hours",
        year: "165 Earth years"
    }
};

const planetElements = document.querySelectorAll(".planet");

planetElements.forEach(planet => {

    planet.addEventListener("click", () => {

        const name = planet.dataset.planet;
        const data = planets[name];

        document.getElementById("planetName").textContent = name;
        document.getElementById("planetDescription").textContent = data.description;

        document.getElementById("planetDistance").textContent =
            "Distance from Sun: " + data.distance;

        document.getElementById("planetDiameter").textContent =
            "Diameter: " + data.diameter;

        document.getElementById("planetDay").textContent =
            "Day Length: " + data.day;

        document.getElementById("planetYear").textContent =
            "Orbital Period: " + data.year;

    });

});

const orbits = document.querySelectorAll(".orbit");

const pauseBtn = document.getElementById("pauseBtn");
const resumeBtn = document.getElementById("resumeBtn");
const speed = document.getElementById("speed");
const speedValue = document.getElementById("speedValue");

pauseBtn.addEventListener("click", () => {

    orbits.forEach(orbit => {
        orbit.style.animationPlayState = "paused";
    });

});

resumeBtn.addEventListener("click", () => {

    orbits.forEach(orbit => {
        orbit.style.animationPlayState = "running";
    });

});

speed.addEventListener("input", () => {

    const value = Number(speed.value);

    speedValue.textContent = value + "x";

    orbits.forEach(orbit => {

        const duration = parseFloat(
            getComputedStyle(orbit).animationDuration
        );

        orbit.style.animationDuration =
            (duration / value) + "s";

    });

});
