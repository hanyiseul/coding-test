const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);

for(let i=0; i < input[0]; i++) {
    console.log(input[2*i+1]+input[2*i+2]);
}