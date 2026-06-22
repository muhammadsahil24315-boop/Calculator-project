let display = document.querySelector('.display');
let buttons = document.querySelectorAll('.btn, .btn-operator, .btn-equal');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        let val = button.innerText;
        handleInput(val);
    });
});

document.addEventListener('keydown', (event) => {
    const key = event.key;
    if (/[0-9]/.test(key) || ['+', '-', '*', '/', '%'].includes(key)) handleInput(key);
    if (key === 'Enter') handleInput('=');
    if (key === 'Backspace') handleInput('DEL');
    if (key === 'Escape') handleInput('clr');
});

function handleInput(val) {
    if (val === 'clr') {
        display.value = '0';
    } else if (val === 'DEL') {
        display.value = display.value.slice(0, -1) || '0';
    } else if (val === '=') {
        try {
            let expression = display.value.replace('×', '*').replace('÷', '/');
            display.value = eval(expression);
        } catch {
            display.value = "Error";
        }
    } else {
        if (display.value === '0' && val !== '.') display.value = val;
        else display.value += val;
    }
}