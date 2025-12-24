const display = document.getElementById('display');
function append(value) {
    display.textContent += value;
}
function clearDisplay() {
    display.textContent = '';
}   
function calculate() {
    try {
        display.textContent = eval(display.textContent);
    } catch {
        display.textContent = 'Error';
    }
}
document.getElementById('buttons').addEventListener('click', function(event) {
    const value = event.target.getAttribute('data-value'); 
    if (value) {
        if (value === 'C') {
            clearDisplay(); 
        } else if (value === '=') {
            calculate(); 
        } else {
            append(value); 
        }                   
}});