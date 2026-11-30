const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const [H,M] = input;

if(M >= 45) {
    console.log(H, M-45);
} else {
    if(H === 0) {
        console.log("23", M+15);
    } else {
        console.log(H-1, M+15);
    }
}
