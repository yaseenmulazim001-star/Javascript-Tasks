// Array: [32, 30, 29, 35, 33, 31, 34]
// Tasks:
// Find the average temperature
// Find days hotter than average
// Replace temperatures below 30 with "Cold"

let temps = [32, 30, 29, 35, 33, 31, 34];

let sum = 0;
for (let i = 0; i < temps.length; i++) {
    sum += temps[i];
}

let avg = sum / temps.length;
console.log(avg);

let hDays = [];
for (let i = 0; i < temps.length; i++) {
    if (temps[i] > avg) {
        hDays.push(temps[i]);
    }
}

console.log(hDays);

for (let i = 0; i < temps.length; i++) {
    if (temps[i] < 30) {
        temps.splice(i, 1, "Cold"); 
    }
}

console.log(temps);
