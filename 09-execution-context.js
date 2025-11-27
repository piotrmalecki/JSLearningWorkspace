/**
 * ========================================
 * EXECUTION CONTEXT AND CALL STACK
 * ========================================
 * 
 * Execution context is the environment where JavaScript code is executed.
 * Understanding it is crucial for understanding scope, hoisting, and 'this'.
 * 
 * Common Interview Questions:
 * - What is an execution context?
 * - What are the types of execution contexts?
 * - How does the call stack work?
 * - What is the creation phase vs execution phase?
 */

console.log('=== 1. EXECUTION CONTEXT BASICS ===\n');

console.log('Execution Context Components:');
console.log('1. Variable Environment - var, functions, arguments');
console.log('2. Lexical Environment - let, const, this');
console.log('3. this binding');
console.log('4. Outer Environment reference (scope chain)');

console.log('\n=== 2. TYPES OF EXECUTION CONTEXTS ===\n');

console.log('Types:');
console.log('1. Global Execution Context (GEC)');
console.log('   - Created when script runs');
console.log('   - Only one GEC');
console.log('   - Creates global object (window/global)');
console.log('');
console.log('2. Function Execution Context (FEC)');
console.log('   - Created when function is called');
console.log('   - New context for each function call');
console.log('   - Has access to arguments object');
console.log('');
console.log('3. Eval Execution Context');
console.log('   - Created by eval() function (rarely used)');

console.log('\n=== 3. PHASES OF EXECUTION CONTEXT ===\n');

console.log('Phase 1: Creation Phase');
console.log('  - Create scope chain');
console.log('  - Create variable object (function args, vars, functions)');
console.log('  - Set "this" value');
console.log('  - Hoisting happens here!');
console.log('');
console.log('Phase 2: Execution Phase');
console.log('  - Assign values to variables');
console.log('  - Execute code line by line');

console.log('\n=== 4. CALL STACK VISUALIZATION ===\n');

function first() {
  console.log('Inside first()');
  second();
  console.log('Back in first()');
}

function second() {
  console.log('Inside second()');
  third();
  console.log('Back in second()');
}

function third() {
  console.log('Inside third()');
}

console.log('Before first()');
first();
console.log('After first()');

// Call Stack flow:
// 1. Global context
// 2. first() pushed
// 3. second() pushed
// 4. third() pushed
// 5. third() popped
// 6. second() popped
// 7. first() popped
// 8. Back to global

console.log('\n=== 5. STACK OVERFLOW ===\n');

function recursiveFunction(count) {
  if (count > 5) {
    console.log('Stopping to prevent stack overflow');
    return;
  }
  console.log('Count:', count);
  recursiveFunction(count + 1);
}

recursiveFunction(1);

// Infinite recursion causes stack overflow
// function infinite() {
//   infinite(); // RangeError: Maximum call stack size exceeded
// }

console.log('\n=== 6. EXECUTION CONTEXT EXAMPLE ===\n');

var globalVar = 'global';

function outer(param) {
  var outerVar = 'outer';
  
  console.log('Outer context has access to:');
  console.log('  - param:', param);
  console.log('  - outerVar:', outerVar);
  console.log('  - globalVar:', globalVar);
  
  function inner() {
    var innerVar = 'inner';
    
    console.log('Inner context has access to:');
    console.log('  - innerVar:', innerVar);
    console.log('  - outerVar:', outerVar);
    console.log('  - param:', param);
    console.log('  - globalVar:', globalVar);
  }
  
  inner();
}

outer('parameter');

console.log('\n=== 7. CREATION PHASE DEMONSTRATION ===\n');

console.log('During creation phase:');
console.log('1. Variables declared with var:', typeof myVar); // undefined
console.log('2. Functions fully hoisted:', typeof myFunction); // function

var myVar = 'assigned in execution phase';

function myFunction() {
  return 'I exist in creation phase';
}

console.log('\nDuring execution phase:');
console.log('1. Variables assigned:', myVar);
console.log('2. Functions callable:', myFunction());

console.log('\n=== 8. LEXICAL ENVIRONMENT ===\n');

// Lexical environment = local memory + reference to outer environment

function makeCounter() {
  let count = 0; // In this function's lexical environment
  
  return function increment() {
    count++; // Accesses outer lexical environment
    console.log('Count:', count);
  };
}

const counter1 = makeCounter();
const counter2 = makeCounter();

counter1(); // 1 (own lexical environment)
counter1(); // 2
counter2(); // 1 (separate lexical environment)

console.log('\n=== 9. THIS BINDING IN EXECUTION CONTEXT ===\n');

// Global context
console.log('Global this:', typeof this);

// Function context
function normalFunction() {
  console.log('Function this:', this);
}

// Object method context
const obj = {
  name: 'Object',
  method: function() {
    console.log('Method this:', this);
  }
};

obj.method();

