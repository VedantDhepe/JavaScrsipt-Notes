function sum(a,b=4){
    return a+b;
}
console.log(sum(5));
console.log(sum(2,3));

//Illustration 2--->

function sum1(a= 3,b){
    return a+b;
}

console.log(sum1(4,3));
console.log(sum1(2));    // Wrong Approach
