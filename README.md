# Utility Function Toolkit

## Project Overview

This project is a small JavaScript utility toolkit created to demonstrate
JavaScript functions, type conversion, validation, scope, hoisting,
function expressions, callbacks, asynchronous execution, and
higher-order functions.

## Project Structure

```text
utility-function-toolkit/
│
├── src/
│   ├── utils.js
│   └── demo.js
│
└── README.md
```

### Files

* `src/utils.js` - Contains all required utility function definitions.
* `src/demo.js` - Contains console demonstrations for all required functions and the Code Challenge.
* `README.md` - Contains project information, expected output, and explanations.

---

# Utility Functions

## 1. convertToNumber(value)

The `convertToNumber()` function explicitly converts the incoming value
using `Number()`.

If the conversion produces a valid number, that number is returned.

If the conversion produces `NaN`, the function returns `null`.

### Why is `null` used as the fallback?

`null` is used because it clearly represents the absence of a valid
numeric result.

Using `0` as the fallback would be confusing because `0` is itself
a valid number.

Examples:

```text
"25"       → 25
"10.5"     → 10.5
25         → 25
"hello"    → null
undefined  → null
```

---

# 2. normalizeBoolean(value)

The `normalizeBoolean()` function supports:

* `true`
* `false`
* `"true"`
* `"false"`

It does not rely on JavaScript's accidental truthiness.

For example:

```javascript
Boolean("false")
```

returns:

```text
true
```

because `"false"` is a non-empty string.

The utility function instead explicitly checks the value, so:

```text
true       → true
false      → false
"true"     → true
"false"    → false
```

Unsupported values return `null`.

---

# 3. describeValue(value)

The `describeValue()` function returns a readable sentence containing
the value and its type.

Examples:

```text
The value is 25 and its type is number.
The value is Hello and its type is string.
The value is true and its type is boolean.
```

`null` is handled explicitly because JavaScript has the unusual behavior:

```javascript
typeof null
```

which returns:

```text
object
```

The function therefore checks for `null` before using `typeof`.

---

# 4. calculateBill(amount, taxPercent, discountPercent)

The `calculateBill()` function:

1. Converts the incoming values explicitly using `Number()`.
2. Validates the converted values.
3. Rejects negative amounts and percentages.
4. Calculates tax.
5. Calculates discount.
6. Calculates the final bill.
7. Rounds the final result to two decimal places.

The calculation is:

```text
Final Amount = Amount + Tax Amount - Discount Amount
```

For example:

```text
Amount = 1000
Tax = 10%
Discount = 20%

Tax Amount = 100
Discount Amount = 200

Final Amount = 1000 + 100 - 200
             = 900
```

Invalid numeric values or negative values return `null`.

---

# 5. isEligible(age, hasConsent)

The `isEligible()` function explicitly converts the age to a number
and checks whether consent is true.

A person is eligible only when:

```text
age >= 18
AND
consent is true
```

Examples:

```text
isEligible(20, true)       → true
isEligible(18, true)       → true
isEligible(17, true)       → false
isEligible(20, false)      → false
isEligible("20", "true")   → true
```

The boundary value of `18` is eligible because the condition uses
`>= 18`.

---

# 6. demonstrateVarScope()

`var` is function-scoped.

The demonstration shows that declaring a `var` variable inside an
`if` block does not create a separate block-scoped variable.

Example:

```javascript
function demonstrateVarScope() {
    var message = "Outside block";

    if (true) {
        var message = "Inside block";
    }

    console.log("var:", message);
}
```

The output is:

```text
var: Inside block
```

---

# 7. demonstrateLetScope()

`let` is block-scoped.

A variable declared inside an `if` block is separate from a variable
with the same name outside the block.

Example output:

```text
Inside: Inside block
Outside: Outside block
```

This demonstrates that the inner `let` variable exists only inside
the block.

---

# 8. demonstrateConstReassignment()

`const` variables cannot be reassigned after initialization.

