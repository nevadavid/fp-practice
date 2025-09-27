const { addExclamation, trim, uppercase } = require("./helpers");

const pipe =
  (...fns) =>
  (input) =>
    fns.reduce((v, fn) => fn(v), input);

const pipeline = pipe(trim, uppercase, addExclamation);

console.log(pipeline(" hello world ")); // Hello world!
