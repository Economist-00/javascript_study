'use strict';

const p = document.getElementById('output'); // 出力用のp要素

// ［表示］ボタンを押したら…
document.querySelector('button').addEventListener('click', () => {
    const text = document.getElementById('textInput');
    p.textContent = text.value;
    text.value = '入力完了しました';
});

document.querySelector('button').addEventListener('click', () => {
    
});

document.querySelector('button').addEventListener('click', () => {
    const radio = document.getElementsByName('abcRadio');
    for (const btn of radio) {
        if (btn.checked == true) {
            p.textContent = btn.value;
        }
    }
});

document.querySelector('button').addEventListener('click', () => {
    const checkbox = document.getElementsByName('abcCheck');
    const values = [];
    for (const box of checkbox) {
        if (box.checked == true) {
            values.push(box.value);
        }
    }
    p.textContent = values;
});

document.querySelector('button').addEventListener('click', () => {
    const select = document.querySelector('select');
    p.textContent = select.value; 
});

document.querySelector('button').addEventListener('click', () => {
    const multiSelect = document.querySelector('select[multiple]');
    const values = [];
    for (const opt of multiSelect.options) {
        if (opt.selected == true) {
            values.push(opt.value);
        }
    } 
    p.textContent = values;
});

const text = document.getElementById('textInput');
text.addEventListener('change', () => {
    p.textContent = text.value;
});

const select = document.querySelector('select');
select.addEventListener('change', () => {
    p.textContent = select.value;
});

const radio = document.getElementsByName('abcRadio');

for (const btn of radio) {
    btn.addEventListener('change', () => {
        p.textContent = btn.value;
    });
}

const checkbox = document.getElementsByName('abcCheck');
const values = [];

for (const box of checkbox) {
    box.addEventListener('change', () => {
        if (box.checked == true) {
            values.push(box.value);
        } else {
            const removeIndex = values.indexOf(box.value);
            values.splice(removeIndex, 1);
        }
        p.textContent = values;
    });
}

const form = document.querySelector('form');

form.addEventListener('submit', (ev) => {
    ev.preventDefault();

    const p = form.firstElementChild;
    p.textContent = form.formInput.value;
});