The function attempts to reassign a constant inside a `try...catch`
block so that the error is safely handled.

Example:

```javascript
const value = 10;
value = 20;
```

This produces a `ReferenceError`.

The error is caught and displayed instead of stopping the program.

Expected message:

```text
const reassignment error: Assignment to constant variable.
```

---

# 9. Function Declaration and Hoisting

The function declaration is:

```javascript
function greet(name) {
    return `Hello, ${name}!`;
}
```

Function declarations are hoisted by JavaScript.

Therefore, a function declaration can be invoked before its written
declaration.

Example:

```javascript
console.log(greet("Poorvi"));

function greet(name) {
    return `Hello, ${name}!`;
}
```

The output is:

```text
Hello, Poorvi!
```

This works because JavaScript makes the function declaration available
before executing the surrounding code.

---

# 10. Function Expression and Temporal Dead Zone

The `welcome` function is stored inside a `const` variable:

```javascript
const welcome = function(name) {
    return `Welcome, ${name}!`;
};
```

Unlike a function declaration, the function expression cannot be
accessed before the `const` variable has been initialized.

Attempting this:

```javascript
console.log(welcome("Poorvi"));

const welcome = function(name) {
    return `Welcome, ${name}!`;
};
```

would produce a `ReferenceError`.

This happens because `welcome` is in the Temporal Dead Zone (TDZ)
between entering its scope and reaching its initialization.

The invalid call is documented in a comment instead of being executed,
so the program does not stop.

---

# 11. applyOperation() and Callbacks

The `applyOperation()` function accepts two values and a callback
function.

```javascript
applyOperation(a, b, operation)
```

The callback is executed with `a` and `b`.

Three callback functions are demonstrated:

```text
add
subtract
multiply
```

Examples:

```text
applyOperation(10, 5, add)       → 15
applyOperation(10, 5, subtract)  → 5
applyOperation(10, 5, multiply)  → 50
```

The function validates that `operation` is actually a function before
calling it.

An invalid callback returns `null`.

---

# 12. createMultiplier()

`createMultiplier(factor)` returns another function.

Example:

```javascript
const double = createMultiplier(2);

console.log(double(5));
```

Output:

```text
10
```

Another example:

```javascript
const triple = createMultiplier(3);

console.log(triple(5));
```

Output:

```text
15
```

`createMultiplier()` is a higher-order function because it returns
another function.

A higher-order function is a function that either:

* accepts a function as an argument, or
* returns a function.

`createMultiplier()` demonstrates the second case.

---

# 13. executeLater()

`executeLater()` uses `setTimeout()` to execute a callback after
500 milliseconds.

It also validates that the callback is actually a function.

Example:

```javascript
executeLater("Hello after 500 milliseconds", function(message) {
    console.log(message);
});
```

The callback runs after approximately 500 milliseconds.

The demonstration also shows that normal code continues executing
before the callback runs.

Expected order:

```text
This message appears before the callback.
Hello after 500 milliseconds
```

An invalid callback does not get invoked.

---

# 14. repeat()

`repeat(times, callback)` is a custom higher-order function.

It executes the callback once for every count.

Example:

```javascript
repeat(3, function(count) {
    console.log(count);
});
```

Output:

```text
1
2
3
```

The current count is passed to the callback each time.

The function validates:

* `times` must be a non-negative integer.
* `callback` must be a function.

Invalid values return `null`.

`repeat()` is a higher-order function because it accepts a callback
function as an argument.

---

# Expected Output

The demonstrations in `demo.js` produce output similar to the following.
The asynchronous `executeLater()` output appears after the synchronous
code has continued executing.

