document.addEventListener("DOMContentLoaded", function () {
    var elem = document.documentElement;
    var fullscreenButton = document.getElementById("fullscreen");

    function toggleFullscreen() {
        if (!document.fullscreenElement) {
            elem.requestFullscreen?.() || elem.webkitRequestFullscreen?.() || elem.msRequestFullscreen?.();
        } else {
            document.exitFullscreen?.() || document.webkitExitFullscreen?.() || document.msExitFullscreen?.();
        }
    }

    document.addEventListener("fullscreenchange", function () {
        fullscreenButton.textContent = document.fullscreenElement ? "f" : "f";
    });

    fullscreenButton.addEventListener("click", toggleFullscreen);
});
