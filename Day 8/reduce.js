// only one output from the array
// In each step it assigns return value to first argunment;
// first argunment is known as accumulator;
let arr = [1,2,3,4,5];
let a = arr.reduce((sum,i)=>(sum + i));
console.log(a);

// find max in array 

let array = [1,3,2,5,76,4];
let max = array.reduce((max,i)=>{
    if(i<max){
        return max;
    }
    return i;
});
console.log(max);