```text
convertToNumber()
10
10.5
25
null
null

normalizeBoolean()
true
false
true
false
null
null

describeValue()
The value is 25 and its type is number.
The value is Hello and its type is string.
The value is true and its type is boolean.
The value is null and its type is null.
The value is undefined and its type is undefined.

calculateBill()
900
900
105
null
null

isEligible()
true
true
false
false
true
false

demonstrateVarScope()
var: Inside block

demonstrateLetScope()
Inside: Inside block
Outside: Outside block

demonstrateConstReassignment()
const reassignment error: Assignment to constant variable.

greet() - Function Hoisting
Hello, Poorvi!

welcome() - Function Expression
Welcome, Poorvi!

applyOperation()
15
5
50
null

createMultiplier()
10
15

executeLater()
This message appears before the callback.

repeat()
Current count: 1
Current count: 2
Current count: 3

Code Challenge
undefined
80
40
155
10

Hello after 500 milliseconds
```

The exact position of the `Hello after 500 milliseconds` line depends
on where the asynchronous callback is scheduled, but it occurs after
the synchronous statements that execute before the 500 millisecond
delay completes.

---

# Code Challenge

The original Code Challenge is:

```javascript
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
```

## Exact Output

```text
undefined
80
40
155
10
```

---

# Code Challenge Explanation

## 1. var Hoisting

The first statements are:

```javascript
console.log(score);
var score = 40;
```

The declaration of `score` is hoisted, but its assignment is not.

Conceptually, JavaScript behaves like:

```javascript
var score;

console.log(score);

score = 40;
```

Therefore, the first output is:

```text
undefined
```

The variable exists, but the value has not yet been assigned.

---

## 2. Function Scope

Inside `showScore()`:

```javascript
function showScore() {
    var score = 80;
    console.log(score);
}
```

The `score` variable is local to the function because `var` is
function-scoped.

Therefore:

```text
80
```

is printed.

This local `score` does not change the outer `score`.

After `showScore()` finishes:

```javascript
console.log(score);
```

prints:

```text
40
```

because the outer `score` still contains `40`.

---

## 3. Implicit Type Conversion

The code contains:

```javascript
const text = "15";
```

Therefore, `text` is a string.

### Using `+`

```javascript
console.log(text + 5);
```

The `+` operator with a string performs string concatenation.

Therefore:

```text
"15" + 5
```

becomes:

```text
"155"
```

The output is:

```text
155
```

### Using `-`

```javascript
console.log(text - 5);
```

The `-` operator performs numeric conversion.

Therefore:

```text
"15" - 5
```

becomes:

```text
15 - 5
```

and the output is:

```text
10
```

This demonstrates JavaScript's implicit type conversion.

---

# Rewritten Code Challenge Using let and const

The original example intentionally demonstrates `var` hoisting.

A safer modern version uses `const` by default and `let` only when
reassignment is required.

```javascript
const score = 40;

function showScore() {
    const score = 80;
    console.log(score);
}

showScore();

console.log(score);

const text = "15";

console.log(text + 5);
console.log(text - 5);
```

The output is:

```text
80
40
155
10
```

The original `undefined` output cannot be preserved with `let` or
`const` because `let` and `const` do not allow the same pre-initialization
access behavior as `var`.

With `let` and `const`, accessing a variable before initialization
results in a `ReferenceError` because of the Temporal Dead Zone.

The rewritten version therefore preserves the intended final values:

```text
80
40
155
10
```

while avoiding unnecessary `var` usage.

---

# JavaScript Concepts Demonstrated

This project demonstrates the following concepts:

* Explicit type conversion
* `Number()`
* `Number.isNaN()`
* Boolean normalization
* `typeof`
* `null`
* Validation
* `const`
* `let`
* `var`
* Function scope
* Block scope
* Const reassignment
* Function declaration
* Function hoisting
* Function expression
* Temporal Dead Zone
* Callbacks
* Higher-order functions
* `setTimeout()`
* Implicit type conversion
* String concatenation
* Numeric conversion

---

# Conclusion

The Utility Function Toolkit demonstrates practical JavaScript
fundamentals through small, focused functions. Each function has a
single responsibility and includes validation or clear fallback
behavior where appropriate.

The project also demonstrates the differences between `var`, `let`,
and `const`, along with function hoisting, callbacks, function
expressions, higher-order functions, and implicit type conversion.

