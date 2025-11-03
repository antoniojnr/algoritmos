let prompt = require('prompt-sync')();

let x = prompt('Digite um valor (maior que 2): ');

console.log(`Contando até ${x}`);

for (let i = 1; i <= x; i++) {
    console.log(i);
}