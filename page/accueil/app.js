const $btn_switcher = document.getElementById("theme_switch");

const query_theme = "theme";
const svg_root = "/assets/svg/";
const sun = "sun";
const moon = "moon";

let params = document.location.href.split("?")[2];

let loc_params_string = params == undefined ? "" : params;
let loc_Params = new URLSearchParams(loc_params_string);

let theme_color = "basique_mode";

document.addEventListener("DOMContentLoaded", async () => {
    console.log("Hello world , " + document.location);

    console.log(loc_Params.has(query_theme));

    if (loc_Params.has(query_theme) == null) {
        new_params(query_theme, theme_color);
    }

    // console.log(loc_Params.has("topic")); // true
    // console.log(loc_Params.get("topic") === "api"); // true
    // console.log(loc_Params.getAll("topic")); // ["api"]
    // console.log(loc_Params.append("topic", "webdev"));
    // console.log(loc_Params.set("topic", "More webdev"));
    // console.log(loc_Params.delete("topic"));
    // console.log(loc_Params.toString()); // "q=URLUtils.searchParams"
});

$btn_switcher.addEventListener("click", async () => {
    if (query_loc.includes()) {
        $btn_switcher.innerHTML = await get_svg(moon);
    }
});

function new_params(name, value) {
    loc_Params.set(name, value);
    loc_params_string = loc_Params.toString();
    document.location += "?" + loc_params_string;
    loc_Params = new URLSearchParams(loc_params_string);
}

async function get_svg(name) {
    const response = await fetch(svg_root + `${name}.svg`);
    const data = await response.text();

    return data;
}
