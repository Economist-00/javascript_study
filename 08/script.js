'use strict';

console.log('Hello World!!');

const p1 = document.getElementById('dom');
console.log(p1.textContent);

// const lis = document.querySelectorAll('li');

// for (const li of lis) {
//     console.log(li.textContent);
//     li.textContent = 'DOM';
// }

// const lisArray = Array.from(lis);
// const newLis = lisArray.map((li) => li.textContent + '!!');
// console.log(newLis);

// const liss = document.getElementsByTagName('li');
// console.log(liss);

// const lissArray = Array.from(liss);

// for (const li of lissArray) {
//     console.log(li.textContent);
// }

// lissArray.forEach((li) => li.textContent = 'DOM!!');

// const img = document.getElementsByTagName('img')[0];
// console.log(img);

const ps = document.getElementsByClassName('explain');
console.log(ps);

const inputs = document.getElementsByName('dom');
console.log(inputs);

const a = document.getElementById('link');
console.log(a);

const p = a.parentElement;
console.log(p);

const img = a.firstElementChild;
console.log(img);

const ul = document.getElementById('list');

// const li1 = ul.firstElementChild;
// console.log(li1.textContent);

// const li2 = li1.nextElementSibling;
// console.log(li2.textContent);

// const li3 = li2.nextElementSibling;
// console.log(li3.textContent);

// const li3 = ul.lastElementChild;
// console.log(li3.textContent);

// const li2 = li3.previousElementSibling;
// console.log(li2.textContent);

// const li1 = li2.previousElementSibling;
// console.log(li1.textContent);


for (let li = ul.firstElementChild; li != null; li = li.nextElementSibling) {
    console.log(li.textContent);
}

const newLi = document.createElement('li');
newLi.textContent = 'DOM!!';

// ul.appendChild(newLi);
const li1 = ul.firstElementChild;

// ul.insertBefore(newLi, li1.nextElementSibling);

const li2 = li1.nextElementSibling;
const li3 = li2.nextElementSibling;

// ul.appendChild(li1);
// ul.insertBefore(li3, li2);

// ul.replaceChild(newLi, li1);

const removedLi1 = ul.removeChild(li1);
removedLi1.textContent = "removed";
document.body.appendChild(removedLi1);
li2.remove();