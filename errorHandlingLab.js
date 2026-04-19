function safeDivide(a, b) {
    if (b === 0) { // Check if divisible by zero
       try { throw new Error("Division by zero is not allowed.");
       } catch (error) {
           return error.message;
       }
    }
    return a / b;
}
console.log("Result: " + safeDivide(10, 0));