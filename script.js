const display=document.getElementById('display');

function appendtodisplay(input){
display.value+=input;
}
function cleardisplay(clear){
display.value="";
}
function calculate(){
    display.value=eval(display.value);
}
