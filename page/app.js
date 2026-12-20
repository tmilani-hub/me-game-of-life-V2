const $btn_switcher = document.getElementById("theme_switch");

const query_theme = "theme";
const svg_root = "/assets/svg/";
const sun = "sun";
const moon = "moon";

let StorageNameTheme = "page_theme";
let ActiveTheme = "";

let AllTheme = ["basique_mode", "night_mode", "funny_mode"];
let secondary_theme = 1;

document.addEventListener("DOMContentLoaded", async () => {
    console.log("Hello world , " + document.location);

    ActiveTheme = localStorage.getItem(StorageNameTheme);

    if (ActiveTheme == null) {
        $btn_switcher.innerHTML = await get_svg(moon);
        localStorage.setItem(StorageNameTheme, AllTheme[0]);
        document.documentElement.classList = ActiveTheme;
    } else {
        $btn_switcher.innerHTML = await get_svg(AllTheme[0] == ActiveTheme ? moon : sun);
        document.documentElement.classList = ActiveTheme;
    }
});

$btn_switcher.addEventListener("click", async () => {
    if (ActiveTheme === AllTheme[0]) {
        $btn_switcher.innerHTML = await get_svg(sun);

        localStorage.setItem(StorageNameTheme, AllTheme[secondary_theme]);
    } else {
        $btn_switcher.innerHTML = await get_svg(moon);

        localStorage.setItem(StorageNameTheme, AllTheme[0]);
    }
    ActiveTheme = localStorage.getItem(StorageNameTheme);

    document.documentElement.classList = ActiveTheme;
});

async function get_svg(name) {
    const response = await fetch(svg_root + `${name}.svg`);
    const data = await response.text();

    return data;
}
