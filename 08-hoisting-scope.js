/**
 * ========================================
 * HOISTING AND SCOPE
 * ========================================
 * 
 * Hoisting is JavaScript's behavior of moving declarations to the top
 * of their scope before code execution.
 * 
 * Common Interview Questions:
 * - What is hoisting?
 * - Difference between var, let, and const?
 * - What is the Temporal Dead Zone (TDZ)?
 * - What are the different types of scope?
 */

console.log('=== 1. HOISTING BASICS ===\n');

// Variables and functions are "hoisted" to the top

console.log('Before declaration, x:', x); // undefined (not error!)
var x = 5;
console.log('After declaration, x:', x);

// What actually happens:
// var x; // Declaration hoisted
// console.log(x); // undefined
// x = 5; // Assignment stays in place

console.log('\n=== 2. FUNCTION HOISTING ===\n');

// Function declarations are fully hoisted
greet(); // Works! Called before declaration

function greet() {
  console.log('Hello from hoisted function!');
}

// Function expressions are NOT hoisted
try {
  // sayHi(); // Error: Cannot access before initialization
} catch (error) {
  console.log('Error:', error.message);
}

const sayHi = function() {
  console.log('Hi!');
};

sayHi(); // Now works

console.log('\n=== 3. VAR vs LET vs CONST ===\n');

// VAR: function-scoped, hoisted, can redeclare
console.log('var example:');
console.log('a before:', typeof a); // undefined
var a = 1;
var a = 2; // Can redeclare
console.log('a after:', a);

// LET: block-scoped, hoisted but in TDZ, cannot redeclare
console.log('\nlet example:');
// console.log(b); // ReferenceError: Cannot access before initialization
let b = 1;
// let b = 2; // SyntaxError: Cannot redeclare
b = 3; // Can reassign
console.log('b:', b);

// CONST: block-scoped, hoisted but in TDZ, cannot redeclare or reassign
console.log('\nconst example:');
const c = 1;
// c = 2; // TypeError: Assignment to constant variable
console.log('c:', c);

// But objects/arrays can be mutated
const obj = { value: 1 };
obj.value = 2; // OK
console.log('obj:', obj);

console.log('\n=== 4. TEMPORAL DEAD ZONE (TDZ) ===\n');

// TDZ: time between entering scope and variable declaration

console.log('TDZ demonstration:');

{
  // TDZ starts
  // console.log(temp); // ReferenceError
  
  let temp = 'value'; // TDZ ends
  console.log('temp:', temp);
}

// TDZ applies to let, const, and class

console.log('\n=== 5. BLOCK SCOPE ===\n');

// var ignores block scope
if (true) {
  var varVariable = 'var is function-scoped';
}
console.log('Outside block, var:', varVariable); // Accessible!

// let and const respect block scope
if (true) {
  let letVariable = 'let is block-scoped';
  const constVariable = 'const is block-scoped';
  console.log('Inside block:', letVariable);
}
// console.log(letVariable); // ReferenceError

console.log('\n=== 6. FUNCTION SCOPE ===\n');

function testScope() {
  var functionVar = 'function scoped';
  let functionLet = 'also function scoped';
  
  if (true) {
    var blockVar = 'var ignores block';
    let blockLet = 'let respects block';
    console.log('Inside block:', blockVar, blockLet);
  }
  
  console.log('Outside block, var:', blockVar); // Accessible
  // console.log('Outside block, let:', blockLet); // Error
}

testScope();

console.log('\n=== 7. CLASSIC VAR PITFALL - LOOPS ===\n');

console.log('var in loop:');
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log('var i:', i); // All print 3!
  }, 100);
}

setTimeout(() => {
  console.log('\nlet in loop:');
  for (let j = 0; j < 3; j++) {
    setTimeout(() => {
      console.log('let j:', j); // Prints 0, 1, 2
    }, 200);
  }
}, 150);

console.log('\n=== 8. GLOBAL SCOPE ===\n');

// Variables declared outside functions/blocks
var globalVar = 'global var';
let globalLet = 'global let';
const globalConst = 'global const';

function accessGlobal() {
  console.log('Accessing global:', globalVar, globalLet, globalConst);
}

