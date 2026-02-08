// let orders = [
//   { id: 1, items: ["pen", "book", "pen"], total: 120 },
//   { id: 2, items: ["pencil", "book"], total: 80 },
//   { id: 3, items: ["pen", "notebook", "pen"], total: 200 }
// ];

// Tasks:
// Remove duplicate items in each order
// Find total revenue
// Find orders above average order value
// Get a set of all unique items sold

let orders = [
  { id: 1, items: ["pen", "book", "pen"], total: 120 },
  { id: 2, items: ["pencil", "book"], total: 80 },
  { id: 3, items: ["pen", "notebook", "pen"], total: 200 }
];

orders.forEach(order => {
    order.items = [...new Set(order.items)];

});

console.log("Orders with unique items:", orders);

// All unique items sold
let soldItem = new Set();
orders.forEach(order => {
    order.items.forEach((item) => {
    soldItem.add(item);
});
});
let uniqueSold = [...soldItem];
console.log(uniqueSold);


let totalRevenue = 0;
for (let i = 0; i < orders.length; i++) {
    totalRevenue  += orders[i].total;
}
console.log("Total revenue:", totalRevenue);

// Orders above average
let avgOrder = totalRevenue / orders.length;
let aboveAvg = [];
for (let i = 0; i < orders.length; i++) {
    if (orders[i].total > avgOrder) {
        aboveAvg.push(orders[i]);
    }
}
console.log("Orders above average:", aboveAvg);

