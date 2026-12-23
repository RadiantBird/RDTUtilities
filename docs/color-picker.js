const colorInput = document.getElementById("color-input");
const colorHex = document.getElementById("color-hex");
const colorRgb = document.getElementById("color-rgb");
const colorStatus = document.getElementById("color-status");
const colorCopy = document.getElementById("color-copy");

function hexToRgb(hex) {
    const value = parseInt(hex.slice(1), 16);

    return {
        r: (value >> 16) & 255,
        g: (value >> 8) & 255,
        b: value & 255
    };
}

function updateColorDisplay() {
    const hex = colorInput.value.toUpperCase();
    const { r, g, b } = hexToRgb(colorInput.value);

    colorHex.textContent = hex;
    colorRgb.textContent = `rgb(${r}, ${g}, ${b})`;
}

async function copyHex(hex) {
    try {
        await navigator.clipboard.writeText(hex);
        return true;
    } catch (error) {
        const helper = document.createElement("textarea");
        helper.value = hex;
        document.body.appendChild(helper);
        helper.select();

        let copied = false;

        try {
            copied = document.execCommand("copy");
        } catch (e) {
            copied = false;
        }

        helper.remove();
        return copied;
    }
}

colorInput.addEventListener("input", () => {
    updateColorDisplay();
    colorStatus.textContent = "";
});

document.querySelectorAll(".color-preset").forEach((preset) => {
    preset.addEventListener("click", () => {
        colorInput.value = preset.dataset.color;
        updateColorDisplay();
        colorStatus.textContent = "";
    });
});

colorCopy.addEventListener("click", async () => {
    const copied = await copyHex(colorHex.textContent);
    colorStatus.textContent = copied ? "Copied!" : "Copy failed";
});

updateColorDisplay();
