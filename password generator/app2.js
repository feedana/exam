const pass = document.getElementById("password");
const len = document.getElementById("length");
const lower = document.getElementById("lowercase");
const upper = document.getElementById("uppercase");
const nums = document.getElementById("numbers");
const syms = document.getElementById("symbols");

document.getElementById("generateBtn").onclick = () => {
    let l = parseInt(len.value);
    if (isNaN(l) || l < 6 || l > 14) return pass.value = "Uzunluq 6-14 arasi olmalidir";

    let chars = "";
    if (lower.checked) chars += "abcdefghijklmnopqrstuvwxyz";
    if (upper.checked) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (nums.checked) chars += "0123456789";
    if (syms.checked) chars += "?/!@#$%^&*_-+=<>(){}[]|~";

    if (!chars) return pass.value = "Ne ise yazin";

    let p = "";
    for (let i = 0; i < l; i++)
        p += chars[Math.floor(Math.random() * chars.length)];

    pass.value = p;
};
