function checkError() {
    try {
        let a = 10;
        let b = 0;

        if (b === 0) {
            throw "Division by zero is not allowed!";
        }

        let result = a / b;
        document.getElementById("output").innerHTML = result;

    } catch (error) {
        document.getElementById("output").innerHTML = "Error: " + error;
    } finally {
        console.log("Execution completed");
    }
}