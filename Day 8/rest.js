// rest allow a function to take multiple argunments by just ...args in argunment

// find minimum
function min(...args){
    return args.reduce((min,i)=>{
        if(min>i){
            return i;
        }
        return min;
    });
}
console.log(min(2,3,2,4,5,2,66,32,1));


// we can add our own variable at starting 

function sum(message, ...args){
    console.log(message);
    return args.reduce((sum,i)=>sum+i);
};
console.log(sum("This function returns the sum of all argunments",2,3,4,5));

