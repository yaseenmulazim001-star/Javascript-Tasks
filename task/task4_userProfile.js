// {
//   name: "Rizwan",
//   age: 22,
//   skills: ["JS", "HTML", "CSS"],
//   isActive: true
// }

// Tasks:
// Add a new skill "React"
// Increase age by 1
// Convert this object into a sentence: "Rizwan is 23 years old and knows JS, HTML, CSS, React"

let person = {
  name: "Rizwan",
  age: 22,
  skills: ["JS", "HTML", "CSS"],
  isActive: true
};

person.skills.push("React");
console.log(person.skills);

person.age += 1;
console.log(person.age);

let sentence = `${person.name} is ${person.age} years old and knows ${
               person.skills[0] + ", " + 
               person.skills[1] + ", " + 
               person.skills[2] + ", " + 
               person.skills[3]
}`;
console.log(sentence);

