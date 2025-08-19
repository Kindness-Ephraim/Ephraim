// Ecmascript 6
// 1. let keyword
let n = 10;
{
    let n =2; // Block-scoped variable
    console.log(n);
}
console.log(n);

// 2. const keyword
const p1 = 3.14159;
p1 =3; // Error: Assignment to constant variable

// 3. Arrow function: Arrow functions provide a concise syntax for writting function expressions and automatically bind this to the surrounding context
// Traditional funtion 
function add(a,b) {
    return a + b;
}
// Arrow funtion 
const add = (a, b) => a + b;

// 4.Destructuring Assignment: Destructuring in Javasript basically means the breaking down of a complex structure(objects or arrays) into simpler parts
// object Destructuring
const obj = { name: "Raj",age: 25 };
const { name, age} = obj;
console.log(name, age);

// Array Destructuring
const a = ["red", "blue", "green"];
const [first, second] = a;
console.log(first, second);

// 5. The spread (-) operator: The spread operator expands an array or object into individual elements or properties.
const n1 = [1, 2, 3,]
const n2 =[...n1, 4, 5];
console.log(n2);

// 6. The for/of loop: the for/of loop allows you to iterate over iterable objects like arrays,strings,maps, and set but in a short syntex as compared to other loops
const aa = ["apple", "banana", "cherry"];
for (const fruit of aa) {
    console.log(fruit);
}
// Iteratng over a string
const s = "hello";
for (const char of s) {
    console.log(char);
}

// 7. maps and sets: Maps store key-value paris where keys can be any data type.
const map = new map();
map.set("a", 1);
map.set("b", 2);
console.log(map.get("a"))

