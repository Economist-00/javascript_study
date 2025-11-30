'use strict';

const bmi = window.prompt('BMIの値を入力してください');
const p_element = document.getElementById('message');
p_element.textContent = `あなたのBMIは${bmi}：`;

if (bmi > 25) {
    p_element.textContent += '肥満です';
} else if (bmi < 18.5) {
    p_element.textContent += '低体重です';
} else {
    p_element.textContent += '適性体重です';
}




const num1 = 5;
const num2 = 10;

if (num1 >= num2) {
    console.log('num1はnum2以上の値です');
}

const n1 = 10;
const n2 = '10';

if (n1 == n2) {
    console.log('n1 = n2');
}

if (n1 === n2) {
    console.log('n1 = n2');
}