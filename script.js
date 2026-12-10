let btn1 = document.querySelector('#btn1');
let btn2 = document.querySelector('#btn2');

btn1.style.backgroundColor = 'DodgerBlue';

let inputs1 = document.querySelectorAll('.section1 input');
let inputs2 = document.querySelectorAll('.section2 input, select');

function uczestnik() {
    btn1.style.backgroundColor = 'DodgerBlue';
    btn2.style.backgroundColor = 'SkyBlue';

    inputs2.forEach((elem) => {
        elem.disabled = true;
     })
     
     inputs1.forEach((elem) => {
        elem.disabled = false;
     })
    
}

function rezerwacja() {
     btn1.style.backgroundColor = 'SkyBlue';
     btn2.style.backgroundColor = 'DodgerBlue';

     inputs2.forEach((elem) => {
        elem.disabled = false;
     })
     
     inputs1.forEach((elem) => {
        elem.disabled = true;
     })
}

let prev = document.querySelector('#prev');
let next = document.querySelector('#next');
let photoPlace = document.querySelector('#photoPlace');

tabFoto = ["1.jpg", "2.jpg", "3.jpg"];

licznikFoto = 0;

prev.addEventListener('click', () => {
    licznikFoto--;
    console.log(licznikFoto);
     if(licznikFoto < 0) {
        licznikFoto = 2;
    }  
    photoPlace.src=tabFoto[licznikFoto];
})

next.addEventListener('click', () => {
    licznikFoto++;
    console.log(licznikFoto);
    if(licznikFoto > 2) {
        licznikFoto = 0;
    }    
    photoPlace.src=tabFoto[licznikFoto];
})