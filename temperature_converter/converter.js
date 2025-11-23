document.getElementById("convertBtn").addEventListener("click", function () {
    const celsiusInput = document.getElementById("celciusInput").value;
    const celsius = parseFloat(celsiusInput);

    if (isNaN(celsius)) {
        alert("Please enter a valid number for Celsius temperature.");
        return;
    }

    const fahrenheit = (celsius * 9 / 5) + 32;
    const kelvin = celsius + 273.15;

    document.getElementById("Fahrenheitresult").textContent = fahrenheit.toFixed(2);
    document.getElementById("kelvinResult").textContent = kelvin.toFixed(2);
});
