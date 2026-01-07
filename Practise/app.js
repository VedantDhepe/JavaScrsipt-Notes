let h1 = document.querySelector("h1");
let h2 = document.querySelector('h2');

// **************Normal Code **************
function changeColor1(color,time){
    setTimeout(()=>
    h1.style.color = color,time);
}
changeColor1('red',1000);
changeColor1("green",2000);
changeColor1("yellow",3000);


// ***********Callback Hell (Nested Code)********
function changeColor2(color,time,nextChange){
    setTimeout(()=>{
        h2.style.color = color;
        if(nextChange) nextChange();
    },time);
}

changeColor2("red" , 1000,()=>{
    changeColor2("green",1000,()=>{
        changeColor2("yellow",1000)
    })
});

