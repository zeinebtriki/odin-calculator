const numbers = ["0","1","2","3","4","5","6","7","8","9"];
const operators = ["+","-","*","/"];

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
    btn.addEventListener('click',updateOperation);
})

const resetBtn = document.querySelector("#reset-btn");
resetBtn.addEventListener('click',(e)=>{
    currentOperationPart=1;

    operation.leftOperand="";
    operation.operator="";
    operation.rightOperand="";
    leftOperandText.textContent = "";
    operatorText.textContent = "";
    rightOperandText.textContent = "";
    resultText.textContent = "";

});

const leftOperandText = document.querySelector(".left-operand");
const rightOperandText = document.querySelector(".right-operand");
const operatorText = document.querySelector(".operator");

const resultText = document.querySelector(".result");


function updateOperation(e){
    const btn = e.target;
    const content = btn.textContent;
    updateDisplay("");
    if(currentOperationPart===1){
        //waiting for left operand
        if(numbers.includes(content)){
            operation.leftOperand += content;
            updateDisplay("");
        } 
        else if(operators.includes(content) && operation.leftOperand!=""){
            currentOperationPart = 2;
        }
    }
    if(currentOperationPart===2){
        //waiting for oprator
        if(operators.includes(content)){
            operation.operator = content;
            updateDisplay("");
        }
        else if(numbers.includes(content)){
            currentOperationPart = 3;
        }
    }
    if (currentOperationPart===3){
        //waiting for right operand
        if(numbers.includes(content)){
            operation.rightOperand += content;
            updateDisplay("");
        }
        else if(content==="="){
            currentOperationPart = 4;
        }

    }
    if(currentOperationPart===4){
        //waiting for =
        if(content==="="){
            const result = (operate(operation.leftOperand
                                  ,operation.rightOperand
                                  ,operation.operator)).toString();
            updateDisplay(result);
            operation.leftOperand = result;
            operation.operator = "";
            operation.rightOperand = "";
            currentOperationPart = 1;
        }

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
    switch(op){
        case "+" :
            return add(l,r);break;
        case "-" :
            return subtract(l,r);break;
        case "*" :
            return multiply(l,r);break;
        case "/" :
            return divide(l,r);break;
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

console.log(operate("5","4","+"));
console.log(operate("5","4","-"));
console.log(operate("5","4","*"));
console.log(operate("5","10","/"));
