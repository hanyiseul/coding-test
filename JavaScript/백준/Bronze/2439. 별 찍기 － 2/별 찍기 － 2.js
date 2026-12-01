const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const [N] = input;

for(let i=0; i < N; i++) {
    console.log(" ".repeat(N-1-i) + "*".repeat(i+1)); 
}