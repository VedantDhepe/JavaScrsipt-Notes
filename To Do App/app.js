let inp = document.querySelector('input');
let btn = document.querySelector('button');
let ul = document.querySelector('ul');

let addTask = ()=>{
    if(inp.value == ""){
        return;
    }
    let item = document.createElement('li');
    item.innerText = inp.value;

    let delbtn = document.createElement('button');
    delbtn.innerText     = "Delete";
    delbtn.classList.add('delete');

 item.appendChild(delbtn);
    ul.appendChild(item);
   
    inp.value = "";
}
btn.addEventListener('click', addTask);
inp.addEventListener('keydown',(event)=>{
    if(event.key === 'Enter'){
        addTask();
    }
});
// let delbtns = document.querySelectorAll(".delete");
// for(delbtn of delbtns){
//     delbtn.addEventListener('click', function(){
//         console.log("Element deleted");
//         let par = this.parentElement;
//         par.remove();   
//     });
// }

ul.addEventListener('click', function(event){
    if(event.target.nodeName =="BUTTON"){
        let par = event.target.parentElement;
        par.remove();
        console.log("deleted");
    }
});



