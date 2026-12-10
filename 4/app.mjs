import { emailCheck, phoneCheck, lengthCheck } from "./validator.mjs";

console.log(emailCheck("email@gmail.com"));
console.log(emailCheck("email"));
console.log(phoneCheck("+380111111111"));
console.log(phoneCheck("123"));
console.log(lengthCheck("Hello", 5));
console.log(lengthCheck("Hello", 6));
console.log(lengthCheck("Hi", 9));