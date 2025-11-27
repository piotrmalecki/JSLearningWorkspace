/**
 * ========================================
 * ADVANCED JAVASCRIPT TOPICS
 * ========================================
 * 
 * Additional important concepts frequently asked in interviews:
 * - Debouncing & Throttling
 * - Currying
 * - Deep vs Shallow Copy
 * - Object Destructuring & Spread
 * - Array Methods (map, filter, reduce)
 * - Generator Functions
 * - Symbols
 * - WeakMap & WeakSet
 */

console.log('=== 1. DEBOUNCING ===\n');

// Debounce: Execute function only after a delay since last call

function debounce(func, delay) {
  let timeoutId;
  
  return function(...args) {
    clearTimeout(timeoutId);
    
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

// Usage: search input, resize events
const search = debounce((query) => {
  console.log('Searching for:', query);
}, 500);

search('a');
search('ab');
search('abc'); // Only this will execute after 500ms

console.log('\n=== 2. THROTTLING ===\n');

// Throttle: Execute function at most once per time period

function throttle(func, limit) {
  let inThrottle;
  
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

// Usage: scroll events, mouse movements
const handleScroll = throttle(() => {
  console.log('Scroll handler executed');
}, 1000);

// Simulating multiple calls
for (let i = 0; i < 5; i++) {
  handleScroll(); // Only first call executes
}

console.log('\n=== 3. CURRYING ===\n');

// Currying: Transform function with multiple args into sequence of functions

// Regular function
function add(a, b, c) {
  return a + b + c;
}

console.log('Regular:', add(1, 2, 3));

// Curried version
function addCurried(a) {
  return function(b) {
    return function(c) {
      return a + b + c;
    };
  };
}

console.log('Curried:', addCurried(1)(2)(3));

// Generic curry function
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    } else {
      return function(...moreArgs) {
        return curried.apply(this, args.concat(moreArgs));
      };
    }
  };
}

const curriedAdd = curry(add);
console.log('Generic curry:', curriedAdd(1)(2)(3));
console.log('Generic curry partial:', curriedAdd(1, 2)(3));

console.log('\n=== 4. DEEP vs SHALLOW COPY ===\n');

// Shallow copy
const original = {
  name: 'John',
  address: { city: 'NYC' }
};

const shallowCopy = { ...original };
shallowCopy.name = 'Jane';
shallowCopy.address.city = 'LA';

console.log('Original:', original); // address.city changed!
console.log('Shallow copy:', shallowCopy);

// Deep copy
const original2 = {
  name: 'John',
  address: { city: 'NYC' }
};

const deepCopy = JSON.parse(JSON.stringify(original2));
deepCopy.address.city = 'LA';

console.log('Original2:', original2); // address.city NOT changed
console.log('Deep copy:', deepCopy);

// Better deep copy (handles more cases)
function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }
  
  if (obj instanceof Date) {
    return new Date(obj);
  }
  
  if (obj instanceof Array) {
    return obj.map(item => deepClone(item));
  }
  
  if (obj instanceof Object) {
    const cloned = {};
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        cloned[key] = deepClone(obj[key]);
      }
    }
    return cloned;
  }
}

console.log('\n=== 5. DESTRUCTURING ===\n');

// Object destructuring
const user = {
  name: 'Alice',
  age: 30,
  address: {
    city: 'NYC',
    country: 'USA'
  }
};

const { name, age, address: { city } } = user;
console.log('Destructured:', name, age, city);

// Array destructuring
const [first, second, ...rest] = [1, 2, 3, 4, 5];
console.log('Array destructuring:', first, second, rest);

// Default values
const { missing = 'default' } = {};
console.log('Default value:', missing);

// Renaming
const { name: userName } = user;
console.log('Renamed:', userName);

console.log('\n=== 6. SPREAD & REST OPERATORS ===\n');

// Spread - expand array/object
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];
console.log('Spread arrays:', combined);

const obj1 = { a: 1, b: 2 };
const obj2 = { b: 3, c: 4 };
const merged = { ...obj1, ...obj2 };
console.log('Spread objects:', merged); // b: 3 (obj2 overwrites)

// Rest - collect remaining items
function sum(...numbers) {
  return numbers.reduce((acc, num) => acc + num, 0);
}

console.log('Rest params:', sum(1, 2, 3, 4, 5));

console.log('\n=== 7. ARRAY METHODS ===\n');

const numbers = [1, 2, 3, 4, 5];

// map - transform each element
const doubled = numbers.map(n => n * 2);
console.log('map:', doubled);

// filter - keep elements that pass test
const evens = numbers.filter(n => n % 2 === 0);
console.log('filter:', evens);

// reduce - accumulate to single value
const sum2 = numbers.reduce((acc, n) => acc + n, 0);
console.log('reduce:', sum2);

// find - first element that passes test
const found = numbers.find(n => n > 3);
console.log('find:', found);

