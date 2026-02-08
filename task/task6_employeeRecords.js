// [
//   { name: "Amit", salary: 40000 },
//   { name: "Neha", salary: 55000 },
//   { name: "Karan", salary: 30000 }
// ]

// Tasks:
// Find the highest paid employee
// Increase salary by 10% for employees earning below 50k
// Return only employee names in a new array

let employees = [
  { name: "Amit", salary: 40000 },
  { name: "Neha", salary: 55000 },
  { name: "Karan", salary: 30000 }
];


let hPaid = employees[0];
for (let i = 1; i < employees.length; i++) {
    if (employees[i].salary > hPaid.salary) {
        hPaid = employees[i];
    }
}
console.log(`Highest paid employee: ${hPaid.name} "with salary" ${hPaid.salary}`);

let percent = 10 / 100;
for (let i = 0; i < employees.length; i++) {
    if (employees[i].salary < 50000) {
        employees[i].salary = employees[i].salary + (employees[i].salary* percent);
    }
}
console.log(employees);


let eNames = [];
for (let i = 0; i < employees.length; i++) {
    eNames.push(employees[i].name);
}
console.log(`Employee names:${eNames}`);

