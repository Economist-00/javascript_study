'use strict';

console.log('Hello World!!');

const p = document.getElementById('p_id');
console.log(`p要素のidは${p.id}`);
console.log(p.className);

const a = document.getElementById('link');
const img = a.firstElementChild;

console.log(`元のリンク:${a.href}`);
a.href = 'https://loremflickr.com/320/240/dog';

console.log(`元の画像ソース:${img.src}`);
img.src = 'https://loremflickr.com/320/240/dog';

let textNode;

if (a.target == '_blank') {
    textNode = document.createTextNode('別のタブで開きます');
} else {
    textNode = document.createTextNode('同じタブで開きます');
}

const br = document.createElement('br');

const p2 = document.querySelectorAll('p')[1];
p2.appendChild(br);
p2.appendChild(textNode);

p2.className = 'new_class';
console.log(p2.className);
p2.removeAttribute('class');

const attrs = a.attributes;

for (const attr of attrs) {
    console.log(attr);
}

console.log(attrs.href);
console.log(attrs['rel']);
console.log(attrs.href.name);
console.log(attrs.href.value);
attrs.href.value = 'https://loremflickr.com/320/240/dog';

for (const attr of attrs) {
    console.log(attr.name + ':' + attr.value);
}

for (const {name, value} of attrs) {
    console.log(name + ':' + value);
}

// attrs.removeNamedItem('target');

const p3 = document.getElementsByClassName('p_class')[1];

console.log(p3.style);
console.log(p3.style.color);

p3.style.color = 'brown';
p3.style.border = 'solid 5px gold';
p3.style.padding = '10px 20px';


p3.style.backgroundColor = 'beige';

const widthArray = [
    'border-top-width',
    'border-left-width',
    'border-bottom-width',
    'border-right-width'
];

for (let i = 0; i < 4; i++) {
    p3.style[widthArray[i]] = i * 2 + 'px';
}

// p.style.border = 'solid 1px navy';

// console.log(`border-style: ${p.style.borderStyle}`);
// console.log(`border-width: ${p.style.borderWidth}`);
// console.log(`border-color: ${p.style.borderColor}`);

// p.style.borderColor = 'firebrick';
// console.log(p.style.border);

p.className = 'baseStyle';

console.log(p.classList);

const flag = window.prompt('A, B, or C');

// if (flag == 'A') {
//     p.className += ' p_class';
// } else if (flag == 'B') {
//     p.className += ' myStyle';
// }

if (flag == 'A') {
    p.classList.add('p_class');
} else if (flag == 'B') {
    p.classList.add('myStyle');
}

if (p.classList.contains('baseSytle') == false) {
    p.classList.add('baseStyle');
}

if (p.classList.contains('p_class') == true) {
    p.classList.remove('p_class');
    p.classList.add('baseStyle', 'myStyle');
    // p.classList.replace('p_class', 'baseStyle myStyle')
}

// if (p.classList.contains('myStyle') == true) {
//     p.classList.remove('myStyle');
// } else {
//     p.classList.add('myStyle');
// }

p.classList.toggle('myStyle');