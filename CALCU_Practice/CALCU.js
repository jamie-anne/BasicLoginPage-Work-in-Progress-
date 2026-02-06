let inputValue = ""; 
const display = document.getElementById("result");

// Number buttons
document.getElementById("one").onclick = function () {
  inputValue += "1"; 
  display.innerHTML = inputValue;
};

document.getElementById("two").onclick = function () {
  inputValue += "2"; 
  display.innerHTML = inputValue;
};

document.getElementById("three").onclick = function () {
  inputValue += "3"; 
  display.innerHTML = inputValue;
};


document.getElementById("four").onclick = function () {
  inputValue += "4"; 
  display.innerHTML = inputValue;
};


document.getElementById("five").onclick = function () {
  inputValue += "5"; 
  display.innerHTML = inputValue;
};


document.getElementById("six").onclick = function () {
  inputValue += "6"; 
  display.innerHTML = inputValue;
};


document.getElementById("seven").onclick = function () {
  inputValue += "7"; 
  display.innerHTML = inputValue;
};


document.getElementById("eight").onclick = function () {
  inputValue += "8"; 
  display.innerHTML = inputValue;
};


document.getElementById("nine").onclick = function () {
  inputValue += "9"; 
  display.innerHTML = inputValue;
};


document.getElementById("zero").onclick = function () {
  inputValue += "0"; 
  display.innerHTML = inputValue;
};

document.getElementById("plus").onclick = function () {
    inputValue += " + ";
    display.innerHTML = inputValue;
};

document.getElementById("minus").onclick = function () {
    inputValue += " - ";
    display.innerHTML = inputValue;
};

document.getElementById("times").onclick = function () {
    inputValue += " x ";
    display.innerHTML = inputValue;
};

document.getElementById("divide").onclick = function () {
    inputValue += " ÷ ";
    display.innerHTML = inputValue;
};

document.getElementById("clear").onclick = function () {
    inputValue = "";
    display.innerHTML = inputValue;
};

document.getElementById("delete").onclick = function () {
    inputValue = inputValue.slice(0, -1);
    display.innerHTML = inputValue;
};

