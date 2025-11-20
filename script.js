const orders = [
  {
    id: 1,
    customer: "Jhon",
    items: [
      { name: "Ноутбук",  price: 50000, quantity: 1 },
      { name: "Мышь",     price: 1500,  quantity: 2 }
    ]
  },
  {
    id: 2,
    customer: "Alan",
    items: [
      { name: "Телефон", price: 30000, quantity: 1 },
      { name: "Чехол",   price: 1000,  quantity: 3 }
    ]
  },
  {
    id: 3,
    customer: "Jane",
    items: [
      { name: "Клавиатура", price: 2500,  quantity: 1 },
      { name: "Монитор",    price: 12000, quantity: 1 }
    ]
  }
];



// сумма каждого заказа

var sum1 = 0

for (var i = 0; i < orders[0].items.length; i++) {
    var element = orders[0].items[i]

    console.log(element);
    sum1 = sum1 + (element.price * element.quantity)
}

console.log(sum1);

var sum2 = 0

for (var i = 0; i < orders[1].items.length; i++) {
    var element = orders[1].items[i]

    console.log(element);
    sum2 = sum2 + (element.price * element.quantity)
}

console.log(sum2);

var sum3 = 0

for (var i = 0; i < orders[2].items.length; i++) {
    var element = orders[2].items[i]

    console.log(element);
    sum3 = sum3 + (element.price * element.quantity)
}

console.log(sum3);

// сумма всех заказов
console.log(sum1 + sum2 + sum3);

// самый большой заказ
var sum = 0

if (sum1 > sum) {
    sum = sum1
}

if (sum2 > sum) {
    sum = sum2
}

if (sum3 > sum) {
    sum = sum3
}

console.log(sum);

