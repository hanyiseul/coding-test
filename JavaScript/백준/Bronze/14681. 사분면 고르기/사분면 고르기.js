const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const [X, Y] = input;

if(X > 0 && Y > 0) {
  console.log(1);
} else if(X < 0 && Y > 0) {
  console.log(2);
} else if(X < 0 && Y < 0) {
  console.log(3);
} else if(X > 0 && Y < 0) {
  console.log(4);
}