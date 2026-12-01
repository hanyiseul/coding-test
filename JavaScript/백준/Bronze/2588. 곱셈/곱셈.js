const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const [A, B] = input;

const a = Math.floor(B / 100);
const b = Math.floor((B / 10) % 10);
const c = Math.floor(B % 10);

console.log(A * c);
console.log(A * b);
console.log(A * a);
console.log(A * B);