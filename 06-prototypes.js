/**
 * ========================================
 * PROTOTYPES AND INHERITANCE
 * ========================================
 * 
 * JavaScript uses prototypal inheritance. Every object has a prototype,
 * and can inherit properties and methods from it.
 * 
 * Common Interview Questions:
 * - What is the prototype chain?
 * - How does inheritance work in JavaScript?
 * - Difference between __proto__ and prototype?
 * - What is Object.create()?
 */

console.log('=== 1. BASIC PROTOTYPE ===\n');

// Every object has a prototype (except Object.prototype)
const obj = {};
console.log('Object prototype:', Object.getPrototypeOf(obj));
console.log('Is Object.prototype?:', Object.getPrototypeOf(obj) === Object.prototype);

console.log('\n=== 2. CONSTRUCTOR FUNCTION PROTOTYPE ===\n');

function Person(name, age) {
  this.name = name;
  this.age = age;
}

// Methods on prototype (shared by all instances)
Person.prototype.greet = function() {
  return `Hello, I'm ${this.name}`;
};

Person.prototype.getAge = function() {
  return this.age;
};

const person1 = new Person('Alice', 25);
const person2 = new Person('Bob', 30);

console.log(person1.greet()); // Hello, I'm Alice
console.log(person2.greet()); // Hello, I'm Bob

// Both share the same prototype
console.log('Same prototype?:', 
  Object.getPrototypeOf(person1) === Object.getPrototypeOf(person2)); // true

console.log('\n=== 3. PROTOTYPE vs __proto__ ===\n');

// prototype: property of constructor functions
console.log('Person.prototype:', Person.prototype);

// __proto__: actual prototype of an object
console.log('person1.__proto__:', person1.__proto__);
console.log('Are they same?:', person1.__proto__ === Person.prototype); // true

console.log('\n=== 4. PROTOTYPE CHAIN ===\n');

function Animal(name) {
  this.name = name;
}

Animal.prototype.eat = function() {
  return `${this.name} is eating`;
};

function Dog(name, breed) {
  Animal.call(this, name); // Call parent constructor
  this.breed = breed;
}

// Inherit from Animal
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog; // Fix constructor reference

Dog.prototype.bark = function() {
  return `${this.name} says woof!`;
};

const myDog = new Dog('Rex', 'Labrador');

console.log(myDog.name);    // Rex (own property)
console.log(myDog.breed);   // Labrador (own property)
console.log(myDog.bark());  // Rex says woof! (Dog.prototype)
console.log(myDog.eat());   // Rex is eating (Animal.prototype)

// Prototype chain: myDog -> Dog.prototype -> Animal.prototype -> Object.prototype -> null
console.log('\nPrototype chain:');
let proto = myDog;
let level = 0;
while (proto !== null) {
  console.log(`Level ${level}:`, proto.constructor?.name || 'null');
  proto = Object.getPrototypeOf(proto);
  level++;
}

console.log('\n=== 5. OBJECT.CREATE() ===\n');

// Create object with specific prototype
const animal = {
  eat() {
    return `${this.name} is eating`;
  }
};

const cat = Object.create(animal);
cat.name = 'Whiskers';
cat.meow = function() {
  return `${this.name} says meow!`;
};

console.log(cat.eat());  // Inherited from animal
console.log(cat.meow()); // Own method

console.log('\n=== 6. CHECKING PROPERTIES ===\n');

function Car(brand) {
  this.brand = brand;
}

Car.prototype.type = 'vehicle';

const myCar = new Car('Toyota');
myCar.color = 'red';

// hasOwnProperty - only own properties
console.log('myCar.hasOwnProperty("brand"):', myCar.hasOwnProperty('brand'));   // true
console.log('myCar.hasOwnProperty("type"):', myCar.hasOwnProperty('type'));     // false
console.log('myCar.hasOwnProperty("color"):', myCar.hasOwnProperty('color'));   // true

// in operator - includes prototype chain
console.log('"brand" in myCar:', 'brand' in myCar); // true
console.log('"type" in myCar:', 'type' in myCar);   // true

console.log('\n=== 7. CLASS SYNTAX (ES6) ===\n');

// Modern syntax for prototypes
class Vehicle {
  constructor(type) {
    this.type = type;
  }
  
  move() {
    return `${this.type} is moving`;
  }
}

