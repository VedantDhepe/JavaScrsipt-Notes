let h1 = document.querySelector('h1');
let btn = document.querySelector('button');
let div = document.querySelector('div');
let h3 = document.querySelector('h3');


h1.innerText = "Color Code";
btn.innerText = "Click to change the color";
h3.innerText = "This is your color";

btn.addEventListener('click',function(){
    h1.innerText = changeColor();

div.style.backgroundColor = changeColor();
});

btn.addEventListener('mouseover', function(){
    this.style.backgroundColor = 'yellow';
    this.style.color = 'blue';
});
btn.addEventListener('mouseleave', function(){
    this.style.backgroundColor = null;
    this.style.color = null;
});

function changeColor(){
    let r = Math.floor(Math.random()*256);
    let g = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);
    return `rgb(${r},${g},${b})`;
}
