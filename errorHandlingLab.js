function safeDivide(a, b) {
    if (b === 0) { // Check if divisible by zero
        throw new Error("Division by zero is not allowed.");
    }
    return a / b;
}
console.log(safeDivide(10, 0));