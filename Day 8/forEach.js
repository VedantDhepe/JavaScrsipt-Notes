let arr = [1,2,3,4,5];
let a =function print(el){
    console.log(el);
}
arr.forEach(a);



// function print(el){
//     console.log(el);
// }
// arr.forEach(print);


// arr.forEach(function(el){
//     console.log(el);
// });


// arr.forEach(el=>console.log(el));



let array = [
    student1 = {
        name : "Vedant",
        mark : 50
    },
    student2 = {
        name : "Yash",
        mark : 75
    }
];

array.forEach(function print(a){
    console.log(a);
});
array.forEach((el)=>console.log(el.mark));