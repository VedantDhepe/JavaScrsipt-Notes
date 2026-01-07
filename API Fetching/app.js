// let url = "https://catfact.ninja/fact";
// fetch(url)                  // fetch returns a promise
//                             // fetch returns a responce object which has response header in it. 
//                             // Once header is returned, promise get resolve.
//                             // Hence we are unable to access actual content which is inside header.
//                             // In order to parse further inside header, we user response.json() -> to get actual data. 
// .then((res)=>{
//     // console.log(res);
//     return res.json();     // res.json() also returns a promise which has javaScript object containing final data.
// })
// .then((data)=>{
//     console.log("Fact in Data 1 :- ", data.fact);
//     return fetch(url); // ***New Request
// })
// .then((res)=>{
//     return res.json();
// })
// .then((data)=>{
//     console.log("Fact in Data 2 := ", data.fact);
// })
// .catch((error)=>{
//     console.log("Error in then-catch is:- "+ error);
    
// });

// let a = 10;
// let b = 30;
// console.log(a+b);


// // Do the same thing using Async await

// async function getFact(){
//     try{
//         let res = await fetch(url);   // If we do not write await here, it c will not stop for this and will be undefined.
//     let c3 = await res.json();  
//     console.log("Fact in Data 3:- ", c3.fact);

//     let res4 = await fetch(url);   // If we do not write await here, it c will not stop for this and will be undefined.
//     let c4 = await res4.json();  
//     console.log("Fact in Data 4:- ", c4.fact);

//     let res5 = await fetch(url);   // If we do not write await here, it c will not stop for this and will be undefined.
//     let c5 = await res5.json();  
//     console.log("Fact in Data 5:- ", c5.fact);

//     let res6 = await fetch(url);   // If we do not write await here, it c will not stop for this and will be undefined.
//     let c6 = await res6.json();  
//     console.log("Fact in Data 6:- ", c6.fact);

//     let res7 = await fetch(url);   // If we do not write await here, it c will not stop for this and will be undefined.
//     let c7 = await res7.json();  
//     console.log("Fact in Data 7:- ", c7.fact);
//     }
//     catch(error){
//         console.log("Error in await :- ", error);
//     }
// }
// getFact();

// // data 3 prints earlier than 2 because 3 is in async-wait while 2 is in promise chaining.


// //************************************************************************************************ */
// //Use of Axios

// console.log("-----------------------------------------");

// async function useAxios(){
//     try{
//         let response = await axios.get(url);
//         console.log("Axios fact1 := ", response.data.fact);

//         let response2 = await axios.get(url);
//         console.log("Axios fact2 := ", response.data.fact);
//     }
//     catch(error){
//         console.log("Error in Axios :- ",error);

//     }
// }
// useAxios();

// // //***************************************************************************/
// //Dog image Api
// let img = document.querySelector('#abc');
// let btn = document.querySelector('button');
// let url2 = 'https://dog.ceo/api/breeds/image/random';
// async function generate(){
//     try{
//         let res = await axios.get(url2);
//         console.log(res.data.message);
//         return res.data.message;
//     }
//     catch(err){
//         console.log("No image Found");
//     }
// }
// btn.addEventListener("click", async ()=>{    
//     let link = await generate();
//     img.setAttribute("src",link);

// })

// //***************************************************************************************** */
// //Sending Headers with Api Request
// let config = {headers:{Accept : "application/json"}};  //config is variable.
// let url = "https://icanhazdadjoke.com/";
// async function generate(){
//     let a = await axios.get(url,config);
//     console.log(a);
// }
// generate();


// // //*************************************************************************************
// // Activity using Query String 
// let arr;
// let btn = document.querySelector('button');
// let ul = document.querySelector("#list");
// let url ="http://universities.hipolabs.com/search?country=";
// let x  = ["Nepal", "India", "Canada"];
// let country = 'India';

// async function getCollege(country){
//     let link = await axios.get(url+country); //This is the activity.
//     console.log(link);
//     arr = link.data;
//     show(arr);
// }

// btn.addEventListener("click", ()=>{
//     getCollege(country);
// })

// function show(array){
//     ul.innerText = "";
//     for (arr of array){
//         console.log(arr.name);
//         let a = document.createElement("li");
//         a.innerText = arr.name;
//         ul.appendChild(a);
//     }
// }


