
let currentValue = '';
document.querySelector('#display').value = currentValue; 


const but1 = document.getElementById('but1');
const but2 = document.getElementById('but2');
const but3 = document.getElementById('but3');
const but4 = document.getElementById('but4');
const but5 = document.getElementById('but5');
const but6 = document.getElementById('but6');
const but7 = document.getElementById('but7');
const but8 = document.getElementById('but8');
const but9 = document.getElementById('but9');
const but_0 = document.getElementById('but_0'); 
const op1 = document.getElementById('op1');
const op2 = document.getElementById('op2');
const op3 = document.getElementById('op3');
const op4 = document.getElementById('op4');
const op5 = document.getElementById('op5');
const op6 = document.getElementById('op6');


but1.onclick = function(){
    currentValue = currentValue + `1`;
    document.querySelector('#display').value = currentValue;
}
but2.onclick = function(){
    currentValue = currentValue + `2`;
    document.querySelector('#display').value = currentValue;
}
but3.onclick = function(){
    currentValue = currentValue + `3`;
    document.querySelector('#display').value = currentValue;
}
but4.onclick = function(){
    currentValue = currentValue + `4`;
    document.querySelector('#display').value = currentValue;
}
but5.onclick = function(){
    currentValue = currentValue + `5`;
    document.querySelector('#display').value = currentValue;
}
but6.onclick = function(){
    currentValue = currentValue + `6`;
    document.querySelector('#display').value = currentValue;
}
but7.onclick = function(){
    currentValue = currentValue + `7`;
    document.querySelector('#display').value = currentValue;
}
but8.onclick = function(){
    currentValue = currentValue + `8`;
    document.querySelector('#display').value = currentValue;
}
but9.onclick = function(){
    currentValue = currentValue + `9`;
    document.querySelector('#display').value = currentValue;
}
but_0.onclick = function(){
    currentValue = currentValue + `0`;
    document.querySelector('#display').value = currentValue;
}
op1.onclick = function(){
    currentValue = currentValue + `+`;
    document.querySelector('#display').value = currentValue;
}
op2.onclick = function(){
    currentValue = currentValue + `-`;
    document.querySelector('#display').value = currentValue;
}
op3.onclick = function(){
    currentValue = currentValue + `*`;
    document.querySelector('#display').value = currentValue;
}
op4.onclick = function(){
    currentValue = currentValue + `/`;
    document.querySelector('#display').value = currentValue;
}
op5.onclick = function(){
    currentValue = '';
    document.querySelector('#display').value = currentValue;
}
op6.onclick = function(){
    currentValue = eval(currentValue);
    document.querySelector('#display').value = currentValue;
}
