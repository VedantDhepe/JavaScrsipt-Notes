let arr = [1,2,3,4,5,6,7,8,9,10];
let even = arr.filter((el)=>el%2==0);
let odd = arr.filter((el)=>!(el%2==0));
console.log(even);
console.log(odd);
