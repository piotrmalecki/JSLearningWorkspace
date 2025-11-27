/**
 * ========================================
 * CALL, APPLY, AND BIND - EXPLICIT BINDING
 * ========================================
 * 
 * These methods allow you to explicitly set the value of 'this'
 * when calling a function.
 * 
 * Common Interview Questions:
 * - What's the difference between call, apply, and bind?
 * - When would you use each method?
 * - How do you change the context of a function?
 */

console.log('=== 1. THE PROBLEM: LOST CONTEXT ===\n');

const user = {
  firstName: 'John',
  lastName: 'Doe',
  getFullName: function() {
    return `${this.firstName} ${this.lastName}`;
  }
};

console.log('Direct call:', user.getFullName()); // Works

const getNameFunc = user.getFullName;
// console.log('Extracted:', getNameFunc()); // Error: 'this' is undefined

console.log('\n=== 2. CALL() METHOD ===\n');

// call() invokes a function with a specified 'this' value
// Syntax: func.call(thisArg, arg1, arg2, ...)

function introduce(greeting, punctuation) {
  return `${greeting}, I'm ${this.firstName} ${this.lastName}${punctuation}`;
}

const person1 = { firstName: 'Alice', lastName: 'Smith' };
const person2 = { firstName: 'Bob', lastName: 'Johnson' };

console.log(introduce.call(person1, 'Hello', '!')); 
console.log(introduce.call(person2, 'Hi', '.')); 

// Fix the extracted method with call
console.log('Fixed with call:', getNameFunc.call(user));

console.log('\n=== 3. APPLY() METHOD ===\n');

// apply() is like call(), but arguments are passed as an array
// Syntax: func.apply(thisArg, [arg1, arg2, ...])

console.log(introduce.apply(person1, ['Hello', '!']));
console.log(introduce.apply(person2, ['Hi', '.']));

// Practical use: finding max in array
const numbers = [5, 6, 2, 3, 7];

// Math.max expects separate arguments, not an array
const max = Math.max.apply(null, numbers);
console.log('Max value:', max);

// Modern alternative: spread operator
const maxModern = Math.max(...numbers);
console.log('Max with spread:', maxModern);

console.log('\n=== 4. BIND() METHOD ===\n');

// bind() creates a NEW function with a bound 'this' value
// It doesn't invoke the function immediately
// Syntax: func.bind(thisArg, arg1, arg2, ...)

const boundIntroduce = introduce.bind(person1);
console.log(boundIntroduce('Hey', '!!!')); // Can call later

// bind() with partial application (currying)
const aliceGreeting = introduce.bind(person1, 'Hello');
console.log(aliceGreeting('!')); // Only need to pass punctuation

console.log('\n=== 5. COMPARISON ===\n');

function display(a, b, c) {
  console.log(`this.name: ${this.name}, args: ${a}, ${b}, ${c}`);
}

const obj = { name: 'TestObject' };

console.log('call() - invokes immediately with separate args:');
display.call(obj, 1, 2, 3);

console.log('\napply() - invokes immediately with array:');
display.apply(obj, [4, 5, 6]);

console.log('\nbind() - returns new function:');
const boundDisplay = display.bind(obj, 7, 8, 9);
boundDisplay();

console.log('\n=== 6. REAL-WORLD USE CASES ===\n');

// Use case 1: Event handlers
class Button {
  constructor(label) {
    this.label = label;
    this.clicks = 0;
  }
  
  // Without bind, 'this' would be the DOM element
  handleClick() {
    this.clicks++;
    console.log(`${this.label} clicked ${this.clicks} times`);
  }
  
  // Bind in constructor for event handlers
  setupButton() {
    // In browser: element.addEventListener('click', this.handleClick.bind(this));
    console.log('Button setup with bound handler');
  }
}

const myButton = new Button('Submit');
const boundClick = myButton.handleClick.bind(myButton);
boundClick();
boundClick();

// Use case 2: Borrowing methods
const person = {
  firstName: 'Jane',
  lastName: 'Doe'
};

// Borrow getFullName method from user object
console.log('\nBorrowing method:');
console.log(user.getFullName.call(person));

// Use case 3: Array-like objects
function sumAll() {
  // arguments is array-like, not a real array
  console.log('\narguments object:', arguments);
  
  // Borrow array methods
  const args = Array.prototype.slice.call(arguments);
  return args.reduce((sum, num) => sum + num, 0);
}

console.log('Sum:', sumAll(1, 2, 3, 4, 5));

// Modern alternative: Array.from() or spread
function sumAllModern(...args) {
  return args.reduce((sum, num) => sum + num, 0);
}

console.log('Sum (modern):', sumAllModern(1, 2, 3, 4, 5));

console.log('\n=== 7. FUNCTION CURRYING WITH BIND ===\n');

function multiply(a, b) {
  return a * b;
}

// Create specialized functions
const double = multiply.bind(null, 2);
const triple = multiply.bind(null, 3);

console.log('double(5):', double(5)); // 10
console.log('triple(5):', triple(5)); // 15

console.log('\n=== 8. POLYFILL EXAMPLE (BIND) ===\n');

// Understanding how bind() works internally
Function.prototype.myBind = function(context, ...boundArgs) {
  const fn = this;
  return function(...args) {
    return fn.apply(context, [...boundArgs, ...args]);
  };
};

function greet(greeting, punctuation) {
  return `${greeting}, ${this.name}${punctuation}`;
}

const boundGreet = greet.myBind({ name: 'Charlie' }, 'Hello');
console.log('Custom bind:', boundGreet('!'));

console.log('\n=== 9. ARROW FUNCTIONS vs BIND ===\n');

const obj3 = {
  value: 100,
  
  // Regular function - needs bind
  regularMethod: function() {
    setTimeout(function() {
      console.log('Regular with bind:', this.value);
    }.bind(this), 100);
  },
  
  // Arrow function - lexical 'this'
  arrowMethod: function() {
    setTimeout(() => {
      console.log('Arrow function:', this.value);
    }, 200);
  }
};

obj3.regularMethod();
obj3.arrowMethod();

console.log('\n=== 10. INTERVIEW CHALLENGE ===\n');

const quiz = {
  name: 'Quiz',
  questions: ['Q1', 'Q2', 'Q3'],
  
  showQuestions: function() {
    // Challenge: How to access 'this.name' inside forEach?
    
    // Solution 1: bind
    this.questions.forEach(function(q) {
      console.log(`${this.name}: ${q}`);
    }.bind(this));
    
    // Solution 2: arrow function
    this.questions.forEach(q => {
      console.log(`${this.name} (arrow): ${q}`);
    });
    
    // Solution 3: thisArg parameter (forEach second argument)
    this.questions.forEach(function(q) {
      console.log(`${this.name} (thisArg): ${q}`);
    }, this);
  }
};

quiz.showQuestions();

console.log('\n=== KEY TAKEAWAYS ===\n');
console.log('1. call() - invoke immediately with separate arguments');
console.log('2. apply() - invoke immediately with array of arguments');
console.log('3. bind() - return new function with bound context');
console.log('4. Use bind() for event handlers and callbacks');
console.log('5. Arrow functions are often simpler than bind()');
console.log('6. call/apply/bind cannot change arrow function context');
