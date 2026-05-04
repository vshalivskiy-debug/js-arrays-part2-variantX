function rotateLeft(arr, k) {
    if (arr.length === 0) return [];
    k = k % arr.length;
    return arr.slice(k).concat(arr.slice(0, k));
}

function rotateRight(arr, k) {
    if (arr.length === 0) return [];
    k = k % arr.length;
    return arr.slice(-k).concat(arr.slice(0, -k));
}

function reverseNew(arr) {
    return [...arr].reverse();
}

function reverseInPlace(arr) {
    return arr.reverse();
}

function shuffle(arr) {
    let result = [...arr];

    for (let i = result.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

function partition(arr, condition) {
    let truePart = [];
    let falsePart = [];

    for (let item of arr) {
        if (condition(item)) {
            truePart.push(item);
        } else {
            falsePart.push(item);
        }
    }

    return [truePart, falsePart];
}

function chunk(arr, size) {
    if (size <= 0) return [];

    let result = [];

    for (let i = 0; i < arr.length; i += size) {
        result.push(arr.slice(i, i + size));
    }

    return result;
}

function runProgram() {
    const output = document.getElementById("output");

    let numbers = [1, 2, 3, 4, 5];
    let words = ["book", "pen", "copybook", "phone"];
    let emptyArray = [];

    console.time("Performance test");
    let bigArray = Array.from({ length: 100000 }, (_, i) => i);
    rotateLeft(bigArray, 10);
    console.timeEnd("Performance test");

    output.textContent =
        "Original: " + JSON.stringify(numbers) + "\n" +
        "Rotate Left на 2: " + JSON.stringify(rotateLeft(numbers, 2)) + "\n" +
        "Rotate Right на 2: " + JSON.stringify(rotateRight(numbers, 2)) + "\n" +
        "Reverse new: " + JSON.stringify(reverseNew(numbers)) + "\n" +
        "Shuffle: " + JSON.stringify(shuffle(numbers)) + "\n" +
        "Partition парні/непарні: " + JSON.stringify(partition(numbers, n => n % 2 === 0)) + "\n" +
        "Chunk по 2: " + JSON.stringify(chunk(numbers, 2)) + "\n\n" +

        "Тест з рядками:\n" +
        "Original words: " + JSON.stringify(words) + "\n" +
        "Shuffle words: " + JSON.stringify(shuffle(words)) + "\n\n" +

        "Крайній випадок:\n" +
        "Empty array rotate: " + JSON.stringify(rotateLeft(emptyArray, 2)) + "\n\n" +

        "Продуктивність:\n" +
        "Тест великого масиву на 100000 елементів виконано. Результат видно у Console.";
}