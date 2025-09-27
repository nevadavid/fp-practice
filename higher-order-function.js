const { addEnd } = require("./helpers");

const makeFn =
  (fn) =>
  (...args) =>
    fn(...args);

const fn = makeFn(addEnd);

console.log(fn("Hello world", "!")); // Hello world!
