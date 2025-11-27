/**
 * ========================================
 * JAVASCRIPT EVENT LOOP
 * ========================================
 * 
 * JavaScript is single-threaded but can handle asynchronous operations
 * through the Event Loop mechanism.
 * 
 * Common Interview Questions:
 * - How does JavaScript handle asynchronous code?
 * - What is the event loop?
 * - What's the difference between Tasks and Microtasks?
 * - Explain the call stack, callback queue, and microtask queue
 */

console.log('=== 1. JAVASCRIPT IS SINGLE-THREADED ===\n');

// JavaScript executes code in a single thread
// But can handle async operations through the event loop

console.log('First');
console.log('Second');
console.log('Third');
// All synchronous - executes in order

console.log('\n=== 2. CALL STACK ===\n');

// Call stack: where function execution happens (LIFO - Last In, First Out)

function third() {
  console.log('Inside third()');
}

function second() {
  console.log('Inside second()');
  third();
}

function first() {
  console.log('Inside first()');
  second();
}

console.log('Call Stack Demo:');
first();
// Stack: first() -> second() -> third() -> unwind

console.log('\n=== 3. BASIC ASYNC - SETTIMEOUT ===\n');

console.log('Start');

setTimeout(() => {
  console.log('Timeout callback');
}, 0); // Even with 0ms delay!

console.log('End');

// Output: Start -> End -> Timeout callback
// Why? Event loop!

console.log('\n=== 4. EVENT LOOP COMPONENTS ===\n');

console.log('Components:');
console.log('1. Call Stack - executes synchronous code');
console.log('2. Web APIs - handle async operations (setTimeout, fetch, etc.)');
console.log('3. Callback Queue (Task Queue) - macrotasks wait here');
console.log('4. Microtask Queue - promises, queueMicrotask wait here');
console.log('5. Event Loop - moves tasks from queues to call stack\n');

console.log('\n=== 5. TASKS vs MICROTASKS ===\n');

console.log('Task Queue (Macrotasks):');
console.log('- setTimeout, setInterval, setImmediate');
console.log('- I/O operations, UI rendering');
console.log('- Lower priority\n');

console.log('Microtask Queue:');
console.log('- Promises (.then, .catch, .finally)');
console.log('- queueMicrotask()');
console.log('- MutationObserver');
console.log('- Higher priority - executed before next task\n');

console.log('\n=== 6. EXECUTION ORDER EXAMPLE ===\n');

console.log('1. Synchronous');

setTimeout(() => {
  console.log('4. setTimeout (Task)');
}, 0);

Promise.resolve().then(() => {
  console.log('3. Promise (Microtask)');
});

console.log('2. Synchronous');

// Execution order:
// 1. All synchronous code runs first
// 2. Microtasks run (Promises)
// 3. Tasks run (setTimeout)

console.log('\n=== 7. COMPLEX EXAMPLE ===\n');

setTimeout(() => console.log('setTimeout 1'), 0);

Promise.resolve()
  .then(() => console.log('Promise 1'))
  .then(() => console.log('Promise 2'));

setTimeout(() => console.log('setTimeout 2'), 0);

Promise.resolve().then(() => console.log('Promise 3'));

console.log('Sync code');

// Output order:
// Sync code
// Promise 1
// Promise 3
// Promise 2
// setTimeout 1
// setTimeout 2

console.log('\n=== 8. NESTED TASKS AND MICROTASKS ===\n');

setTimeout(() => {
  console.log('Timeout 1');
  
  Promise.resolve().then(() => {
    console.log('Promise inside Timeout 1');
  });
}, 0);

Promise.resolve().then(() => {
  console.log('Promise 1');
  
  setTimeout(() => {
    console.log('Timeout inside Promise 1');
  }, 0);
});

console.log('Sync');

// Order:
// Sync
// Promise 1
// Timeout 1
// Promise inside Timeout 1
// Timeout inside Promise 1

console.log('\n=== 9. QUEUEMICROTASK ===\n');

console.log('Start');

queueMicrotask(() => {
  console.log('Microtask 1');
});

Promise.resolve().then(() => {
  console.log('Promise');
});

