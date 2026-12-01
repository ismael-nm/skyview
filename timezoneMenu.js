document.addEventListener("DOMContentLoaded", function () {
    const menu = document.getElementById("timezone-menu");
    const addTimezoneBtn = document.getElementById("add-timezone");
    const timezoneInput = document.getElementById("timezone-input");
    const timezoneList = document.getElementById("timezone-list");
    const addClockBtn = document.getElementById("add-clock");
    const timeContainer = document.querySelector(".time-container");
    const removeClockBtn = document.getElementById("remove-clock");

    addTimezoneBtn.addEventListener("click", function () {
        menu.style.display = menu.style.display === "block" ? "none" : "block";
    });

    // list 
    const timezones = moment.tz.names();
    function updateTimezoneList(filter = "") {
        timezoneList.innerHTML = ""; // Clear existing options
        const filteredTimezones = timezones.filter(zone => 
            zone.toLowerCase().includes(filter.toLowerCase())
        ).slice(0, 10); //

        filteredTimezones.forEach(zone => {
            let option = document.createElement("li");
            option.textContent = zone;
            option.classList.add("timezone-option");
            option.addEventListener("click", function () {
                timezoneInput.value = zone; //
                timezoneList.innerHTML = ""; // Hide options
            });
            timezoneList.appendChild(option);
        });
    }

    // suggestions for the menu
    timezoneInput.addEventListener("input", function () {
        updateTimezoneList(timezoneInput.value);
    });

    // everything to add new timezone div //scary stuff
    addClockBtn.addEventListener("click", function () {
        const selectedZone = timezoneInput.value;
        if (timezones.includes(selectedZone)) {
            let clockElement = document.createElement("time-zone-clock");
            clockElement.setAttribute("timezone", selectedZone);

            timeContainer.appendChild(clockElement);

            sortClocks(); 
        } else {
            alert("Please select a valid timezone.");
        }
    });
        
    //sorting time function
    function sortClocks() {
        let clocks = Array.from(timeContainer.querySelectorAll("time-zone-clock")); 
        clocks.sort((a, b) => {
            let timeA = moment().tz(a.getAttribute("timezone")).format("YYYYMMDDHHmm");
            let timeB = moment().tz(b.getAttribute("timezone")).format("YYYYMMDDHHmm");
            return timeA.localeCompare(timeB);
        });
        clocks.forEach(clock => timeContainer.appendChild(clock));
    }

    removeClockBtn.addEventListener("click", function () {
        const lastClockElement = timeContainer.lastElementChild;
        if (lastClockElement) {
            timeContainer.removeChild(lastClockElement);
        } else {
            alert("No clocks to remove.");
        }
    });
    
});