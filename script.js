let result = document.getElementById('result');
let checkBtn = document.getElementById('checkButton');

const checkEvenOdd = () => {
    let value = Number(document.getElementById('numberInput').value);

    if (isNaN(value)) {
        result.innerHTML = "Please enter a valid number";
    } else if(value % 2 === 0 ) {
        result.innerHTML = `${value} is an Even number`;
        result.classList.add('show');
    } else {
        result.innerHTML = `${value} is an odd number`;
        result.classList.add('show');
    }

    setTimeout( () => {
        result.classList.remove('show');
    }, 3000);
};

checkBtn.addEventListener('click', checkEvenOdd);

