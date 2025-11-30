'use strict';

console.log('Hello World!!');

const obj = { a: 'A', b: 'B', c: 'C'};

console.log(obj.a);
console.log(obj['a']);

const prop = 'a';
console.log(obj.prop);
console.log(obj[prop]);

for (const prop in obj) {
    console.log(prop);
    console.log(obj[prop]);
}

for (const [prop, val] of Object.entries(obj)) {
    console.log(prop);
    console.log(val);
}

const profile = {
    name: 'OJK',
    bloodType: 'A',
    servants: ['犬', '猿', '雉'],
    style: { height: 165, weight: 52, waist: 76 }
};

console.log(profile.servants[2]);
console.log(profile.style.height);

for (const servant of profile.servants) {
    console.log(`家来: ${servant}`);
}

const myStyle = profile.style;
for (const prop in myStyle) {
    console.log(`${prop} is ${myStyle[prop]}`);
}

for (const [prop, val] of Object.entries(profile)) {
    if (prop == 'name' || prop == 'bloodType') {
        console.log(`${prop} is ${val}`);
    } 
}

const evList = [
  { name: 'サンダース', type: 'でんき', weight: 24.5, ability: 'ちくでん' },
  { name: 'ブースター', type: 'ほのお', weight: 25.0, ability: 'もらいび' },
  { name: 'エーフィ', type: 'エスパー', weight: 26.5, ability: 'シンクロ' },
  { name: 'ブラッキー', type: 'あく', weight: 27.0, ability: 'シンクロ' },
  { name: 'リーフィア', type: 'くさ', weight: 25.5, ability: 'リーフガード' },
  { name: 'ニンフィア', type: 'フェアリー', weight: 23.5, ability: 'メロメロボディ' },
  { name: 'グレイシア', type: 'こおり', weight: 25.9, ability: 'ゆきがくれ' },
  { name: 'シャワーズ', type: 'みず', weight: 29.0, ability: 'ちょすい' },
];

for (const ev of evList) {
    console.log(`${ev.name}のタイプは${ev.type}です`);
}

const nameList = evList
    .filter((ev) => ev.weight > 25)
    .map((ev) => `${ev.name} (${ev.weight}kg)`);
for (const n of nameList) {
    console.log(n);
}

evList
    .filter((ev) => ev.weight > 25)
    .map((ev) => `${ev.name} (${ev.weight}kg)`)
    .forEach((ev) => {console.log(ev)});

for (const ev of evList) {
    if (ev.weight > 25) {
        console.log(`${ev.name} (${ev.weight}kg)`)
    }
}

const table = document.querySelector('table');
const tr = document.createElement('tr');

for (const h of ['名前', 'タイプ', '体重', '特技']) {
    const th = document.createElement('th');
    th.textContent = h;
    tr.appendChild(th);
}

table.appendChild(tr);

for (const ev of evList) {
    const tr = document.createElement('tr');
    for (const prop in ev) {
        const td = document.createElement('td');
        td.textContent = ev[prop];
        if (prop == 'weight') {
            td.textContent += 'kg';
        }
        tr.appendChild(td);
    }
    table.appendChild(tr);
}
