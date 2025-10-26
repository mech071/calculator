let first = null;
let second = null;
let operator = null;
let isSecond = false;

const display = document.querySelector('input[name="display"]');
const buttons = document.querySelectorAll('input[type="button"]');

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.value;

        if(!isNaN(value) || value=="." || value=="00")
        {
            number(value);
        }
        else if(value=="C" || value=="AC")
        {
            clear();
        }
        else if(value=="=")
        {
            equals();
        }
        else
        {
            checkOperator(value);
        }
    });
});

function number(num) 
{
    if(isSecond)
    {
        display.value = num;
        isSecond = false;
    }
    else
    {
        display.value = display.value == "" || display.value == "0" ? num : display.value+num;
    }
}

function checkOperator(op)
{
    if(first==null)
    {
        first=parseFloat(display.value);
    }
    else if (operator)
    {
        first=calculate(first, parseFloat(display.value), operator);
        //display.value = first;
    }
    operator=op;
    display.value = first+operator;
    isSecond=true; 
}

function clear() 
{
  display.value = "";
  first = null;
  second = null;
  operator = null;
  isSecond = false;
}

function equals()
{
    if (operator) 
    {
    display.value = calculate(first, parseFloat(display.value), operator);
    first = parseFloat(display.value);
    operator = null;
    isSecond = true;
    }
}

function calculate(a,b,op)
{
    switch(op)
    {
        case "+": return a+b;
        case "-": return a-b;
        case "*": return a*b;
        case"/": return a/b;
        default: return b;
    }
}