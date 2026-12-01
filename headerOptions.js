document.addEventListener("DOMContentLoaded", function () {
    const header = document.querySelector(".header");
    const toggleButton = document.getElementById("toggle-header");

    toggleButton.addEventListener("click", function () {
        if (header.style.visibility === "hidden") {
            header.style.visibility = "visible";  
            header.style.opacity = "1";
            header.style.marginTop = "-6vh";
        } else {
            header.style.visibility = "hidden"; 
            header.style.opacity = "0";
            header.style.marginTop = "-15vh";
        }
    });
});
