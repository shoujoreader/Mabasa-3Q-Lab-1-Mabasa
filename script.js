function calculate() {
    let pi = 3.1415;
    let G = 6.6734e-11;

    let r = parseFloat(document.getElementById("radius").value);
    let M = parseFloat(document.getElementById("mass").value);

    let T = Math.sqrt((4 * (pi ** 2) * (r ** 3)) / (G * M));

    document.getElementById("result").textContent =
        "the time it would take a celestial body to orbit around a bigger celestial body is " + T;
} s