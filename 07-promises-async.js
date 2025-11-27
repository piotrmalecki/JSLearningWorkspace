/**
 * ========================================
 * PROMISES AND ASYNC/AWAIT
 * ========================================
 * 
 * Promises represent the eventual completion (or failure) of an
 * asynchronous operation and its resulting value.
 * 
 * Common Interview Questions:
 * - What is a Promise?
 * - What are Promise states?
 * - How does async/await work?
 * - How to handle errors in Promises?
 * - Difference between Promise.all, Promise.race, etc.?
 */

console.log('=== 1. PROMISE BASICS ===\n');

// Promise has 3 states: pending, fulfilled, rejected

const simplePromise = new Promise((resolve, reject) => {
  const success = true;
  
  if (success) {
    resolve('Success!');
  } else {
    reject('Failed!');
  }
});

simplePromise
  .then(result => console.log('Result:', result))
  .catch(error => console.log('Error:', error));

console.log('\n=== 2. ASYNC OPERATION ===\n');

function fetchData() {
  return new Promise((resolve, reject) => {
    console.log('Fetching data...');
    
    setTimeout(() => {
      const data = { id: 1, name: 'Sample Data' };
      resolve(data);
    }, 1000);
  });
}

console.log('Before fetch');
fetchData()
  .then(data => {
    console.log('Data received:', data);
  });
console.log('After fetch (non-blocking)');

console.log('\n=== 3. CHAINING PROMISES ===\n');

function step1() {
  return Promise.resolve('Step 1 complete');
}

function step2(message) {
  return Promise.resolve(`${message} -> Step 2 complete`);
}

function step3(message) {
  return Promise.resolve(`${message} -> Step 3 complete`);
}

step1()
  .then(result => {
    console.log(result);
    return step2(result);
  })
  .then(result => {
    console.log(result);
    return step3(result);
  })
  .then(result => {
    console.log(result);
  });

console.log('\n=== 4. ERROR HANDLING ===\n');

function mightFail() {
  return new Promise((resolve, reject) => {
    const random = Math.random();
    
    setTimeout(() => {
      if (random > 0.5) {
        resolve('Success!');
      } else {
        reject(new Error('Something went wrong'));
      }
    }, 500);
  });
}

mightFail()
  .then(result => console.log('Result:', result))
  .catch(error => console.log('Caught error:', error.message))
  .finally(() => console.log('Cleanup - always runs'));

console.log('\n=== 5. ASYNC/AWAIT ===\n');

// Syntactic sugar for Promises

async function fetchUserData() {
  console.log('Fetching user...');
  
  // Simulating API call
  const user = await new Promise(resolve => {
    setTimeout(() => {
      resolve({ id: 1, name: 'Alice' });
    }, 500);
  });
  
  console.log('User:', user);
  
  // Can await multiple times
  const posts = await new Promise(resolve => {
    setTimeout(() => {
      resolve(['Post 1', 'Post 2']);
    }, 500);
  });
  
  console.log('Posts:', posts);
  
  return { user, posts };
}

fetchUserData().then(data => {
  console.log('All data:', data);
});

console.log('\n=== 6. ERROR HANDLING WITH ASYNC/AWAIT ===\n');

async function fetchWithError() {
  try {
    const result = await new Promise((resolve, reject) => {
      setTimeout(() => {
        reject(new Error('API Error'));
      }, 300);
    });
    console.log(result);
  } catch (error) {
    console.log('Caught in try/catch:', error.message);
  }
}

fetchWithError();

console.log('\n=== 7. PROMISE.ALL ===\n');

// Wait for all promises to resolve

const promise1 = Promise.resolve(1);
const promise2 = Promise.resolve(2);
const promise3 = Promise.resolve(3);

Promise.all([promise1, promise2, promise3])
  .then(results => {
    console.log('Promise.all results:', results); // [1, 2, 3]
  });

// If any fails, entire Promise.all fails
const failingPromise = Promise.reject('Error!');

Promise.all([promise1, failingPromise, promise3])
  .then(results => console.log('Success:', results))
  .catch(error => console.log('Promise.all failed:', error));

console.log('\n=== 8. PROMISE.ALLSETTLED ===\n');

// Wait for all promises to settle (resolve or reject)

const mixed1 = Promise.resolve('Success 1');
const mixed2 = Promise.reject('Error 1');
const mixed3 = Promise.resolve('Success 2');

Promise.allSettled([mixed1, mixed2, mixed3])
  .then(results => {
    console.log('Promise.allSettled results:');
    results.forEach((result, index) => {
      console.log(`  ${index}:`, result);
    });
  });

console.log('\n=== 9. PROMISE.RACE ===\n');

// Returns first promise to settle

const slow = new Promise(resolve => {
  setTimeout(() => resolve('Slow'), 2000);
});

const fast = new Promise(resolve => {
  setTimeout(() => resolve('Fast'), 500);
});

Promise.race([slow, fast])
  .then(winner => {
    console.log('Promise.race winner:', winner); // Fast
  });

