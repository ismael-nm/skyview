document.addEventListener("DOMContentLoaded", function () {
    const menu = document.getElementById("timezone-menu");
    const addTimezoneBtn = document.getElementById("add-timezone");
    const timezoneInput = document.getElementById("timezone-input");
    const timezoneList = document.getElementById("timezone-list");
    const addClockBtn = document.getElementById("add-clock");
    const menuMessage = document.getElementById("timezone-message");
    const timeContainer = document.querySelector(".time-container");
    const removeClockBtn = document.getElementById("remove-clock");

    const timezones = moment.tz.names();

    // Lets people type "new york" or "tokyo" as well as "America/New_York".
    function normalize(text) {
        return text.trim().toLowerCase().replace(/\s+/g, "_");
    }

    function showMessage(text) {
        menuMessage.textContent = text;
    }

    function openMenu() {
        menu.style.display = "block";
        timezoneInput.focus();
    }

    function closeMenu() {
        menu.style.display = "none";
        timezoneInput.value = "";
        timezoneList.innerHTML = "";
        showMessage("");
    }

    addTimezoneBtn.addEventListener("click", function () {
        if (menu.style.display === "block") {
            closeMenu();
        } else {
            openMenu();
        }
    });

    function updateTimezoneList(filter = "") {
        timezoneList.innerHTML = "";
        const query = normalize(filter);
        if (!query) return;

        timezones
            .filter(zone => zone.toLowerCase().includes(query))
            .slice(0, 10)
            .forEach(zone => {
                const option = document.createElement("li");
                option.textContent = zone;
                option.classList.add("timezone-option");
                option.addEventListener("click", function () {
                    timezoneInput.value = zone;
                    timezoneList.innerHTML = "";
                    timezoneInput.focus();
                });
                timezoneList.appendChild(option);
            });
    }

    timezoneInput.addEventListener("input", function () {
        showMessage("");
        updateTimezoneList(timezoneInput.value);
    });

    // Finds the timezone the person meant: an exact name ("Asia/Tokyo"),
    // or just the city ("tokyo", "new york").
    function resolveTimezone(text) {
        const query = normalize(text);
        if (!query) return null;
        return (
            timezones.find(zone => zone.toLowerCase() === query) ||
            timezones.find(zone => zone.toLowerCase().split("/").pop() === query) ||
            null
        );
    }

    function addClock() {
        const zone = resolveTimezone(timezoneInput.value);
        if (!zone) {
            showMessage("Pick a timezone from the list.");
            return;
        }

        const alreadyShown = Array.from(timeContainer.querySelectorAll("time-zone-clock"))
            .some(clock => clock.getAttribute("timezone") === zone);
        if (alreadyShown) {
            showMessage("That timezone is already on screen.");
            return;
        }

        const clockElement = document.createElement("time-zone-clock");
        clockElement.setAttribute("timezone", zone);
        timeContainer.appendChild(clockElement);
        sortClocks();
        closeMenu();
    }

    addClockBtn.addEventListener("click", addClock);
    timezoneInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            addClock();
        } else if (event.key === "Escape") {
            closeMenu();
        }
    });

    // Orders clocks from earliest to latest local time.
    function sortClocks() {
        const clocks = Array.from(timeContainer.querySelectorAll("time-zone-clock"));
        clocks.sort((a, b) =>
            moment().tz(a.getAttribute("timezone")).utcOffset() -
            moment().tz(b.getAttribute("timezone")).utcOffset()
        );
        clocks.forEach(clock => timeContainer.appendChild(clock));
    }

    // Removes the clock at the end of the row (the latest local time).
    removeClockBtn.addEventListener("click", function () {
        const clocks = timeContainer.querySelectorAll("time-zone-clock");
        if (clocks.length > 0) {
            clocks[clocks.length - 1].remove();
        }
    });
});
