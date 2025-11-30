'use strict';


const list = [];

for (let i = 1; i < 11; i++) {
    let filename;
    if (i < 10) {
        filename = 'images/' + '0' + i + '.png';
    } else {
        filename = 'images/' + i + '.png';
    }
    list.push(filename);
}

const img = document.getElementById('main');
const [leftArrow, rightArrow] = document.getElementsByTagName('span');

const p = document.createElement('p');
p.style.color = 'lightgray';

const div = document.getElementById('photo');
div.insertBefore(p, img.nextElementSibling);

let imgN = 0;

const setImage = () => {
    img.src = list[imgN];
    p.textContent = `${imgN + 1} / ${list.length}`;
}

document.addEventListener('DOMContentLoaded', () => {
    setImage();
});

rightArrow.addEventListener('click', () => {
    imgN += 1;
    if (imgN >= list.length) {
        imgN = list.length - 1;
    }
    setImage();
});

leftArrow.addEventListener('click', () => {
    imgN -= 1;
    if (imgN < 0) {
        imgN = 0;
    }
    setImage();
});

const button = document.createElement('button');
button.textContent = '自動再生する';
div.appendChild(button);

let autoplay = false;

button.addEventListener('click', () => {
    if (autoplay == false) {
        button.textContent = '停止する'
        autoplay = setInterval(() => {
            imgN += 1;
            if (imgN >= list.length) {
                imgN = 0;
            }
            setImage();        
        }, 500);
    } else {
        clearInterval(autoplay);
        autoplay = false;
        button.textContent = '自動再生する';
    }
});