class Bicycle extends Vehicle {
  constructor(brand) {
    super('bicycle'); // Call parent constructor
    this.brand = brand;
  }
  
  pedal() {
    return `Pedaling the ${this.brand}`;
  }
}

const myBike = new Bicycle('Trek');
console.log(myBike.move());  // Inherited
console.log(myBike.pedal()); // Own method

// Under the hood, classes use prototypes!
console.log('Is prototype?:', myBike.__proto__ === Bicycle.prototype); // true

console.log('\n=== 8. MODIFYING BUILT-IN PROTOTYPES ===\n');

// ⚠️ Generally not recommended, but good to know

// Add method to Array prototype
Array.prototype.last = function() {
  return this[this.length - 1];
};

const arr = [1, 2, 3, 4, 5];
console.log('arr.last():', arr.last()); // 5

// This affects ALL arrays!
console.log('[10, 20, 30].last():', [10, 20, 30].last()); // 30

console.log('\n=== 9. PROTOTYPE POLLUTION (SECURITY) ===\n');

console.log('⚠️ Security concern: Prototype pollution');
console.log('Never trust user input when setting object properties:');
console.log('');
console.log('// Dangerous!');
console.log('function merge(target, source) {');
console.log('  for (let key in source) {');
console.log('    target[key] = source[key]; // Can modify __proto__!');
console.log('  }');
console.log('}');
console.log('');
console.log('// Safer:');
console.log('function merge(target, source) {');
console.log('  for (let key in source) {');
console.log('    if (source.hasOwnProperty(key)) {');
console.log('      target[key] = source[key];');
console.log('    }');
console.log('  }');
console.log('}');

console.log('\n=== 10. OBJECT.SETPROTOTYPEOF ===\n');

const parent = {
  greet() {
    return 'Hello from parent';
  }
};

const child = {
  name: 'Child'
};

Object.setPrototypeOf(child, parent);

console.log(child.name);    // Own property
console.log(child.greet()); // Inherited from parent

// ⚠️ Performance: setPrototypeOf is slow, use Object.create instead

console.log('\n=== 11. INSTANCEOF ===\n');

// Check if object is instance of constructor

console.log('myDog instanceof Dog:', myDog instanceof Dog);       // true
console.log('myDog instanceof Animal:', myDog instanceof Animal); // true
console.log('myDog instanceof Object:', myDog instanceof Object); // true

class MyClass {}
const instance = new MyClass();
console.log('instance instanceof MyClass:', instance instanceof MyClass); // true

console.log('\n=== 12. PROPERTY SHADOWING ===\n');

const parentObj = {
  value: 10,
  getValue() {
    return this.value;
  }
};

const childObj = Object.create(parentObj);
childObj.value = 20; // Shadows parent's value

console.log('childObj.value:', childObj.value);        // 20 (own)
console.log('parentObj.value:', parentObj.value);      // 10 (unchanged)
console.log('childObj.getValue():', childObj.getValue()); // 20

console.log('\n=== 13. PERFORMANCE TIPS ===\n');

console.log('✓ Methods on prototype (shared) vs instance (duplicated):');

// Bad: Methods in constructor (duplicated for each instance)
function BadExample(name) {
  this.name = name;
  this.greet = function() { // New function for EACH instance!
    return `Hello, ${this.name}`;
  };
}

// Good: Methods on prototype (shared)
function GoodExample(name) {
  this.name = name;
}
GoodExample.prototype.greet = function() { // Shared by all instances
  return `Hello, ${this.name}`;
};

const bad1 = new BadExample('A');
const bad2 = new BadExample('B');
console.log('Different functions?:', bad1.greet !== bad2.greet); // true (waste!)

const good1 = new GoodExample('A');
const good2 = new GoodExample('B');
console.log('Same function?:', good1.greet === good2.greet); // true (efficient!)

console.log('\n=== KEY TAKEAWAYS ===\n');
console.log('1. Every object has a prototype (except Object.prototype)');
console.log('2. Prototype chain: object -> prototype -> prototype -> ... -> null');
console.log('3. prototype: property of constructor functions');
console.log('4. __proto__: actual prototype of an object');
console.log('5. Use Object.create() for prototypal inheritance');
console.log('6. Classes are syntactic sugar over prototypes');
console.log('7. Methods on prototype are shared (memory efficient)');
console.log('8. Be careful modifying built-in prototypes');
