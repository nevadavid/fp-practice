const { uppercase, addEnd } = require("./helpers");

function chain(input) {
  return {
    uppercase() {
      return chain(uppercase(input));
    },
    addEnd(char) {
      return chain(addEnd(input, char));
    },
    result() {
      return input;
    },
  };
}

console.log(chain("hello world").uppercase().addEnd("!").result()); // Hello world!
