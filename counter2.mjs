import { increment, decrement, getValue } from "./counter.js";

console.log(getValue());

increment();
increment();
console.log(getValue());

decrement();
console.log(getValue());