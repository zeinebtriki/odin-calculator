let leftOperand;
let rightOperand;
let oprerator;

function operate(left , right , op){
    switch(op){
        case "+" :
            return add(left,right);break;
        case "-" :
            return subtract(left,right);break;
        case "*" :
            return multiply(left,right);break;
        case "/" :
            return divide(left,right);break;
    }
}

function add(a , b){
    return a + b;
}

function subtract(a , b){
    return a - b;
}

function multiply(a , b){
    return a * b;
}


function divide(a , b){
    if(b==0) return "ERROR";
    return a/b;
}

console.log(operate(5,4,"+"));
console.log(operate(5,4,"-"));
console.log(operate(5,4,"*"));
console.log(operate(5,10,"/"));
