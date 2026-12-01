document.addEventListener("DOMContentLoaded", function () {
    const elem = document.documentElement;
    const fullscreenButton = document.getElementById("fullscreen");

    const requestFullscreen = elem.requestFullscreen || elem.webkitRequestFullscreen;
    const exitFullscreen = document.exitFullscreen || document.webkitExitFullscreen;

    // Some browsers (such as Safari on iPhone) can't make a page fullscreen,
    // so hide the button there instead of showing one that does nothing.
    if (!requestFullscreen || !exitFullscreen) {
        fullscreenButton.style.display = "none";
        return;
    }

    function isFullscreen() {
        return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    }

    fullscreenButton.addEventListener("click", function () {
        if (isFullscreen()) {
            exitFullscreen.call(document);
        } else {
            requestFullscreen.call(elem);
        }
    });
});
