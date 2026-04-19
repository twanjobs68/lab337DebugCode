function safeDivide(a, b) {
    if (b === 0) { // Check if divisible by zero
        throw new Error("Division by zero is not allowed.");
    }
    return a / b;
}
try {
    console.log("Result: " + safeDivide(10, 0));
} catch (error) {
    console.error("Error encountered: " + error.message);

}
