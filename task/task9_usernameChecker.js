// Array: ["admin", "user1", "guest", "admin", "user2"]
// Tasks:
// Ensure usernames are unique
// Check if "admin" already exists
// Add "superuser" only if it doesn't exist

let userNames = ["admin", "user1", "guest", "admin", "user2"];

// 1️⃣ Ensure usernames are unique
let uniqueUser = [];
for (let i = 0; i < userNames.length; i++) {
    if (!uniqueUser.includes(userNames[i])) {
        uniqueUser.push(userNames[i]);
    }
}
console.log("Unique usernames:", uniqueUser);


let hasAdmin = uniqueUser.includes("admin");
console.log(hasAdmin);

if (!uniqueUser.includes("superuser")) {
    uniqueUser.push("superuser");
}
console.log(uniqueUser);


