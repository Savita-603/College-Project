function renderAlerts() {

        const box = document.getElementById("alertList");

        if (!box) return;

        if (!alerts.length) {

            box.innerHTML =
                '<div class="empty">No demo alerts to display.</div>';

            return;
        }

        box.innerHTML = alerts.map(a => `
            <div class="alert-item ${a.active ? '' : 'cleared'}">

                <div class="alert-symbol">
                    ${a.active ? '⚑' : '✓'}
                </div>

                <div>
                    <strong>${a.title}</strong>
                    <small>${a.location}</small>
                    <small>
                        ${a.time}${a.active ? ' · Active' : ' · Cleared'}
                    </small>
                </div>

            </div>
        `).join("");

    }

const refreshBtn = document.getElementById("refreshBtn");

    if (refreshBtn) {

        refreshBtn.addEventListener("click", function () {

            renderSensors();
            renderAlerts();

        });

    }


    // =====================================
    // 8. CLEAR ALERTS BUTTON
    // =====================================

    const clearBtn = document.getElementById("clearAlerts");

    if (clearBtn) {

        clearBtn.addEventListener("click", function () {

            alerts = [];

            renderAlerts();

        });

    }

const clearBtn = document.getElementById("clearAlerts");

    if (clearBtn) {

        clearBtn.addEventListener("click", function () {

            alerts = [];

            renderAlerts();

        });

    }
