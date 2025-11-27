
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
