/**
 * ========================================
 * CLOSURES IN JAVASCRIPT
 * ========================================
 * 
 * A closure is a function that has access to variables in its outer scope,
 * even after the outer function has returned.
 * 
 * Common Interview Questions:
 * - What is a closure?
 * - Why are closures useful?
 * - What are common use cases for closures?
 */

console.log('=== 1. BASIC CLOSURE ===\n');

function outer() {
  const outerVar = 'I am from outer scope';
  
  function inner() {
    console.log(outerVar); // Access outer variable
  }
  
  return inner;
}

const closureFunc = outer();
closureFunc(); // Still has access to outerVar!

console.log('\n=== 2. CLOSURE WITH PARAMETERS ===\n');

function createGreeter(greeting) {
  return function(name) {
    return `${greeting}, ${name}!`;
  };
}

const sayHello = createGreeter('Hello');
const sayHi = createGreeter('Hi');

console.log(sayHello('Alice')); // Hello, Alice!
console.log(sayHi('Bob'));      // Hi, Bob!

console.log('\n=== 3. PRIVATE VARIABLES ===\n');

// Closures enable data privacy

function createCounter() {
  let count = 0; // Private variable
  
  return {
    increment() {
      count++;
      return count;
    },
    decrement() {
      count--;
      return count;
    },
    getCount() {
      return count;
    }
  };
}

const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.decrement()); // 1
console.log(counter.getCount());  // 1
// console.log(counter.count); // undefined - truly private!

console.log('\n=== 4. FUNCTION FACTORY ===\n');

function createMultiplier(multiplier) {
  return function(number) {
    return number * multiplier;
  };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);
const quadruple = createMultiplier(4);

console.log('double(5):', double(5));       // 10
console.log('triple(5):', triple(5));       // 15
console.log('quadruple(5):', quadruple(5)); // 20

console.log('\n=== 5. COMMON PITFALL - LOOP CLOSURES ===\n');

// Classic mistake with var
console.log('Wrong way (with var):');
for (var i = 0; i < 3; i++) {
  setTimeout(function() {
    console.log('i:', i); // All print 3!
  }, 100);
}

// Solution 1: Use let (block scope)
setTimeout(() => {
  console.log('\nCorrect way (with let):');
  for (let i = 0; i < 3; i++) {
    setTimeout(function() {
      console.log('i:', i); // Prints 0, 1, 2
    }, 200);
  }
}, 150);

// Solution 2: IIFE (Immediately Invoked Function Expression)
setTimeout(() => {
  console.log('\nCorrect way (with IIFE):');
  for (var i = 0; i < 3; i++) {
    (function(j) {
      setTimeout(function() {
        console.log('i:', j); // Prints 0, 1, 2
      }, 300);
    })(i);
  }
}, 250);

console.log('\n=== 6. MODULE PATTERN ===\n');

const UserModule = (function() {
  // Private variables
  const users = [];
  let nextId = 1;
  
  // Private function
  function generateId() {
    return nextId++;
  }
  
  // Public API
  return {
    addUser(name) {
      const user = {
        id: generateId(),
        name: name
      };
      users.push(user);
      return user;
    },
    
    getUsers() {
      return [...users]; // Return copy
    },
    
    getUserById(id) {
      return users.find(u => u.id === id);
    }
  };
})();

UserModule.addUser('Alice');
UserModule.addUser('Bob');
console.log('Users:', UserModule.getUsers());
// console.log(UserModule.users); // undefined - private!

console.log('\n=== 7. MEMOIZATION ===\n');

function memoize(fn) {
  const cache = {}; // Closure variable
  
  return function(...args) {
    const key = JSON.stringify(args);
    
    if (key in cache) {
      console.log('Returning from cache');
      return cache[key];
    }
    
    console.log('Computing result');
    const result = fn(...args);
    cache[key] = result;
    return result;
  };
}

const expensiveFunction = (n) => {
  let sum = 0;
  for (let i = 0; i < n; i++) {
    sum += i;
  }
  return sum;
};

const memoizedFunction = memoize(expensiveFunction);

console.log(memoizedFunction(1000));
console.log(memoizedFunction(1000)); // From cache!
console.log(memoizedFunction(2000));

console.log('\n=== 8. ONCE FUNCTION ===\n');

// Function that can only be called once

function once(fn) {
  let called = false;
  let result;
  
  return function(...args) {
    if (!called) {
      called = true;
      result = fn(...args);
    }
    return result;
  };
}

const initialize = once(() => {
  console.log('Initializing...');
  return 'Initialized';
});

console.log(initialize()); // Logs "Initializing..." and returns "Initialized"
console.log(initialize()); // Just returns "Initialized" (no log)
console.log(initialize()); // Just returns "Initialized" (no log)

console.log('\n=== 9. PARTIAL APPLICATION ===\n');

function partial(fn, ...fixedArgs) {
  return function(...remainingArgs) {
    return fn(...fixedArgs, ...remainingArgs);
  };
}

function greet(greeting, name, punctuation) {
  return `${greeting}, ${name}${punctuation}`;
}

const greetHello = partial(greet, 'Hello');
const greetHelloAlice = partial(greet, 'Hello', 'Alice');

console.log(greetHello('Bob', '!'));      // Hello, Bob!
console.log(greetHelloAlice('!!!'));      // Hello, Alice!!!

console.log('\n=== 10. EVENT HANDLERS ===\n');

function createButton(label) {
  let clickCount = 0; // Private counter
  
  return {
    onClick() {
      clickCount++;
      console.log(`${label} clicked ${clickCount} times`);
    }
  };
}

const submitButton = createButton('Submit');
const cancelButton = createButton('Cancel');

submitButton.onClick(); // Submit clicked 1 times
submitButton.onClick(); // Submit clicked 2 times
cancelButton.onClick(); // Cancel clicked 1 times

console.log('\n=== KEY TAKEAWAYS ===\n');
console.log('1. Closure = function + lexical environment');
console.log('2. Inner functions have access to outer variables');
console.log('3. Used for data privacy and encapsulation');
console.log('4. Each closure has its own scope');
console.log('5. Common uses: callbacks, event handlers, function factories');
console.log('6. Be careful with closures in loops (use let, not var)');