console.log('\n=== 10. SCOPE CHAIN IN EXECUTION CONTEXT ===\n');

var a = 1;

function level1() {
  var b = 2;
  
  function level2() {
    var c = 3;
    
    function level3() {
      var d = 4;
      
      // Scope chain: level3 -> level2 -> level1 -> global
      console.log('Accessing via scope chain:', a, b, c, d);
    }
    
    level3();
  }
  
  level2();
}

level1();

console.log('\n=== 11. EXECUTION CONTEXT WITH CLOSURES ===\n');

function createFunctions() {
  const functions = [];
  
  for (var i = 0; i < 3; i++) {
    functions.push(function() {
      console.log('var i:', i);
    });
  }
  
  return functions;
}

const funcs = createFunctions();
console.log('All share same execution context:');
funcs[0](); // 3
funcs[1](); // 3
funcs[2](); // 3

// Each needs its own execution context
function createFunctionsFixed() {
  const functions = [];
  
  for (let i = 0; i < 3; i++) { // let creates new binding each iteration
    functions.push(function() {
      console.log('let i:', i);
    });
  }
  
  return functions;
}

const funcsFixed = createFunctionsFixed();
console.log('\nEach has its own execution context:');
funcsFixed[0](); // 0
funcsFixed[1](); // 1
funcsFixed[2](); // 2

console.log('\n=== 12. VARIABLE OBJECT ===\n');

function demonstrateVO(param1, param2) {
  var localVar = 'local';
  
  function localFunc() {
    return 'local function';
  }
  
  console.log('Variable Object contains:');
  console.log('  - arguments:', arguments);
  console.log('  - param1:', param1);
  console.log('  - param2:', param2);
  console.log('  - localVar:', localVar);
  console.log('  - localFunc:', typeof localFunc);
}

demonstrateVO('arg1', 'arg2');

console.log('\n=== 13. CALL STACK TRACE ===\n');

function a() {
  console.log('In a()');
  b();
}

function b() {
  console.log('In b()');
  c();
}

function c() {
  console.log('In c()');
  console.trace(); // Shows call stack
}

a();

console.log('\n=== 14. MEMORY MANAGEMENT ===\n');

console.log('Execution Context Lifecycle:');
console.log('1. Creation Phase');
console.log('   - Allocate memory for variables');
console.log('   - Set up scope chain');
console.log('');
console.log('2. Execution Phase');
console.log('   - Execute code');
console.log('   - Assign values');
console.log('');
console.log('3. Cleanup');
console.log('   - Context popped from call stack');
console.log('   - Memory eligible for garbage collection');
console.log('   - Unless closure keeps reference');

console.log('\n=== 15. PRACTICAL EXAMPLE ===\n');

// Real-world scenario

function processOrder(orderId) {
  // Execution context created
  
  const tax = 0.1;
  const shipping = 5;
  
  function calculateTotal(price) {
    // New execution context
    // Has access to outer context via scope chain
    
    const total = price + (price * tax) + shipping;
    
    console.log(`Order ${orderId}:`);
    console.log(`  Price: $${price}`);
    console.log(`  Tax: $${(price * tax).toFixed(2)}`);
    console.log(`  Shipping: $${shipping}`);
    console.log(`  Total: $${total.toFixed(2)}`);
    
    return total;
  }
  
  return calculateTotal;
}

const order1 = processOrder('ORD-001');
order1(100);

const order2 = processOrder('ORD-002');
order2(200);

// Each order has its own execution context with its own orderId

console.log('\n=== 16. UNDERSTANDING ARGUMENTS ===\n');

function showArguments() {
  console.log('arguments object:', arguments);
  console.log('arguments is array-like:', Array.isArray(arguments)); // false
  console.log('Length:', arguments.length);
  
  // Convert to real array
  const argsArray = Array.from(arguments);
  console.log('As array:', argsArray);
}

showArguments(1, 2, 3, 'four', { five: 5 });

// Arrow functions don't have arguments
const arrowFunc = () => {
  // console.log(arguments); // ReferenceError
  console.log('Arrow functions have no arguments object');
};

arrowFunc();

console.log('\n=== KEY TAKEAWAYS ===\n');
console.log('1. Execution context = environment for code execution');
console.log('2. Created in two phases: Creation and Execution');
console.log('3. Contains: Variable Object, Scope Chain, this');
console.log('4. Call stack manages execution contexts (LIFO)');
console.log('5. Each function call creates new context');
console.log('6. Hoisting happens in creation phase');
console.log('7. Closures preserve execution context');
console.log('8. Scope chain determines variable access');

console.log('\n=== INTERVIEW TIPS ===\n');
console.log('✓ Draw the call stack to visualize execution');
console.log('✓ Understand creation vs execution phase');
console.log('✓ Know how scope chain is formed');
console.log('✓ Explain hoisting using execution context');
console.log('✓ Connect closures to lexical environment');
console.log('✓ Be aware of stack overflow in recursion');
