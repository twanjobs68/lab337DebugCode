function safeDivide(a, b) {
    if (b === 0) { // Check if divisible by zero
        throw new Error("Division by zero is not allowed.");
    }
    return a / b;
}
try {
    let result = safeDivide(10, 2);
    console.log("Result: " + result);
} catch (error) {
    console.error("Error encountered: " + error.message);

}
