
function calculate() {

    // Get input values
    let voltage = parseFloat(
        document.getElementById("voltage").value
    );

    let resistance = parseFloat(
        document.getElementById("resistance").value
    );

    // Check empty inputs
    if (isNaN(voltage) || isNaN(resistance)) {
        document.getElementById("result").innerText =
            "Please enter both values!";
        return;
    }

    // Check zero resistance
    if (resistance === 0) {
        document.getElementById("result").innerText =
            "Resistance cannot be zero!";
        return;
    }

    // Ohm's Law: I = V / R
    let current = voltage / resistance;

    // Display result
    document.getElementById("result").innerText =
        "Current: " + current.toFixed(2) + " A";
}
