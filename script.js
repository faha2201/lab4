function getRange(start, end, step = 1) {
    let arr = [];
    for (let i = start; i <= end; i += step) {
        arr.push(i);
    }
    return arr;
}

console.log(getRange(1, 10));
console.log(getRange(10, 30, 5));

function myReverse(str) {
    let newStr = "";
    for (let i = str.length - 1; i >= 0; i--) {
        newStr += str[i];
    }
    return newStr;
}

console.log(myReverse("123456789")); 

function maskCard(card, maskChar = "X") {
    let first = card.slice(0, 6);
    let last = card.slice(-4);
    let middle = "";

    for (let i = 0; i < card.length - 10; i++) {
        middle += maskChar;
    }

    return first + middle + last;
}

console.log(maskCard("4815154823541789"));
console.log(maskCard("4815154823541789", "*"));