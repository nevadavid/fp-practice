const { addEnd } = require("./helpers");

const curry = (fn) => (a) => (b) => fn(a, b);

const curried = curry(addEnd);

console.log(curried("Hello world")("!")); // Hello world!
