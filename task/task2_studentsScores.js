// Array: [78, 45, 89, 62, 91, 54]
// Tasks:
// Count how many students passed (pass ≥ 60)
// Create a new array of grades (A, B, C, F)
// Sort the scores in descending order

let arr = [78, 45, 89, 62, 91, 54];
let count = 0;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] >= 60) {
        count++;
    }
}

console.log(count);

let grade = [];

for (let i = 0; i < arr.length; i++) {
    let score = arr[i];
    if (score >= 90) {
        grade.push("A");
    } else if (score >= 80) {
        grade.push("B");
    } else if (score >= 60) {
        grade.push("C");
    } else {
        grade.push("F");
    }
}

console.log(grade);

let arr2 = [78, 45, 89, 62, 91, 54]; 
arr2.sort(function(a, b) {
    return b - a; 
});
console.log(arr2);