queueMicrotask(() => {
  console.log('Microtask 2');
});

console.log('End');

// Both queueMicrotask and Promises use microtask queue
// Executed in order they were added

console.log('\n=== 10. ASYNC/AWAIT AND EVENT LOOP ===\n');

async function asyncFunc() {
  console.log('Async function start');
  
  await Promise.resolve();
  // Everything after 'await' is like .then() - goes to microtask queue
  
  console.log('After await');
}

console.log('Before async');
asyncFunc();
console.log('After async call');

// Output:
// Before async
// Async function start
// After async call
// After await

console.log('\n=== 11. COMMON PITFALL: BLOCKING THE EVENT LOOP ===\n');

console.log('Blocking example:');

function heavyComputation() {
  let sum = 0;
  for (let i = 0; i < 1000000000; i++) {
    sum += i;
  }
  return sum;
}

console.log('Before heavy computation');
// heavyComputation(); // This would block everything!
console.log('After heavy computation');

// Solution: Break into chunks or use Web Workers

console.log('\n=== 12. REAL-WORLD SCENARIO ===\n');

// Simulating API call
function fetchData() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve('Data from API');
    }, 1000);
  });
}

console.log('Fetching data...');

fetchData().then(data => {
  console.log('Received:', data);
  return processData(data);
}).then(processed => {
  console.log('Processed:', processed);
});

function processData(data) {
  return data.toUpperCase();
}

console.log('Request sent, continuing with other work...');

console.log('\n=== 13. INTERVIEW CHALLENGE ===\n');

// Predict the output:

console.log('Challenge:');

setTimeout(() => console.log('A'), 0);

Promise.resolve()
  .then(() => console.log('B'))
  .then(() => console.log('C'));

console.log('D');

setTimeout(() => {
  console.log('E');
  Promise.resolve().then(() => console.log('F'));
}, 0);

Promise.resolve().then(() => {
  console.log('G');
  setTimeout(() => console.log('H'), 0);
});

console.log('I');

// Correct order: D, I, B, G, C, A, E, F, H

console.log('\n=== 14. VISUALIZATION ===\n');

console.log(`
Event Loop Flow:

1. Execute all synchronous code (call stack)
   ↓
2. Check Microtask Queue
   - Execute ALL microtasks
   - If microtasks add more microtasks, execute those too
   ↓
3. Check Task Queue (one task at a time)
   - Execute ONE task
   - Back to step 2 (check microtasks again)
   ↓
4. Render (if needed in browser)
   ↓
5. Repeat from step 2

Priority: Synchronous > Microtasks > Tasks
`);

console.log('\n=== 15. PROCESS.NEXTTICK (Node.js) ===\n');

// In Node.js, process.nextTick has even higher priority than microtasks
if (typeof process !== 'undefined' && process.nextTick) {
  console.log('Node.js specific:');
  
  setTimeout(() => console.log('setTimeout'), 0);
  
  Promise.resolve().then(() => console.log('Promise'));
  
  process.nextTick(() => console.log('nextTick'));
  
  console.log('Sync');
  
  // Order: Sync -> nextTick -> Promise -> setTimeout
}

console.log('\n=== KEY TAKEAWAYS ===\n');
console.log('1. JavaScript is single-threaded with async capabilities');
console.log('2. Event loop manages execution of code, events, and callbacks');
console.log('3. Call Stack executes synchronous code');
console.log('4. Microtasks (Promises) have higher priority than Tasks (setTimeout)');
console.log('5. ALL microtasks execute before the next task');
console.log('6. Understanding event loop is crucial for async programming');
console.log('7. Never block the event loop with heavy synchronous operations');

console.log('\n=== COMMON INTERVIEW QUESTIONS ===\n');
console.log('Q: Why does setTimeout(fn, 0) not execute immediately?');
console.log('A: It goes to task queue, waits for call stack to clear and microtasks to complete\n');

console.log('Q: What executes first - setTimeout or Promise?');
console.log('A: Promise (microtask) executes before setTimeout (task)\n');

console.log('Q: Can microtasks starve tasks?');
console.log('A: Yes! If microtasks keep adding microtasks, tasks never execute');
