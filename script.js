/*
A. JAVASCRIPT OBJECTS:
Make an array containing at least 5 JavaScript objects.
*/
const users = [
  { id: 1, name: "Oliver", age: 23, active: true, role: "admin" },
  { id: 2, name: "Oni", age: 22, active: true, role: "manager" },
  { id: 3, name: "Griz", age: 23, active: false, role: "user" },
  { id: 4, name: "Arlene", age: 22, active: true, role: "user" },
  { id: 5, name: "Shi", age: 23, active: false, role: "user" }
];

console.log(users);


/*
B. Use the same array and use the forEach() method to print each object in the array.
*/
const usersB = [
  { id: 1, name: "Oliver", age: 23, active: true, role: "admin" },
  { id: 2, name: "Oni", age: 22, active: true, role: "manager" },
  { id: 3, name: "Griz", age: 23, active: false, role: "user" },
  { id: 4, name: "Arlene", age: 50, active: true, role: "user" },
  { id: 5, name: "Shi", age: 15, active: false, role: "user" }
];

usersB.forEach((user, index) => {
  console.log(`Index ${index}:`, user);
});


/*
C. Use the same array and demonstrate a sample code using the push() method on the array.
*/
const usersC = [
  { id: 1, name: "Oliver", age: 23, active: true, role: "admin" },
  { id: 2, name: "Oni", age: 22, active: true, role: "manager" },
  { id: 3, name: "Griz", age: 23, active: false, role: "user" },
  { id: 4, name: "Arlene", age: 50, active: true, role: "user" },
  { id: 5, name: "Shi", age: 15, active: false, role: "user" }
];

const newLengthAfterPush = usersC.push({ id: 6, name: "Janna", age: 20, active: true, role: "user" });
console.log("New length after push:", newLengthAfterPush);
console.log("Array after push:", usersC);


/*
D. Use the same array and demonstrate a sample code using the unshift() method on the array.
*/
const usersD = [
  { id: 1, name: "Oliver", age: 23, active: true, role: "admin" },
  { id: 2, name: "Oni", age: 22, active: true, role: "manager" },
  { id: 3, name: "Griz", age: 23, active: false, role: "user" },
  { id: 4, name: "Arlene", age: 50, active: true, role: "user" },
  { id: 5, name: "Shi", age: 15, active: false, role: "user" }
];

const newLengthAfterUnshift = usersD.unshift({ id: 0, name: "Jean", age: 20, active: true, role: "guest" });
console.log("New length after unshift:", newLengthAfterUnshift);
console.log("Array after unshift:", usersD);


/*
E. Use the same array and demonstrate a sample code using the filter() method on the array.
*/
const usersE = [
  { id: 0, name: "Isaac", age: 20, active: true, role: "guest" },
  { id: 1, name: "Oliver", age: 23, active: true, role: "admin" },
  { id: 2, name: "Oni", age: 22, active: true, role: "manager" },
  { id: 3, name: "Griz", age: 23, active: false, role: "user" },
  { id: 4, name: "Arlene", age: 50, active: true, role: "user" },
  { id: 5, name: "Shi", age: 15, active: false, role: "user" },
  { id: 6, name: "James", age:24, active: true, role: "user" }
];

const activeUsers = usersE.filter(user => user.active);
console.log("Active users:", activeUsers);


/*
F. Use the same array and demonstrate a sample code using the map() method on the array.
*/
const usersF = [
  { id: 0, name: "Isaac", age: 20, active: true, role: "guest" },
  { id: 1, name: "Oliver", age: 23, active: true, role: "admin" },
  { id: 2, name: "Oni", age: 22, active: true, role: "manager" },
  { id: 3, name: "Griz", age: 23, active: false, role: "user" },
  { id: 4, name: "Arlene", age: 50, active: true, role: "user" },
  { id: 5, name: "Shi", age: 15, active: false, role: "user" },
  { id: 6, name: "James", age:24, active: true, role: "user" }
];

const userSummaries = usersF.map(u => `${u.name} - ${u.role} (${u.age})`);
console.log("User summaries:", userSummaries);


/*
G. Use the same array and demonstrate a sample code using the reduce() method on the array.
*/
const usersG = [
  { id: 0, name: "Isaac", age: 20, active: true, role: "guest" },
  { id: 1, name: "Oliver", age: 23, active: true, role: "admin" },
  { id: 2, name: "Oni", age: 22, active: true, role: "manager" },
  { id: 3, name: "Griz", age: 23, active: false, role: "user" },
  { id: 4, name: "Arlene", age: 50, active: true, role: "user" },
  { id: 5, name: "Shi", age: 15, active: false, role: "user" },
  { id: 6, name: "James", age:24, active: true, role: "user" }
];

const totalAge = usersG.reduce((sum, user) => sum + user.age, 0);
console.log("Total age:", totalAge);


/*
H. Use the same array and demonstrate a sample code using the some() method on the array.
*/
const usersH = [
  { id: 0, name: "Isaac", age: 20, active: true, role: "guest" },
  { id: 1, name: "Oliver", age: 23, active: true, role: "admin" },
  { id: 2, name: "Oni", age: 22, active: true, role: "manager" },
  { id: 3, name: "Griz", age: 23, active: false, role: "user" },
  { id: 4, name: "Arlene", age: 50, active: true, role: "user" },
  { id: 5, name: "Shi", age: 15, active: false, role: "user" },
  { id: 6, name: "James", age:24, active: true, role: "user" }
];

const hasAdmin = usersH.some(user => user.role === "admin");
console.log("Has at least one admin?", hasAdmin);


/*
I. Use the same array and demonstrate a sample code using the every() method on the array.
*/
const usersI = [
  { id: 0, name: "Isaac", age: 20, active: true, role: "guest" },
  { id: 1, name: "Oliver", age: 23, active: true, role: "admin" },
  { id: 2, name: "Oni", age: 22, active: true, role: "manager" },
  { id: 3, name: "Griz", age: 23, active: false, role: "user" },
  { id: 4, name: "Arlene", age: 50, active: true, role: "user" },
  { id: 5, name: "Shi", age: 15, active: false, role: "user" },
  { id: 6, name: "James", age:24, active: true, role: "user" }
];

const allAdults = usersI.every(user => user.age >= 18);
console.log("Are all users adults (18+)?", allAdults);