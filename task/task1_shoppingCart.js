

// You have an array of item prices: [499, 1299, 299, 799, 249]
// Tasks:
// Find the total price
// Find the highest price
// Remove items cheaper than 300
// Apply a 10% discount to all items

 // // total price
arr = [499, 1299, 299, 799, 249]
let total = 0;
for (i=0; i<arr.length;i++){
total += arr[i];
}
console.log(total);

// //heightest price
arr2 = [499, 1299, 299, 799, 249]
let high = arr2[0];
for (i=0; i<arr2.length;i++){
if (arr2[i]>high){
    high = arr2[i];
}
}
console.log(high);

// // Remove items cheaper than 300

arr3 = [499, 1299, 299, 799, 249]

let cheap = arr3[0];
let index = 0;
for (i=0; i<arr3.length;i++){
if (arr3[i]<cheap){
cheap = arr3[i];
index = i;
}
}
arr3.splice(index,1);
console.log(arr3);

// // Apply a 10% discount to all items

arr4 = [499, 1299, 299, 799, 249]
let discount = 10/100;
for (let i = 0; i < arr4.length; i++) {
arr4[i] = Math.floor(arr4[i] - (arr4[i] * discount));
}

console.log(arr4);

