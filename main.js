// for (let i = 0; i < 5; i++){
//     console.log(i);
// }

let sumNum = 0;
for (let i = 1; i < 11; i++){
    if (i % 2 == 0) console.log(i);
    sumNum += i;
}
console.log(sumNum);

let count = 0;
while (count < 3){
    console.log("Count:", count);
    count++
}

let number = 5;
while (number > 0){
    console.log(number);
    number--;
}

let doValue = 0;
do {
    console.log("Value:", doValue);
    doValue++;
} while (doValue < 3);

for (let i = 0; i < 10; i++){
    if (i === 5) {
        break;
    }
    console.log(i);
}

for (let i = 1; i < 11; i++){
    if (i === 5) continue
    console.log(i);
}

for (let i = 1; i <= 3; i++){
    for (let j = 1; j <= 3; j++){
        console.log(`i = ${i}, j = ${j}`);
    }
}

for (let i = 1; i <= 4; i++){
    let str1 = "";
    for (let j = 1; j <= i; j++){
        str1 += "*"
    }
    console.log(str1);
}

function sum(a, b){
    return a + b;
}

function multiply(a, b){
    return a * b
}
console.log(multiply(19, 11));

function sayHello(name){
    console.log(`Hello, ${name}!`)
}
sayHello("Olesya");

function printInfo(name, age){
    console.log(`Name: ${name}`);
    console.log(`Age: ${age}`);
}
printInfo("Olesya", 19);

function greet(name = "Гость"){
    console.log("Привет, " + name);
}
greet();
greet("Маша");

function calculateDiscount(price, percent = 10){
    return price + price * percent / 100
}
console.log(calculateDiscount(100, 5));
console.log(calculateDiscount(100));

const add = function (a, b){
    return a + b;
};
console.log(add(2, 3));

function makeCounter(){
    let count = 0;
    return function () {
        count++;
        return count;
    };
}
const counter = makeCounter();
console.log(counter());
console.log(counter());
console.log(counter());

function sumFunc(a, b){
    return a + b;
}
const sumFunc2 = (a, b) => a + b;
const double = x => x * 2;
const sumFunc3 = (a, b) => a + b;
const sayGreeting = () => console.log("Hello");
const square = x => x * x;
const calculate = (a, b) => {
    let result = a + b;
    return result * 2;
}

