const {
    convertToNumber,
    normalizeBoolean,
    describeValue,
    calculateBill,
    isEligible,
    demonstrateVarScope,
    demonstrateLetScope,
    demonstrateConstReassignment,
    welcome,
    add,
    subtract,
    multiply,
    applyOperation,
    createMultiplier,
    executeLater,
    repeat
} = require("./utils");

// 1. convertToNumber() demonstration

console.log("convertToNumber()");

console.log(convertToNumber("10"));       // normal
console.log(convertToNumber("10.5"));     // decimal
console.log(convertToNumber(25));         // number
console.log(convertToNumber("hello"));    // invalid
console.log(convertToNumber(undefined));  // invalid

// 2. normalizeBoolean() demonstration

console.log("\nnormalizeBoolean()");

console.log(normalizeBoolean(true));      // true
console.log(normalizeBoolean(false));     // false
console.log(normalizeBoolean("true"));    // true
console.log(normalizeBoolean("false"));   // false
console.log(normalizeBoolean("hello"));   // invalid
console.log(normalizeBoolean(1));         // invalid

// 3. describeValue() demonstration

console.log("\ndescribeValue()");

console.log(describeValue(25));          // number
console.log(describeValue("Hello"));     // string
console.log(describeValue(true));        // boolean
console.log(describeValue(null));        // null
console.log(describeValue(undefined));   // undefined

// 4. calculateBill() demonstration

console.log("\ncalculateBill()");

console.log(calculateBill(1000, 10, 20));       // normal
console.log(calculateBill("1000", "10", "20")); // string inputs
console.log(calculateBill(100, 5, 0));          // no discount
console.log(calculateBill(1000, -10, 20));      // invalid tax
console.log(calculateBill("hello", 10, 20));    // invalid amount

// 5. isEligible() demonstration

console.log("\nisEligible()");

console.log(isEligible(20, true));        // eligible
console.log(isEligible(18, true));        // boundary
console.log(isEligible(17, true));        // under 18
console.log(isEligible(20, false));       // no consent
console.log(isEligible("20", "true"));    // string inputs
console.log(isEligible("hello", true));   // invalid age

// 6. demonstrateVarScope()

console.log("\ndemonstrateVarScope()");
demonstrateVarScope();

// 7. demonstrateLetScope()

console.log("\ndemonstrateLetScope()");
demonstrateLetScope();

// 8. demonstrateConstReassignment()

console.log("\ndemonstrateConstReassignment()");
demonstrateConstReassignment();

// 9. Function declaration and hoisting

console.log("\ngreet() - Function Hoisting");
console.log(greet("Poorvi"));

function greet(name) {
    return `Hello, ${name}!`;
}

// 10. Function expression

console.log("\nwelcome() - Function Expression");

console.log(welcome("Poorvi"));

// Calling welcome before its const initialization would cause
// a ReferenceError because welcome is in the Temporal Dead Zone.

// 11. applyOperation() demonstration

console.log("\napplyOperation()");

console.log(applyOperation(10, 5, add));
console.log(applyOperation(10, 5, subtract));
console.log(applyOperation(10, 5, multiply));
console.log(applyOperation(10, 5, "add"));

// 12. createMultiplier() demonstration

console.log("\ncreateMultiplier()");

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(double(5));
console.log(triple(5));

// 13. executeLater() demonstration

console.log("\nexecuteLater()");

executeLater("Hello after 500 milliseconds", function (message) {
    console.log(message);
});

console.log("This message appears before the callback.");

executeLater("Invalid callback", "not a function");

// 14. repeat() demonstration

console.log("\nrepeat()");

repeat(3, function (count) {
    console.log("Current count:", count);
});

repeat(0, function (count) {
    console.log("This should not run:", count);
});

repeat(-2, function (count) {
    console.log("Invalid times:", count);
});

repeat(3, "not a function");


// Code Challenge

console.log("\nCode Challenge");

console.log(score);

var score = 40;

function showScore() {
    var score = 80;
    console.log(score);
}

showScore();

console.log(score);

const text = "15";

console.log(text + 5);
console.log(text - 5);