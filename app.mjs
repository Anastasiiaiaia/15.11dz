import { add, subtract, multiply, divide } from "./math.mjs";
import { toUpperCase, toLowerCase } from "./string.mjs";
import { addValue, removeLast } from "./array.mjs";

console.log(add(5, 10));
console.log(subtract(10, 5));
console.log(multiply(5, 10));
console.log(divide(10, 5));

console.log(toUpperCase("hello, world!"));
console.log(toLowerCase("HELLO, world!"));

let arr = [1, 2, 3, 4, 5];
console.log(arr);
console.log(addValue(arr, 6));
console.log(removeLast(arr));