// Use case: timeout
function withTimeout(promise, ms) {
  const timeout = new Promise((_, reject) => {
    setTimeout(() => reject(new Error('Timeout')), ms);
  });
  
  return Promise.race([promise, timeout]);
}

console.log('\n=== 10. PROMISE.ANY ===\n');

// Returns first promise to fulfill (ignores rejections)

const p1 = Promise.reject('Error 1');
const p2 = new Promise(resolve => setTimeout(() => resolve('Success 2'), 600));
const p3 = Promise.reject('Error 3');

Promise.any([p1, p2, p3])
  .then(result => {
    console.log('Promise.any result:', result); // Success 2
  })
  .catch(error => {
    console.log('All rejected:', error);
  });

console.log('\n=== 11. PARALLEL vs SEQUENTIAL ===\n');

// Sequential (slower)
async function sequential() {
  console.log('Sequential start');
  const result1 = await new Promise(r => setTimeout(() => r('A'), 300));
  const result2 = await new Promise(r => setTimeout(() => r('B'), 300));
  const result3 = await new Promise(r => setTimeout(() => r('C'), 300));
  console.log('Sequential done:', result1, result2, result3);
}

// Parallel (faster)
async function parallel() {
  console.log('Parallel start');
  const [result1, result2, result3] = await Promise.all([
    new Promise(r => setTimeout(() => r('A'), 300)),
    new Promise(r => setTimeout(() => r('B'), 300)),
    new Promise(r => setTimeout(() => r('C'), 300))
  ]);
  console.log('Parallel done:', result1, result2, result3);
}

setTimeout(() => sequential(), 1000);
setTimeout(() => parallel(), 2500);

console.log('\n=== 12. PROMISE CHAINING vs ASYNC/AWAIT ===\n');

// Promise chaining (traditional)
function traditionalWay() {
  return fetch('https://api.example.com/user/1')
    .then(response => response.json())
    .then(user => {
      console.log('User:', user);
      return fetch(`https://api.example.com/posts/${user.id}`);
    })
    .then(response => response.json())
    .then(posts => {
      console.log('Posts:', posts);
    })
    .catch(error => {
      console.error('Error:', error);
    });
}

// Async/await (modern)
async function modernWay() {
  try {
    const userResponse = await fetch('https://api.example.com/user/1');
    const user = await userResponse.json();
    console.log('User:', user);
    
    const postsResponse = await fetch(`https://api.example.com/posts/${user.id}`);
    const posts = await postsResponse.json();
    console.log('Posts:', posts);
  } catch (error) {
    console.error('Error:', error);
  }
}

console.log('\n=== 13. CREATING RESOLVED/REJECTED PROMISES ===\n');

const resolved = Promise.resolve('Immediate success');
const rejected = Promise.reject('Immediate failure');

resolved.then(value => console.log('Resolved:', value));
rejected.catch(error => console.log('Rejected:', error));

// Thenable
const thenable = {
  then(resolve, reject) {
    resolve('Thenable value');
  }
};

Promise.resolve(thenable).then(value => {
  console.log('Thenable resolved:', value);
});

console.log('\n=== 14. COMMON MISTAKES ===\n');

// Mistake 1: Not returning promise in chain
console.log('Mistake 1: Forgetting to return');
Promise.resolve('Start')
  .then(value => {
    console.log(value);
    // Forgot to return!
    Promise.resolve('Middle');
  })
  .then(value => {
    console.log('Value:', value); // undefined!
  });

// Correct way
Promise.resolve('Start')
  .then(value => {
    console.log(value);
    return Promise.resolve('Middle'); // Return promise
  })
  .then(value => {
    console.log('Correct value:', value); // Middle
  });

// Mistake 2: Mixing async/await with .then()
async function mixedApproach() {
  // Confusing!
  const result = await fetch('https://api.example.com/data')
    .then(r => r.json())
    .catch(e => console.error(e));
  
  // Better: consistent style
  try {
    const response = await fetch('https://api.example.com/data');
    const data = await response.json();
  } catch (error) {
    console.error(error);
  }
}

console.log('\n=== 15. PROMISIFY CALLBACK ===\n');

// Convert callback-based function to promise

function callbackFunction(value, callback) {
  setTimeout(() => {
    callback(null, value * 2);
  }, 100);
}

function promisify(fn) {
  return function(...args) {
    return new Promise((resolve, reject) => {
      fn(...args, (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      });
    });
  };
}

const promisified = promisify(callbackFunction);

promisified(5).then(result => {
  console.log('Promisified result:', result); // 10
});

console.log('\n=== KEY TAKEAWAYS ===\n');
console.log('1. Promises have 3 states: pending, fulfilled, rejected');
console.log('2. Use .then() for success, .catch() for errors, .finally() for cleanup');
console.log('3. async/await is syntactic sugar for Promises');
console.log('4. await can only be used inside async functions');
console.log('5. Promise.all: wait for all (fails if any fails)');
console.log('6. Promise.allSettled: wait for all (never fails)');
console.log('7. Promise.race: first to settle wins');
console.log('8. Promise.any: first to fulfill wins');
console.log('9. Prefer parallel execution when possible');
console.log('10. Always handle errors with try/catch or .catch()');
