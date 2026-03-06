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

let numbersArr = [1, 2, 3, 4, 5];
console.log(numbersArr);
console.log(numbersArr[0]);
console.log(numbersArr[1]);

let colors = [
    "Red",
    "Yellow",
    "White"
];
console.log(colors[0], colors[2]);
colors[1] = "Orange";
colors.forEach(color => {
    console.log(color);
});

console.log(numbersArr.length);
numbersArr.push(10);
console.log(numbersArr);
numbersArr.pop();
console.log(numbersArr);

let students = [];
students.push("Маша");
students.push("Вика");
students.push("Олеся");
students.pop();
console.log(students);

let number2 = [10, 20, 30];
for (let i = 0; i < number2.length; i++){
    console.log(number2[i]);
}
for (let value of number2){
    console.log(value);
}

let mixedArray = [1, "Text", true, 3.14];
console.log(mixedArray);

console.log(numbersArr.includes(1));
console.log(numbersArr.indexOf(2));
// console.log(fruits.includes("яблоко"));
// console.log(fruits.includes("манго"));

let city = ["Volgograd", "Moscow"];
if (city.includes("Moscow")) console.log(city.indexOf("Moscow"));

let user2 = {
    name: "Ivan",
    age: 20,
    isStudent: true,
    sayHello: function () {
        console.log(`Hello, my name is ${this.name}`);
    },
};
console.log(user2);
console.log(user2.name);
console.log(user2.age);
console.log(user2["name"]);

let book = {
    title: "Sword",
    author: "Agari",
    year: "1978",
};
console.log(book.title);
console.log(book.author);
console.log(book.year);
book.year = "1999"
console.log(book.year);

user2.age = 30;
user2.name = "Маша";
delete user2.isStudent;
console.log(user2);
user2.sayHello();

let car = {
    brand: "Toy",
    year: "2013",
    getInfo() {
        console.log(`Brand: ${this.brand}`);
        console.log(`Year: ${this.year}`);
    },
};
car.getInfo();

for (let key in user2) {
    console.log(key + ": " + user2[key]);
}

let product = {
    name: "bread",
    data: "06-03-2000",
};
for (let key in product) {
    console.log(key + ": " + product[key]);
}

let student = {
    name: "Маша",
    skills: ["HTML", "CSS", "JS"],
    address: {
        city: "Волжский",
        street: "Пушкино",
        house: "Колотушкино",
    },
};
console.log(student.skills[0]);
console.log(student.address.city);