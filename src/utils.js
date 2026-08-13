//1.convertToNumber()
function convertToNumber(value) {
    const num = Number(value);

    if (Number.isNaN(num)) {
        return null;
    }

    return num;
}

//2.normalizeBoolean()
function normalizeBoolean(value) {
    if (value === true || value === "true") {
        return true;
    }

    if (value === false || value === "false") {
        return false;
    }

    return null;
}

//3.describeValue()
function describeValue(value) {
    if (value === null) {
        return "The value is null and its type is null.";
    }

    return `The value is ${value} and its type is ${typeof value}.`;
}

//4.calculatebill()
function calculateBill(amount, taxPercent, discountPercent) {
    const billAmount = Number(amount);
    const tax = Number(taxPercent);
    const discount = Number(discountPercent);

    if (
        Number.isNaN(billAmount) ||
        Number.isNaN(tax) ||
        Number.isNaN(discount)
    ) {
        return null;
    }

    if (billAmount < 0 || tax < 0 || discount < 0) {
        return null;
    }

    const taxAmount = billAmount * tax / 100;
    const discountAmount = billAmount * discount / 100;

    const finalAmount = billAmount + taxAmount - discountAmount;

    return Number(finalAmount.toFixed(2));
}

//5.isEligible(age, hasConsent)
function isEligible(age, hasConsent) {
    const convertedAge = Number(age);

    if (Number.isNaN(convertedAge)) {
        return false;
    }

    const consent =
        hasConsent === true || hasConsent === "true";

    return convertedAge >= 18 && consent === true;
}
//6.demonstrateVarScope()
//var is function-scoped.
function demonstrateVarScope() {
    var message = "Outside block";

    if (true) {
        var message = "Inside block";
    }

    console.log("var:", message);
}

//7.demonstrateLetScope()
//let is block-scoped.
function demonstrateLetScope() {
    let message = "Outside block";

    if (true) {
        let message = "Inside block";
        console.log("Inside:", message);
    }

    console.log("Outside:", message);
}

//8.demonstrateConstReassignment
function demonstrateConstReassignment() {
    const value = 10;

    try {
        value = 20;
    } catch (error) {
        console.log("const reassignment error:", error.message);
    }
}

// 9. Function Declaration and Hoisting

console.log(greet("Poorvi"));

function greet(name) {
    return `Hello, ${name}!`;
}


//10.Function Expression
const welcome = function (name) {
    return `Welcome, ${name}!`;
};

// console.log(welcome("Poorvi"));
// This would cause a ReferenceError because welcome is accessed
// before its const initialization.

//11.applyOperation()
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function applyOperation(a, b, operation) {
    if (typeof operation !== "function") {
        return null;
    }

    return operation(a, b);
}

//12.createMultiplier(factor)
function createMultiplier(factor) {
    return function (number) {
        return factor * number;
    };
}
//13.executeLater(message, callback)
function executeLater(message, callback) {
    if (typeof callback !== "function") {
        return null;
    }

    setTimeout(function () {
        callback(message);
    }, 500);
}

//14.repeat(times, callback)
function repeat(times, callback) {
    if (!Number.isInteger(times) || times < 0) {
        return null;
    }

    if (typeof callback !== "function") {
        return null;
    }

    for (let count = 1; count <= times; count++) {
        callback(count);
    }
}

module.exports = {
    convertToNumber,
    normalizeBoolean,
    describeValue,
    calculateBill,
    isEligible,
    demonstrateVarScope,
    demonstrateLetScope,
    demonstrateConstReassignment,
    greet,
    welcome,
    add,
    subtract,
    multiply,
    applyOperation,
    createMultiplier,
    executeLater,
    repeat
};