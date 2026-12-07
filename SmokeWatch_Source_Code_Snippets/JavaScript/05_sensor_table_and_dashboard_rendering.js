function renderSensors() {

        const tbody = document.getElementById("sensorTable");

        if (!tbody) return;

        tbody.innerHTML = sensors.map(s => `
            <tr>
                <td class="sensor-id">${s.id}</td>
                <td>${s.location}</td>
                <td class="level ${s.ppm >= threshold ? 'high' : ''}">
                    ${s.ppm} ppm
                </td>
                <td>${s.temp}°C</td>
                <td>
                    <span class="status ${s.status.toLowerCase()}">
                        ${s.status}
                    </span>
                </td>
                <td>
                    ${new Date().toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                    })}
                </td>
            </tr>
        `).join("");


        document.getElementById("sensorCount").textContent =
            sensors.length;

        document.getElementById("normalCount").textContent =
            sensors.filter(s => s.status === "Normal").length;

        document.getElementById("alertCount").textContent =
            sensors.filter(s => s.status === "Alert").length;

        document.getElementById("lastUpdated").textContent =
            new Date().toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit'
            });

    }
