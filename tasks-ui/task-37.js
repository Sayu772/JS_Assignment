// Get elements
const inputElementR = document.getElementById("num1");
const inputElementG = document.getElementById("num2");
const inputElementB = document.getElementById("num3");

function getColor() {
    // Convert inputs into numeric values
    const valueR = parseInt(inputElementR.value);
    const valueG = parseInt(inputElementG.value);
    const valueB = parseInt(inputElementB.value);

    // Convert to Hexadecimal
    const rHex = valueR.toString(16);
    const gHex = valueG.toString(16);
    const bHex = valueB.toString(16);

    // Add padding start missing zeros
    const rPadHex = rHex.padStart(2, "0");
    const gPadHex = gHex.padStart(2, "0");
    const bPadHex = bHex.padStart(2, "0");

    // Create color string
    const color = `#${rPadHex}${gPadHex}${bPadHex}`;

    // Set color to page background
    document.body.style.backgroundColor = color;
}
