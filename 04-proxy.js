/**
 * ========================================
 * JAVASCRIPT PROXY
 * ========================================
 * 
 * Proxy allows you to intercept and customize operations on objects.
 * It's a powerful meta-programming feature in JavaScript.
 * 
 * Common Interview Questions:
 * - What is a Proxy in JavaScript?
 * - What are Proxy traps/handlers?
 * - When would you use a Proxy?
 * - What's the difference between Proxy and Object.defineProperty?
 */

console.log('=== 1. BASIC PROXY CONCEPT ===\n');

// Proxy wraps an object and intercepts operations
// Syntax: new Proxy(target, handler)

const target = {
  message: 'Hello World'
};

const handler = {
  get: function(target, property) {
    console.log(`Getting property: ${property}`);
    return target[property];
  }
};

const proxy = new Proxy(target, handler);

console.log('Accessing proxy.message:');
console.log(proxy.message);

console.log('\n=== 2. COMMON TRAPS (HANDLERS) ===\n');

const person = {
  name: 'Alice',
  age: 30
};

const personProxy = new Proxy(person, {
  // Get trap - intercept property access
  get(target, property) {
    console.log(`Reading: ${property}`);
    return property in target ? target[property] : 'Property not found';
  },
  
  // Set trap - intercept property assignment
  set(target, property, value) {
    console.log(`Setting: ${property} = ${value}`);
    target[property] = value;
    return true; // Must return true for success
  },
  
  // Has trap - intercept 'in' operator
  has(target, property) {
    console.log(`Checking if ${property} exists`);
    return property in target;
  },
  
  // DeleteProperty trap - intercept delete operator
  deleteProperty(target, property) {
    console.log(`Deleting: ${property}`);
    delete target[property];
    return true;
  }
});

console.log('Get:', personProxy.name);
personProxy.city = 'New York'; // Set
console.log('Has:', 'age' in personProxy); // Has
delete personProxy.city; // Delete

console.log('\n=== 3. VALIDATION WITH PROXY ===\n');

// Common use case: validate data before setting

const validatedUser = new Proxy({}, {
  set(target, property, value) {
    if (property === 'age') {
      if (typeof value !== 'number') {
        throw new TypeError('Age must be a number');
      }
      if (value < 0 || value > 150) {
        throw new RangeError('Age must be between 0 and 150');
      }
    }
    
    if (property === 'email') {
      if (!value.includes('@')) {
        throw new Error('Invalid email format');
      }
    }
    
    target[property] = value;
    return true;
  }
});

try {
  validatedUser.name = 'Bob';
  validatedUser.age = 25;
  console.log('Valid user:', validatedUser);
  
  validatedUser.age = 'thirty'; // Will throw error
} catch (error) {
  console.log('Error:', error.message);
}

console.log('\n=== 4. READ-ONLY OBJECT ===\n');

function createReadOnly(target) {
  return new Proxy(target, {
    set() {
      throw new Error('This object is read-only');
    },
    deleteProperty() {
      throw new Error('Cannot delete properties from read-only object');
    }
  });
}

const config = createReadOnly({
  apiKey: 'secret123',
  timeout: 5000
});

console.log('Reading config:', config.apiKey);

try {
  config.apiKey = 'newKey'; // Will throw error
} catch (error) {
  console.log('Error:', error.message);
}

console.log('\n=== 5. LOGGING/DEBUGGING PROXY ===\n');

function createLogger(target, name) {
  return new Proxy(target, {
    get(target, property) {
      console.log(`[${name}] GET ${property} = ${target[property]}`);
      return target[property];
    },
    set(target, property, value) {
      console.log(`[${name}] SET ${property} = ${value}`);
      target[property] = value;
      return true;
    }
  });
}

const user = createLogger({ name: 'Charlie', score: 100 }, 'UserObject');
user.name; // Logged
user.score = 200; // Logged
user.level = 5; // Logged

console.log('\n=== 6. NEGATIVE ARRAY INDICES ===\n');

// Python-style negative indexing

function createArray(array) {
  return new Proxy(array, {
    get(target, property) {
      const index = Number(property);
      
      if (index < 0) {
        // Negative index: -1 = last element
        return target[target.length + index];
      }
      
      return target[property];
    }
  });
}

const arr = createArray(['a', 'b', 'c', 'd', 'e']);

console.log('arr[0]:', arr[0]);    // 'a'
console.log('arr[-1]:', arr[-1]);  // 'e' (last)
console.log('arr[-2]:', arr[-2]);  // 'd' (second to last)

console.log('\n=== 7. DEFAULT VALUES ===\n');

function withDefaults(target, defaults) {
  return new Proxy(target, {
    get(target, property) {
      return property in target ? target[property] : defaults[property];
    }
  });
}

const settings = withDefaults(
  { theme: 'dark' },
  { theme: 'light', language: 'en', notifications: true }
);

console.log('settings.theme:', settings.theme);              // 'dark' (from target)
console.log('settings.language:', settings.language);        // 'en' (from defaults)
console.log('settings.notifications:', settings.notifications); // true (from defaults)

