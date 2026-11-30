const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const [N] = input;

if((N%4 === 0 && N%100 !== 0) || N%400 === 0) {
    console.log("1");
} else {
    console.log("0");
}