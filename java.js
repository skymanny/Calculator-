const disp= document.getElementById("display");

function addToDisplay(num){
        const dig = disp.value;
      disp.value = dig+num;
}

function erase(){
    disp.value = " ";
}

function calculate(){
    try{
         disp.value = eval(disp.value);
    }
    catch(error){
        disp.value = "error";
    }
}