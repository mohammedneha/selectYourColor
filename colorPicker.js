let colorPickerElement=document.getElementById('color-picker');
let backgroundButtonElement=document.getElementById('backgroundButton');
backgroundButtonElement.style.color='#56ccf2'

function changeColorGray(){
    colorPickerElement.style.backgroundColor='#e0e0e0';
    backgroundButtonElement.textContent='#e0e0e0';
}

function changeColorGreen(){
    colorPickerElement.style.backgroundColor='#6fcf97';
    backgroundButtonElement.textContent='#6fcf97';
}

function changeColorBlue(){
    colorPickerElement.style.backgroundColor='#56ccf2';
    backgroundButtonElement.textContent='#56ccf2';
}

function changeColorPink(){
    colorPickerElement.style.backgroundColor='#bb6bd9';
    backgroundButtonElement.textContent='#bb6bd9';
}