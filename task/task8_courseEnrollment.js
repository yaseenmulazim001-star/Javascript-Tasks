// let courseA = ["umar", "saad", "mohsin"];
// let courseB = ["mohsin", "ali", "umar"];

// Tasks:
// Find students enrolled in both courses
// Find students enrolled in only one course
// Find total unique students

let cA = ["umar", "saad", "mohsin"];
let cB = ["mohsin", "ali", "umar"];

// Students in both courses

let bothCourses = [];
for (let i = 0; i < cA.length; i++) {
    for (let j = 0; j < cB.length; j++) {
        if (cA[i] === cB[j]) {
            bothCourses.push(cA[i]);
            break;
        }
    }
}
console.log("Students in both courses:", bothCourses);

let oneCourse = [];
for (let i = 0; i < cA.length; i++) {
    if (!cB.includes(cA[i])) oneCourse.push(cA[i]);
}
for (let i = 0; i < cB.length; i++) {
    if (!cA.includes(cB[i])) oneCourse.push(cB[i]);
}
console.log("Students in only one course:", oneCourse);


let allStudents = [];
for (let i = 0; i < cA.length; i++) {
    if (!allStudents.includes(cA[i])) allStudents.push(cA[i]);
}
for (let i = 0; i < cB.length; i++) {
    if (!allStudents.includes(cB[i])) allStudents.push(cB[i]);
}
console.log("Total unique students:", allStudents.length);
console.log("Unique students array:", allStudents);


