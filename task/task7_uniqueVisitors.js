// Array: ["A", "B", "A", "C", "B", "D"]
// Tasks:
// Remove duplicate visitors
// Count unique visitors
// Convert the set back into an array

let visitors = ["A", "B", "A", "C", "B", "D"];


let uniqSet = new Set(visitors);


let uniqCount = uniqSet.size;
console.log("Number of unique visitors:", uniqCount);


let uniqArray = [];
for (let visitor of uniqSet) {
    uniqArray.push(visitor);
}

console.log("Unique visitors array:", uniqArray);

