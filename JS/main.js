/*slider about me*/

speedRange.addEventListener("input", function () {
    let newSpeed = 20 - speedRange.value; // Invert speed (higher value = slower)
    speedValue.textContent = newSpeed + "s";
    document.documentElement.style.setProperty("--scroll-speed", newSpeed + "s");
});




