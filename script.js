function convert() {
    let text = document.getElementById('inputText').value;
    let words = text.split(' ');
    let camel = '';
    let pascal = '';
    let snake = '';

    for (let i = 0; i < words.length; i++) {
        let word = words[i].toLowerCase();
        let capitalized = word.charAt(0).toUpperCase() + word.slice(1);

        if (i === 0) {
            camel = word;
            pascal = capitalized;
            snake = word;
        } else {
            camel += capitalized;
            pascal += capitalized;
            snake += '_' + word;
        }
    }

    document.getElementById('camelCase').textContent = camel;
    document.getElementById('pascalCase').textContent = pascal;
    document.getElementById('snakeCase').textContent = snake;
    document.getElementById('message').textContent = '✅ Converted!';
}

function clearAll() {
    document.getElementById('inputText').value = '';
    document.getElementById('camelCase').textContent = '';
    document.getElementById('pascalCase').textContent = '';
    document.getElementById('snakeCase').textContent = '';
    document.getElementById('message').textContent = '';
}