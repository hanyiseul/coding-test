const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const number = input.slice(1);

console.log(Math.min(...number), Math.max(...number));