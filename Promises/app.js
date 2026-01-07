// //  ***********Callback Hell (Nested Code)********
// let h2 = document.querySelector("h2");
// function changeColor2(color,time,nextChange){
//     setTimeout(()=>{
//         h2.style.color = color;
//         if(nextChange) nextChange();
//     },time);
// }

// changeColor2("red" , 1000,()=>{
//     changeColor2("green",1000,()=>{
//         changeColor2("yellow",1000)
//     })
// });
///////********************************************************************************************************* */
// //Callback hell
// function saveDB(data, success,failure){
//     let speed = Math.floor(Math.random() *10) +1;
//     if(speed > 4){
//         success();
//     }
//     else{
//         failure();
//     }
// }

// saveDB("data1",()=>{
//     console.log("success1");
//     saveDB("data2",()=>{
//         console.log("Success2");
//         saveDB("data3", ()=>{
//             console.log("Success3");
//         }, ()=>{
//             console.log("failure3");
//         });
//     },()=>{
//         console.log("failure2");
//     });
// }, ()=>{
//     console.log("failure1");
// });

// **********************************************************

// // Promise --> It is an Object
// // There are 2 parameters/attributes to Promise resolve and reject, we can give any name to them but standard is resolve and reject.
// // There are 3 states of promise fullfilled,rejected(error), pending.
// // We can store promise Result in resolve("  ") and reject(" ");
// function addToDB(data){
//     return new Promise((resolve,reject)=>{
//         let internetSpeed = Math.floor(Math.random()*10)+1;
//         if(internetSpeed>4){
//             resolve("Request Fullfilled");
//             console.log("Your data is " , data);
//         }
//         else{
//             reject("Request rejected");
//             console.log("Your data is not saved");
//         }
//     });
// }
// addToDB("\"There are so many nice flowers today for Morning Program\"");

// //***************************************************Using then() and catch()

// function addToDB1(data){
//     return new Promise((resolve,reject)=>{
//         let internetSpeed = Math.floor(Math.random()*10)+1;
//         if(internetSpeed>4){
//             resolve("Request Fullfilled");
//         }
//         else{
//             reject("Request rejected");
//         }
//     });
// }
// let request = addToDB1("\"There are so many nice flowers today for Morning Program\"");
// request
// .then(()=>{
//     console.log("This is the first then()");
// })
// .catch(()=>{
//     console.log("This is catch()")
// });

// //*****************************************************Using promise chaining
// function addToDB2(data){
//     return new Promise((resolve,reject)=>{
//         let internetSpeed = Math.floor(Math.random()*10)+1;
//         if(internetSpeed>4){
//             resolve("Request Fullfilled");
//         }
//         else{
//             reject("Request rejected");
//         }
//     });
// }
// addToDB2("\"There are so many nice flowers today for Morning Program\"")
// .then(()=>{
//     console.log("This is the first then()");
//     addToDB2("This are so many nice scents for the Morning Program")
//     .then(()=>{
//         console.log("This is the second then() for 2nd data");
//     })
//     .catch(()=>{
//         console.log("This is inner  catch()")
//     });
// })
// .catch(()=>{
//     console.log("This is catch()")
// });

// // *********************************Another way to write (OPTIMIZATION) 
// //                                  1)We can return nested promise
// //                                  2)We can console resolve/reject message as result/error by adding parameter to 
// //                                  arrow funct of then()/catch():-

// function addToDB2(data){
//         return new Promise((resolve,reject)=>{
//             let internetSpeed = Math.floor(Math.random()*10)+1;
//             if(internetSpeed>4){
//                 resolve("Request Fullfilled");
//             }
//             else{
//                 reject("Request rejected");
//             }
//         });
//     }

// addToDB2("Vedant")
// .then((result)=>{
//     console.log(result);
//     console.log("This is first then()");
//     return addToDB2("Dhepe")
// })
// .then((result)=>{
//     console.log(result);
//     console.log("This is 2nd then()")
//     }
// )
// .catch((error)=>{
//     console.log(error);
//     console.log("This is catch()");
// })

// //********************************************************************************************** */
// // Refactoring Old code (color);

// let h2 = document.querySelector("h2");
// function changeColor2(color,time){
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             h2.style.color = color;
//             resolve("Color changed");
//         },time)
//     });
// }

// let a = changeColor2("red",1000)
// .then((result)=>{
//     console.log(result);
//     return changeColor2("green",1000);
// })
// .then((result)=>{
//     console.log(result);
//     return changeColor2("yellow", 1000);
// })
// .then((result)=>{
//     console.log(result);
//     return changeColor2();
// })

// //*************************************************************** */
// // async keyword :- Async keyword of js makes a function asynchronous and automatically has promise inside it.
// // return statement acts as resolve and content of return as result.
// // throw acts as reject and message(content) inside message acts as result(error).

// async function greet(){
//     return "Success";
// }
// async function greet2(){
//    throw "You have used throw";
//    return "Success";
// }
    
// greet();
// greet2()
// .then(()=>{
//     console.log("Good Morning");
//     console.log("Result is:- " , result);
// })
// .catch((error)=>{
//     console.log("Message could not delevered");
//     console.log("Error is:- ", error);
// })


//************************************************************** */
//Await : - await is a keyword used as alternative to promise chaining;
// All the await functions should be called inside a async function;
// We have optimized the code by eliminating promise chaining.
// It is now more readable.
//try-catch are used to handle rejection.



let h2 = document.querySelector("h2");
function changeColor2(color,time){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            let random = Math.floor(Math.random()*10) + 1;
        if(random<4){
            reject("Promise Rejected by "+color);
        }
        else{ 
            h2.style.color = color;
            console.log("Color changed to " , color);
            resolve("Color changed");
        }
           
        },time)
    });
}

async function color(){
    try{
    await changeColor2("red",2000);
    await changeColor2("green",2000);
    await changeColor2("yellow", 2000);
    }
    catch(error){
        console.log("Error Occured");
        console.log("Error is :- ", error);
    }
    let a = 10;
    console.log(a);
}
color();
