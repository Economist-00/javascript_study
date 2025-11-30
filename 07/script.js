'use strict';

console.log('Hello World!!');

const servants = ['犬', '猿', '雉'];

function showServants() {
    console.log('現在の家来は:');
    for (const servant of servants) {
        console.log(servant);
    }
    console.log(`の総勢 ${servants.length} 名です。`);
}

showServants();

servants.push('鬼');
showServants();

servants.push('桃');
showServants();


function appendServants(newcomer) {
    servants.push(newcomer);
    console.log('現在の家来は:');
    for (const servant of servants) {
        console.log(servant);
    }
    console.log(`の総勢 ${servants.length} 名です。`);
}

appendServants('爺');

function swapServants(newcomer) {
  servants.push(newcomer);
  const fired = servants.shift();  

  console.log('現在の家来は：');
  for (const servant of servants) {
    console.log(servant);
  }
  console.log(`の総勢 ${servants.length} 名です。`);

  return fired;
}

const retired = swapServants('鬼');
console.log(`${retired} thanks for your service`)

function getObject() {
    return {a: 'A', b: 'B', c: 'C'};
}

const {a: av, c: cv} = getObject();

console.log(av)
console.log(cv)

const obj = {
    name: 'OJK',
    sayHello() {
        console.log(`Hello ${this.name}`);
    },
    sayHelloTwice() {
        this.sayHello();
        this.sayHello();
    }
};

obj.sayHello();

obj.name = '桃太郎';
obj.sayHelloTwice();