const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);

const max = Math.max(...input);
const idx = input.indexOf(max);

console.log(max, idx+1);