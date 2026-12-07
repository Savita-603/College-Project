const sensors = [
        {
            id: "SD-101",
            location: "Kitchen",
            ppm: 24,
            temp: 27,
            status: "Normal"
        },
        {
            id: "SD-102",
            location: "Living Room",
            ppm: 18,
            temp: 26,
            status: "Normal"
        },
        {
            id: "SD-103",
            location: "Bedroom",
            ppm: 82,
            temp: 31,
            status: "Alert"
        },
        {
            id: "SD-104",
            location: "Hallway",
            ppm: 21,
            temp: 28,
            status: "Normal"
        }
    ];

    let alerts = [
        {
            title: "Smoke level above threshold",
            location: "Bedroom · SD-103",
            time: "Recent simulated event",
            active: true
        }
    ];

    const threshold = 70;
