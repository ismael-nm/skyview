document.addEventListener("DOMContentLoaded", function () {
    const header = document.querySelector(".header");
    const toggleButton = document.getElementById("toggle-header");
    const overlay = document.getElementById("info-overlay");
    const infoButton = document.getElementById("toggle-overlay");

    toggleButton.addEventListener("click", function () {
        header.classList.toggle("header-hidden");
    });

    // The info overlay shows on first load; click anywhere to close it.
    function showOverlay() {
        overlay.style.display = "block";
    }
    function hideOverlay() {
        overlay.style.display = "none";
    }

    infoButton.addEventListener("click", showOverlay);
    overlay.addEventListener("click", hideOverlay);
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") hideOverlay();
    });
    showOverlay();

    // Keep the browser tab title showing the current time.
    function updateTitle() {
        document.title = `Skyview | ${moment().format("HH:mm:ss")}`;
    }
    updateTitle();
    setInterval(updateTitle, 1000);
});
