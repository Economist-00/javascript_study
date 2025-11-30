'use strict';

console.log('Hello World!!');

const etoList = ['ネズミ', 'ウシ', 'トラ', 'ウサギ'];
const ul = document.getElementById('list');

// for (let i = 0; i < etoList.length; i++) {
//     const li = document.createElement('li');
//     li.textContent = etoList[i];
//     ul.appendChild(li); 
// }

const numList = [1, 2, 3, 4, 5, 6, 7, 8];

for (const num of numList) {
    if (num % 2 == 0) {
        const li = document.createElement('li');
        li.textContent = 'No.' + num;
        ul.appendChild(li);
    }
}

const evenList = numList.filter((num) => num % 2 == 0).map((even) => 'No.' + even);

for (const num of evenList) {
    const li = document.createElement('li');
    li.textContent = num;
    ul.appendChild(li);
}

// const array = [1, 2, 'dog', 1, 2, 'cat'];

// console.log(array[0]);
// const animal = array[2];
// console.log(animal);
// array[3] = 'pig';
// array[4] += array[0];
// console.log(array);

// array = [];

// const array = [1, 2, 3, 'dah', '!!'];

// for (let i = 0; i < 5; i++) {
//     console.log(array[i]);
//     array[i] = i;
// }

// console.log(array);

// for (let i = 0; i < array.length; i++) {
//     console.log(array[i]);
// }

// const array = [1, 2, 3];

// for (const el of array) {
//     console.log(el);
// }

// for (let el of array) {
//     el = 'A';
// }

// console.log(array)

// const array = [0, 1, 2, 3];
// array[array.length] = 4;
// console.log(array);

// array[6] = 5;
// console.log(array);
// console.log(array[5]);

// let x;
// console.log(x);

// if (x == undefined) {
//     console.log('x is undefined');
// }

// const array = [1, 2, 3];

// array.push(4);
// console.log(array);

// array.unshift(0);
// console.log(array);

// array.pop();
// console.log(array);

// array.shift();
// console.log(array);

// const tail = array.pop();
// console.log(tail);
// const head = array.shift();
// console.log(head);

// const array = [1, 2, 3];

// array.splice(1, 0, 'A');
// array.splice(2, 1);
// console.log(array);

// const array = ['a', 'b', 'c'];
// const index = array.indexOf('b');
// if (index != -1) {
//     array.splice(index, 1);
// }
// console.log(array);

// const array = [1, 2, 3];

// const newArray = array.map((el) => el + '号');
// console.log(newArray);

// const newArray2 = [];
// for (const el of array) {
//     newArray2.push(el + '号');
// }
// console.log(newArray2);

// const array = [1, 2, 3, 4, 5];

// const newArray = array.filter((el) => el > 3).map((el) => el + '号');
// console.log(newArray);