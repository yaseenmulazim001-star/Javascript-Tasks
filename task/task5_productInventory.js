// {
//   laptop: 5,
//   mobile: 10,
//   tablet: 2
// }

// Tasks:
// Find total items in inventory
// Check if any product is out of stock
// Increase each product quantity by 2

let inventory = {
  laptop: 5,
  mobile: 10,
  tablet: 2
};

let tItem = 0;
for (let p in inventory) {
    tItem += inventory[p];
}

console.log(tItem);

let outOfStock = false;
for (let p in inventory) {
    if (inventory[p] === 0) {
        outOfStock = true;
        break;
    }
}

console.log(outOfStock);

for (let p in inventory) {
    inventory[p] += 2;
}

console.log(inventory);
console.log(inventory.laptop)

