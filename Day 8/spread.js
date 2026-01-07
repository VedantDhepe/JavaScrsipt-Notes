let arr = [1,2,3,4,5,6];
let str = "Vedant Dhepe";

console.log(arr);
console.log(str,"\n\n\n");

// Spreading each element with the use of spread ---> three dots

console.log(...arr);
console.log(...str);


// Spread (array literals)
let a = [1,3,5,7];
let b = [2,4,6,8];
let c = [...a];

let join = [...a, ...b];

let char = [..."Hello"];

console.log( "\n\n\n" + c+"\n\n\n"+join + "\n\n\n" + char + "\n\n\n");



// Spread for object literal

let data = {
    name:"Vedant",
    age:19
}

let datacopy = {...data};

let dataAddCopy = {...datacopy, id: 32};  // also add new key-value to object
console.log(datacopy);
console.log(dataAddCopy);