accessGlobal();

// var creates property on global object (window/global)
console.log('typeof globalThis:', typeof globalThis);

console.log('\n=== 9. LEXICAL SCOPE ===\n');

// Inner functions have access to outer scope

function outer() {
  const outerVar = 'outer';
  
  function inner() {
    const innerVar = 'inner';
    console.log('Access from inner:', outerVar, innerVar);
  }
  
  inner();
  // console.log(innerVar); // Error: not accessible
}

outer();

console.log('\n=== 10. SCOPE CHAIN ===\n');

const global = 'global';

function level1() {
  const level1Var = 'level1';
  
  function level2() {
    const level2Var = 'level2';
    
    function level3() {
      const level3Var = 'level3';
      
      // Can access all outer scopes
      console.log('level3 can access:', global, level1Var, level2Var, level3Var);
    }
    
    level3();
  }
  
  level2();
}

level1();

console.log('\n=== 11. HOISTING WITH CLASSES ===\n');

// Classes are hoisted but in TDZ
try {
  // const instance = new MyClass(); // Error
} catch (error) {
  console.log('Class TDZ error:', error.message);
}

class MyClass {
  constructor() {
    this.value = 10;
  }
}

const instance = new MyClass();
console.log('Class instance:', instance);

console.log('\n=== 12. HOISTING PRIORITY ===\n');

// Function declarations > var declarations

console.log('typeof foo:', typeof foo); // function (not undefined!)

var foo = 'variable';

function foo() {
  return 'function';
}

console.log('foo:', foo); // 'variable' (reassigned)

// What happens:
// 1. function foo() {} is hoisted
// 2. var foo is hoisted (but ignored, function wins)
// 3. foo = 'variable' assignment happens

console.log('\n=== 13. LET/CONST IN GLOBAL SCOPE ===\n');

// let and const in global scope don't create window properties

var globalVarProp = 'on window';
let globalLetNoProp = 'not on window';

if (typeof window !== 'undefined') {
  console.log('window.globalVarProp:', window.globalVarProp);
  console.log('window.globalLetNoProp:', window.globalLetNoProp); // undefined
}

console.log('\n=== 14. VARIABLE SHADOWING ===\n');

const value = 'outer';

function shadowExample() {
  const value = 'inner'; // Shadows outer variable
  console.log('Inside function:', value);
}

shadowExample();
console.log('Outside function:', value);

// Block shadowing
{
  const value = 'block';
  console.log('Inside block:', value);
}
console.log('Outside block:', value);

console.log('\n=== 15. BEST PRACTICES ===\n');

console.log('✓ Use const by default');
console.log('✓ Use let when you need to reassign');
console.log('✓ Avoid var (legacy reasons only)');
console.log('✓ Declare variables at the top of scope');
console.log('✓ Prefer block scope over function scope');
console.log('✓ Be aware of TDZ with let/const');

console.log('\n=== 16. INTERVIEW CHALLENGE ===\n');

// Predict the output:

console.log('Challenge 1:');
console.log(typeof myFunc); // function
console.log(typeof myVar);  // undefined

function myFunc() {}
var myVar = 'value';

console.log('\nChallenge 2:');
for (var k = 0; k < 3; k++) {
  // What will this print?
}
console.log('k outside loop:', k); // 3 (var is function-scoped!)

console.log('\nChallenge 3:');
function testHoisting() {
  console.log('x:', x); // undefined
  var x = 10;
  
  function inner() {
    console.log('x:', x); // undefined (inner x is hoisted)
    var x = 20;
    console.log('x:', x); // 20
  }
  
  inner();
  console.log('x:', x); // 10
}

testHoisting();

console.log('\n=== KEY TAKEAWAYS ===\n');
console.log('1. Hoisting: declarations moved to top of scope');
console.log('2. var: function-scoped, hoisted to undefined');
console.log('3. let/const: block-scoped, hoisted but in TDZ');
console.log('4. TDZ: time between scope entry and declaration');
console.log('5. Function declarations fully hoisted');
console.log('6. Function expressions not hoisted');
console.log('7. Scope chain: inner -> outer -> global');
console.log('8. Prefer const, then let, avoid var');