console.log('\n=== 8. FUNCTION TRAPS ===\n');

// Proxy can also wrap functions

function sum(a, b) {
  return a + b;
}

const sumProxy = new Proxy(sum, {
  apply(target, thisArg, args) {
    console.log(`Calling function with args: ${args}`);
    const result = target.apply(thisArg, args);
    console.log(`Result: ${result}`);
    return result;
  }
});

sumProxy(5, 3);

console.log('\n=== 9. CONSTRUCTOR TRAP ===\n');

class Person {
  constructor(name) {
    this.name = name;
  }
}

const PersonProxy = new Proxy(Person, {
  construct(target, args) {
    console.log(`Creating new Person with args: ${args}`);
    return new target(...args);
  }
});

const newPerson = new PersonProxy('David');
console.log('Created:', newPerson);

console.log('\n=== 10. OBSERVABLE PATTERN ===\n');

// Notify observers when object changes

function createObservable(target, onChange) {
  return new Proxy(target, {
    set(target, property, value) {
      const oldValue = target[property];
      target[property] = value;
      onChange(property, oldValue, value);
      return true;
    }
  });
}

const observableUser = createObservable(
  { name: 'Eve', status: 'offline' },
  (property, oldValue, newValue) => {
    console.log(`Property "${property}" changed from "${oldValue}" to "${newValue}"`);
  }
);

observableUser.status = 'online';
observableUser.name = 'Eva';

console.log('\n=== 11. PRIVATE PROPERTIES ===\n');

// Simulate private properties (starting with _)

function createPrivate(target) {
  return new Proxy(target, {
    get(target, property) {
      if (property.startsWith('_')) {
        throw new Error(`Cannot access private property: ${property}`);
      }
      return target[property];
    },
    set(target, property, value) {
      if (property.startsWith('_')) {
        throw new Error(`Cannot modify private property: ${property}`);
      }
      target[property] = value;
      return true;
    },
    has(target, property) {
      if (property.startsWith('_')) {
        return false; // Hide private properties
      }
      return property in target;
    }
  });
}

const obj = createPrivate({
  publicProp: 'visible',
  _privateProp: 'hidden'
});

console.log('Public:', obj.publicProp);
console.log('Has publicProp:', 'publicProp' in obj);
console.log('Has _privateProp:', '_privateProp' in obj); // false

try {
  console.log(obj._privateProp); // Error
} catch (error) {
  console.log('Error:', error.message);
}

console.log('\n=== 12. REVOCABLE PROXY ===\n');

// Proxy that can be disabled

const revocable = Proxy.revocable(
  { data: 'sensitive' },
  {
    get(target, property) {
      return target[property];
    }
  }
);

console.log('Before revoke:', revocable.proxy.data);

revocable.revoke(); // Disable proxy

try {
  console.log(revocable.proxy.data); // Error
} catch (error) {
  console.log('After revoke - Error:', error.message);
}

console.log('\n=== 13. PERFORMANCE CONSIDERATIONS ===\n');

console.log('⚠️ Proxies add overhead:');
console.log('- Every operation goes through handler');
console.log('- Use for specific use cases, not everywhere');
console.log('- Consider alternatives for performance-critical code');

console.log('\n=== 14. ALL AVAILABLE TRAPS ===\n');

const allTraps = {
  get: 'Property access',
  set: 'Property assignment',
  has: '"in" operator',
  deleteProperty: '"delete" operator',
  apply: 'Function call',
  construct: '"new" operator',
  getPrototypeOf: 'Object.getPrototypeOf()',
  setPrototypeOf: 'Object.setPrototypeOf()',
  isExtensible: 'Object.isExtensible()',
  preventExtensions: 'Object.preventExtensions()',
  getOwnPropertyDescriptor: 'Object.getOwnPropertyDescriptor()',
  defineProperty: 'Object.defineProperty()',
  ownKeys: 'Object.keys(), Object.getOwnPropertyNames()'
};

console.log('Available traps:');
Object.entries(allTraps).forEach(([trap, description]) => {
  console.log(`  ${trap}: ${description}`);
});

console.log('\n=== KEY TAKEAWAYS ===\n');
console.log('1. Proxy intercepts operations on objects');
console.log('2. Use for validation, logging, access control');
console.log('3. Traps handle different operations (get, set, etc.)');
console.log('4. More powerful than Object.defineProperty');
console.log('5. Works on entire objects, including properties not yet defined');
console.log('6. Can proxy functions and constructors too');
console.log('7. Consider performance impact');

console.log('\n=== REAL-WORLD USE CASES ===\n');
console.log('✓ Data validation and type checking');
console.log('✓ Access control and security');
console.log('✓ Logging and debugging');
console.log('✓ Observable/reactive patterns (Vue.js 3 uses Proxy)');
console.log('✓ API mocking and testing');
console.log('✓ Caching and memoization');
console.log('✓ Default values and fallbacks');
