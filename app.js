const increseButton1n= document.querySelector(".counter__button--increase");
const decreasebutton1n = document.querySelector(".counter__button--decrease")
const countervalue1 = document.querySelector(".counter_value");
const resetButton1n = document.querySelector(".counter_reset_button")

resetButton1n.addEventListener("click" , function(){
     countervalue1.textContent=0
})


decreasebutton1n.addEventListener("click" , function(){
    const currentValue = countervalue1.textContent;
const currentValueAsNumber =+currentValue;
let newValue = currentValueAsNumber - 1;

    countervalue1.textContent = newValue
    });

increseButton1n.addEventListener("click" , function(){
const currentValue = countervalue1.textContent;
const currentValueAsNumber =+currentValue;
const newValue = currentValueAsNumber+1;
countervalue1.textContent = newValue
});

document.addEventListener("keydown", function(e){

const currentValue = +countervalue1.textContent;

if(e.key === "ArrowUp"){
    countervalue1.textContent = currentValue + 1;
}

if(e.key === "ArrowDown"){
    countervalue1.textContent = currentValue - 1;
}

})


// document.addEventListener("keyup" , function(){
//      const currentValue = countervalue1.textContent;
// const currentValueAsNumber =+currentValue;
// const newValue = currentValueAsNumber + 1;
//     countervalue1.textContent = newValue
// })

// document.addEventListener("keydown" , function(){
//      const currentValue = countervalue1.textContent;
// const currentValueAsNumber =+currentValue;
// const newValue = currentValueAsNumber - 1;
//     countervalue1.textContent = newValue
// })