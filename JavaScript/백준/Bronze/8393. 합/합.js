const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);

let add = 0;
for(let i = 1; i <= input[0]; i++) {
  add += i;
}
console.log(add);