// some - at least one passes test
const hasEven = numbers.some(n => n % 2 === 0);
console.log('some:', hasEven);

// every - all pass test
const allPositive = numbers.every(n => n > 0);
console.log('every:', allPositive);

// forEach - execute for each (no return value)
numbers.forEach(n => console.log('forEach:', n));

console.log('\n=== 8. GENERATOR FUNCTIONS ===\n');

// Generators can pause and resume execution

function* numberGenerator() {
  console.log('Start');
  yield 1;
  console.log('After 1');
  yield 2;
  console.log('After 2');
  yield 3;
  console.log('End');
}

const gen = numberGenerator();
console.log('next():', gen.next()); // { value: 1, done: false }
console.log('next():', gen.next()); // { value: 2, done: false }
console.log('next():', gen.next()); // { value: 3, done: false }
console.log('next():', gen.next()); // { value: undefined, done: true }

// Infinite sequence
function* infiniteSequence() {
  let i = 0;
  while (true) {
    yield i++;
  }
}

const infinite = infiniteSequence();
console.log('Infinite:', infinite.next().value); // 0
console.log('Infinite:', infinite.next().value); // 1

console.log('\n=== 9. SYMBOLS ===\n');

// Symbols are unique and immutable

const sym1 = Symbol('description');
const sym2 = Symbol('description');

console.log('Symbols equal?:', sym1 === sym2); // false (unique!)

// Use case: unique object keys
const SECRET_KEY = Symbol('secret');
const obj = {
  public: 'visible',
  [SECRET_KEY]: 'hidden'
};

console.log('Object keys:', Object.keys(obj)); // Only 'public'
console.log('Symbol value:', obj[SECRET_KEY]); // 'hidden'

// Well-known symbols
const iterableObj = {
  data: [1, 2, 3],
  [Symbol.iterator]() {
    let index = 0;
    const data = this.data;
    
    return {
      next() {
        if (index < data.length) {
          return { value: data[index++], done: false };
        }
        return { done: true };
      }
    };
  }
};

for (const value of iterableObj) {
  console.log('Iterable value:', value);
}

console.log('\n=== 10. WEAKMAP & WEAKSET ===\n');

// WeakMap: keys must be objects, allows garbage collection

const weakMap = new WeakMap();
let objKey = { id: 1 };

weakMap.set(objKey, 'value');
console.log('WeakMap get:', weakMap.get(objKey));

// When objKey is no longer referenced, it can be garbage collected
objKey = null; // Value in WeakMap also becomes collectable

// WeakSet: similar for sets
const weakSet = new WeakSet();
let obj3 = { data: 'test' };

weakSet.add(obj3);
console.log('WeakSet has:', weakSet.has(obj3));

console.log('\n=== 11. OPTIONAL CHAINING ===\n');

const data = {
  user: {
    name: 'Alice'
    // address not defined
  }
};

// Without optional chaining
// console.log(data.user.address.city); // Error!

// With optional chaining
console.log('Optional chaining:', data.user?.address?.city); // undefined

// Function calls
const result = data.user?.getName?.(); // undefined (no error)
console.log('Optional function call:', result);

console.log('\n=== 12. NULLISH COALESCING ===\n');

// ?? returns right side only if left is null/undefined

const value1 = 0 ?? 'default';
console.log('With 0:', value1); // 0 (not null/undefined)

const value2 = null ?? 'default';
console.log('With null:', value2); // 'default'

const value3 = undefined ?? 'default';
console.log('With undefined:', value3); // 'default'

// Compare with ||
const value4 = 0 || 'default';
console.log('|| with 0:', value4); // 'default' (0 is falsy)

console.log('\n=== 13. PRIVATE CLASS FIELDS ===\n');

class Counter {
  #count = 0; // Private field
  
  increment() {
    this.#count++;
  }
  
  getCount() {
    return this.#count;
  }
}

const counter = new Counter();
counter.increment();
console.log('Count:', counter.getCount()); // 1
// console.log(counter.#count); // SyntaxError

console.log('\n=== 14. BIGINT ===\n');

// BigInt for large integers beyond Number.MAX_SAFE_INTEGER

const bigNum = 9007199254740991n; // 'n' suffix
const bigNum2 = BigInt(9007199254740991);

console.log('BigInt:', bigNum);
console.log('BigInt operation:', bigNum + 1n);

// Cannot mix BigInt with regular numbers
// console.log(bigNum + 1); // TypeError

console.log('\n=== KEY TAKEAWAYS ===\n');
console.log('✓ Debounce: delay execution until pause');
console.log('✓ Throttle: limit execution frequency');
console.log('✓ Currying: transform multi-arg function');
console.log('✓ Deep copy: fully independent clone');
console.log('✓ Destructuring: extract values cleanly');
console.log('✓ Generators: pausable functions');
console.log('✓ Symbols: unique identifiers');
console.log('✓ WeakMap/WeakSet: garbage-collectable collections');
