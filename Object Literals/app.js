const item = {
    name: "Car",
    price: 200,
    color:["red","blue","orange","purple","Silver"],
    123: 45
};
console.log(item);
console.log(item.name);
console.log(item.color);
console.log(item.color[4]);
console.log("\n\n\n");



console.log(item["price"]);
console.log(item["123"]);
console.log("\n\n\n");

let amount = "price";
console.log(item[amount]);
console.log(item["price"]);
console.log("\n\n\n");



// JavaScript automatically makes key as string;
// Even integer keys are also made as string in js
// Example..  123 in item is a string not an integer.
console.log(item[123]);
console.log(item["123"]);
// we cannot use dot operator to use int as string, it can only convert alphabets to string....
console.log("\n\n\n");



// Modify, add and delete key-value pair.
item.name = "Truck";

item.size = 50;
console.log(item);

delete item[123];
delete item.color;
console.log(item);
console.log("\n\n\n");



// Nested Object literals
const info = {
    student1 : {
        name : "Vedant",
        age : 19
    },
    student2 :{
        name : "Sreyash",
        age : 24
    },
    student3:{
        name:"Pawan",
        age : 20
    }
};

console.log(info);
console.log(info.student1);
console.log(info.student2.age);
info.student3.age = 25;
console.log(info);

//Math object in JS
console.log(Math.PI);
console.log(Math.E);
console.log(Math.abs(-12));
console.log((Math.pow(2,3)));
console.log(Math.floor(2.54));
console.log(Math.floor(-2.14)); // Ye Dekh
console.log(Math.ceil(2.14));
console.log(Math.ceil(2.14));  // Ye Bhi Dekh
console.log(Math.random());   // Ye toh Badhiya hai


// generate a random number from range (1 to 10);
let step1 = Math.random();
let step2 = step1*10;
let step3 = Math.ceil(step2);
console.log("A random number from 1 to 100 is ",step3);

//Math.floor(Math.random()*10)   //--> for 0 to 9
//Math.ceil(Math.random()*10)    //--> for 1 to 10
console.log("\n\n\n");


//For random numbers from 1 to 5
console.log(Math.ceil(Math.random()*5));
//For random numbers from 11 to 15
console.log(Math.floor(Math.random()*5) + 11);
console.log("\n\n\n");


//Game to guess random integer.
/*
const max = prompt("Give a maximum limit of a random number");
const random = Math.ceil(Math.random()*max);
let guess = prompt("Guess a number upto "+max);
while(true){
    if(guess == "quit"){
        console.log("Quiting the Game\nGame Ended...");
        break;
    }
    else if(guess < random){
        guess = prompt("Your guess was small! Guess Again");
    }
    else if(guess>random){
        guess = prompt("Your guess was large! Guess Again");
    }
    else{
        console.log("Congratulations! The correct number is "+random);
        break;
    }
}
*/