function factorial(n) {
    /**
     * Calculate factorial using recursion.
     */
    if (n < 0) {
        throw new Error("Factorial is not defined for negative numbers");
    }
    if (n === 0 || n === 1) {
        return 1;
    }
    return n * factorial(n - 1);
}

// Example usage:
console.log(factorial(5));   // Output: 120
console.log(factorial(0));   // Output: 1
console.log(factorial(10));  // Output: 3628800
