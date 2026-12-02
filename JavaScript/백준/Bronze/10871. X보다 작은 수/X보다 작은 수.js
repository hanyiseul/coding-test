const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const [N, X] = input;

for(let i = 2; i < input.length; i++) {
  if(input[i] < X) {
    console.log(input[i]);
  }
}