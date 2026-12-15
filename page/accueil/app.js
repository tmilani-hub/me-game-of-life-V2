const theme = document.querySelector("#theme");

theme.addEventListener("change", () => {
    document.body.classList.toggle("dark-mode", theme.checked);
});
