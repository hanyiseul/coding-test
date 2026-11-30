const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const [A,B,C] = input;

console.log((A+B)%C);
console.log(((A%C) + (B%C))%C);
console.log((A*B)%C);
console.log(((A%C) * (B%C))%C);