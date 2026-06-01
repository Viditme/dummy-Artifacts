function calculate(operation, a, b) {
    switch (operation) {
        case "add":
            return a + b;

        case "subtract":
            return a - b;

        case "multiply":
            return a * b;

        case "divide":
            if (b === 0) {
                throw new Error("Division by zero");
            }
            return a / b;

        default:
            throw new Error("Unsupported operation");
    }
}

console.log(calculate("add", 10, 20));
