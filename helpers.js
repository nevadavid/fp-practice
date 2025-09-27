export const trim = (input) => input.trim();

export const uppercase = (input) =>
  input.charAt(0).toUpperCase() + input.slice(1);

export const addExclamation = (input) => `${input}!`;

export const addEnd = (input, char) => `${input}${char}`;
