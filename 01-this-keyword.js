/**
 * ========================================
 * THE 'this' KEYWORD IN JAVASCRIPT
 * ========================================
 * 
 * 'this' refers to the context in which a function is executed.
 * Its value depends on HOW the function is called, not where it's defined.
 * 
 * Common Interview Questions:
 * - What is 'this' in JavaScript?
 * - How does 'this' behave in different contexts?
 * - What's the difference between 'this' in regular vs arrow functions?
 */
// age = 26;
// this.rollNo =54;
// let school= "NMV";
// const obj1 = {
//   name: 'Omkar',
//   greet: function() {
//     console.log(age); // 26  (age is logged as 26 because it is a variable in the outer scope)
//     console.log(this.rollNo); // undefined ( WIndow Object )
//     console.log(school); // NMV (present in outer scope)
//     console.log(this); // {name: 'Omkar', greet: f}
//     console.log(this.name); // Omkar
//   }
// };
// obj1.greet(); 

// age = 26;
// this.rollNo =54;
// let school1= "NMV";
// const obj3 = {
//   name: 'Omkar',
//   greet: () => {
//     console.log(age); // 26  (age is logged as 26 because it is a variable in the outer scope)
//     console.log(this.rollNo); // 54 ( WIndow Object )
//     console.log(school); // NMV (present in outer scope)
//     console.log(this); // { rollNo: 54 } 
//     console.log(this.name); // < empty string >(because `this` is inherited from the global context)
//   }
// };
// obj3.greet(); 

console.log('=== 1. GLOBAL CONTEXT ===\n');

// In global scope, 'this' refers to the global object
// (window in browsers, global in Node.js)
console.log('Global this:', this); // In Node.js: {}
console.log('typeof this:', typeof this);

function globalFunction() {
  console.log('Inside function, this:', this);
  // In non-strict mode: global object
  // In strict mode: undefined
}
globalFunction();

console.log('\n=== 2. STRICT MODE ===\n');

function strictModeExample() {
  'use strict';
  console.log('Strict mode this:', this); // undefined
}
strictModeExample();

console.log('\n=== 3. OBJECT METHODS ===\n');

// When a function is called as a method, 'this' refers to the object
const person = {
  name: 'Alice',
  age: 30,
  greet: function() {
    console.log(`Hello, I'm ${this.name} and I'm ${this.age} years old.`);
    console.log('this:', this);
  }
};

person.greet(); // 'this' is person object

console.log('\n=== 4. METHOD EXTRACTED (LOST CONTEXT) ===\n');

// Common pitfall: extracting a method loses context
const greetFunction = person.greet;
// greetFunction(); // 'this' is undefined (strict mode) or global object
console.log('Extracted method loses context!');

console.log('\n=== 5. ARROW FUNCTIONS ===\n');

// Arrow functions DON'T have their own 'this'
// They inherit 'this' from the enclosing lexical context
const obj = {
  name: 'Bob',
  regularFunction: function() {
    console.log('Regular function this.name:', this.name);
    
    // Arrow function inherits 'this' from regularFunction
    const arrowFunc = () => {
      console.log('Arrow function this.name:', this.name);
    };
    arrowFunc();
    
    // Regular function loses context
    const regularInner = function() {
      console.log('Regular inner this:', this);
    };
    regularInner();
  },
  
  arrowMethod: () => {
    // Arrow function as method: 'this' is NOT the object!
    console.log('Arrow method this:', this); // Lexical scope (global)
  }
};

obj.regularFunction();
obj.arrowMethod();

console.log('\n=== 6. CONSTRUCTOR FUNCTIONS ===\n');

// With 'new' keyword, 'this' refers to the newly created object
function Person(name, age) {
  this.name = name;
  this.age = age;
  this.introduce = function() {
    console.log(`I'm ${this.name}, ${this.age} years old`);
  };
}

const alice = new Person('Alice', 25);
alice.introduce(); // 'this' is alice

console.log('\n=== 7. CLASSES ===\n');

class Animal {
  constructor(name) {
    this.name = name;
  }
  
  speak() {
    console.log(`${this.name} makes a sound.`);
  }
  
  // Arrow function as class property (binds 'this')
  speakArrow = () => {
    console.log(`${this.name} (arrow) makes a sound.`);
  }
}

const dog = new Animal('Dog');
dog.speak();

// Common issue: passing method as callback
setTimeout(dog.speak, 100); // 'this' is undefined!
setTimeout(dog.speakArrow, 200); // Works! Arrow function binds 'this'

console.log('\n=== 8. EVENT HANDLERS (Browser Example) ===\n');

// In browsers, 'this' in event handlers refers to the element
console.log('Example (browser only):');
console.log('button.addEventListener("click", function() {');
console.log('  console.log(this); // <button> element');
console.log('});');

console.log('\n=== 9. NESTED FUNCTIONS ===\n');

const counter = {
  count: 0,
  increment: function() {
    console.log('Outer this.count:', this.count);
    
    // Problem: nested function loses context
    function addOne() {
      // this.count++; // Error! 'this' is undefined
      console.log('Inner this:', this);
    }
    
    // Solution 1: Save 'this' reference
    const self = this;
    function addOneFixed() {
      self.count++;
      console.log('Fixed with self, count:', self.count);
    }
    
    // Solution 2: Use arrow function
    const addOneArrow = () => {
      this.count++;
      console.log('Fixed with arrow, count:', this.count);
    };
    
    addOne();
    addOneFixed();
    addOneArrow();
  }
};

counter.increment();

console.log('\n=== 10. INTERVIEW CHALLENGE ===\n');

// Predict the output:
const quiz = {
  value: 42,
  getValue: function() {
    return this.value;
  }
};

console.log('quiz.getValue():', quiz.getValue()); // 42

const getValueRef = quiz.getValue;
console.log('getValueRef():', getValueRef()); // undefined (lost context)

const obj2 = { value: 100 };
obj2.getValue = quiz.getValue;
console.log('obj2.getValue():', obj2.getValue()); // 100 (new context)

console.log('\n=== KEY TAKEAWAYS ===\n');
console.log('1. "this" depends on HOW a function is called');
console.log('2. Regular functions: "this" is the calling object');
console.log('3. Arrow functions: "this" is lexically inherited');
console.log('4. Extracted methods lose context');
console.log('5. Use call/apply/bind or arrow functions to control "this"');
