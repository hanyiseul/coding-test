const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/);

let num = 0;
for(let i = 0; i < input[1].length; i++) {
  num += Number(input[1][i]);
}

console.log(num);