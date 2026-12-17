const numbers = ["0","1","2","3","4","5","6","7","8","9"];
const operators = ["+","-","*","/"];
let result ="";
let operation = {
    leftOperand : "",
    operator : "",
    rightOperand : "",
};

let currentOperationPart = 1; //specifies which part of the operation
//we are waiting to update
//  1 : leftOperand | 2 : operator | 3 : rightOperand | 4 : waiting for =

const calculatorButtons = document.querySelectorAll(".calculator-btn");
calculatorButtons.forEach((btn)=>{
    btn.addEventListener('click', (e) => updateOperation(e.target.textContent));
})

const resetBtn = document.querySelector("#reset-btn");
resetBtn.addEventListener('click',(e)=>{
    currentOperationPart=1;
    result ="";
    operation.leftOperand="";
    operation.operator="";
    operation.rightOperand="";
    leftOperandText.textContent = "";
    operatorText.textContent = "";
    rightOperandText.textContent = "";
    resultText.textContent = "";

});

const undoBtn = document.querySelector("#undo-btn");
undoBtn.addEventListener('click',(e)=>{
    switch(currentOperationPart)
    {
        case 1 : {
            operation.leftOperand = operation.leftOperand.slice(0,-1);
        } 
        break;
        case 2 : {
            operation.operator = "";
            currentOperationPart = 1;
        } 
        break;
        case 3 : {
            operation.rightOperand = operation.rightOperand.slice(0,-1);
            if(operation.rightOperand==="")
                currentOperationPart = 2;
        } break;
    }
    updateDisplay(result);
});

const body = document.querySelector("body");
body.addEventListener('keydown', (e)=> updateOperation(e.key));

const leftOperandText = document.querySelector(".left-operand");
const rightOperandText = document.querySelector(".right-operand");
const operatorText = document.querySelector(".operator");

const resultText = document.querySelector(".result");



function updateOperation(content){

    if(result==="U serious?"){
        result="";
        updateDisplay(result);
    }
    updateDisplay(result);

    if(currentOperationPart===1){
        //waiting for left operand
        if(numbers.includes(content)){
            operation.leftOperand += content;
            updateDisplay(result);
        } 
        else if(operators.includes(content) && operation.leftOperand!=""){
            currentOperationPart = 2;
        }
        else if(content==="." && operation.leftOperand!=""){
            if(!operation.leftOperand.includes(".")){
                operation.leftOperand += content;
                updateDisplay(result);
            }
                

        }
    }
    if(currentOperationPart===2){
        //waiting for oprator
        if(operators.includes(content)){
            operation.operator = content;
            updateDisplay(result);
        }
        else if(numbers.includes(content) && operation.operator!=""){
            currentOperationPart = 3;
        }
    }
    if (currentOperationPart===3){
        //waiting for right operand
        if(numbers.includes(content)){
            operation.rightOperand += content;
            updateDisplay(result);
        }
        else if(content==="=" || operators.includes(content)){
            currentOperationPart = 4;
        }
        else if(content==="." && operation.rightOperand!=""){
            if(!operation.rightOperand.includes(".")){
                operation.rightOperand += content;
                updateDisplay(result);
            }
        }

    }
    if(currentOperationPart===4){
        //waiting for =
        
        result = (operate(operation.leftOperand
                                ,operation.rightOperand
                                ,operation.operator)).toString();
        
        if(operators.includes(content) && result!="U serious?"){
            operation.leftOperand = result;
            operation.operator = content;
            operation.rightOperand = "";
            currentOperationPart = 2;
        }
        else if(numbers.includes(content)){
            operation.leftOperand = content;
            operation.operator = "";
            operation.rightOperand = "";
            result="";
            currentOperationPart = 1;
        }

        updateDisplay(result);

    }
}

function updateDisplay(res){
    leftOperandText.textContent = operation.leftOperand;
    operatorText.textContent = operation.operator;
    rightOperandText.textContent = operation.rightOperand;
    resultText.textContent = res;   
}



function operate(left , right , op){
    const l = Number(left);
    const r = Number(right);
    let res;
    switch(op){
        case "+" :
            res = add(l,r);break;
        case "-" :
            res = subtract(l,r);break;
        case "*" :
            res = multiply(l,r);break;
        case "/" :
            res = divide(l,r);break;
    }
    const sign = (res >= 0) ? 1 : -1;
    if(res==="U serious?") return res;
    return (Math.round(sign*res*1000000)*sign/1000000);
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
    if(b==0) return "U serious?";
    return a/b;
}

console.log(operate("5","4","+"));
console.log(operate("5","4","-"));
console.log(operate("5","4","*"));
console.log(operate("5","10","/"));
