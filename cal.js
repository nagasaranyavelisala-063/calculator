let buttons = document.querySelectorAll("#btn button");
let screen = document.querySelector(".screen");

buttons.forEach(function(button){

    button.addEventListener("click", function(){

        let value = button.innerText;

        if(value === "C"){
            screen.innerText = "0";
        }
        else if(value === "="){
            screen.innerText = eval(screen.innerText);
        }
        else{
            if(screen.innerText === "0"){
                screen.innerText = value;
            }else{
                screen.innerText += value;
            }
        }

    });

});