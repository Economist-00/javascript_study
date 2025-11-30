'use strict';

console.log('Hello World!!');

for (let i = 0; i < 5; i += 1) {
    console.log('Hello World!!');
}

for (let biscuit = 1; biscuit <= 128; biscuit *= 2) {
    console.log(`I have ${biscuit} biscuits`);
}

for (let a = 1; a <= 9; a++) {
    for (let b = 1; b <= 9; b++) {
        console.log(`${a} x ${b} = ${a * b}`);
    }
}

for (let num = 1; num <= 10; num++) {
    let str;
    if (num % 2 == 0) {
        str = 'even';
    } else {
        str = 'odd';
    }
    console.log(`${num} is ${str}`)
}

for (let num = 1; num <= 10; num++) {
    if (num % 5 == 0) {
        break;
    }
    console.log(num)
}
console.log('forから出ました')

for (let a = 0; a < 5; a++) {
    for (let b = 0; b < 5; b++) {
        if (b == 4) {
            break;
        }
        console.log(a + '-' + b)
    }
}

for (let num = 1; num <= 10; num++) {
    if (num % 3 == 0) {
        continue
    }
    console.log(num)
}
console.log('for文から出ました')

for (const data of [1, 2, 'A', 1, 2, 'B']) {
    console.log(data);
}

for (const servant of ['inu', 'saru', 'kiji']) {
    for (let n = 1; n <= 3; n ++) {
        console.log(`${servant}${n}`)
    }
}

const element = document.createElement('p');
element.textContent = 'Hello world';
const main_element = document.querySelector('main');
console.log(main_element)
main_element.appendChild(element);

const ul = document.getElementById('list');
for (let i = 0; i < 5; i++) {
    const li = document.createElement('li');
    li.textContent = `子要素${i}号`;
    ul.appendChild(li);
}