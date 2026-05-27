// Task 1
let employees = [
  {name: "Surya", salary: 200000},
  {name: "Shreyas", salary: 500000},
  {name: "Ajay B", salary: 700000}
];
employees.filter(emp => emp.salary > 300000).forEach(emp => {
  console.log(`Congrats ${emp.name}`);
});

// Task 2
let cart = [1200, 3400, 500, 999];
let total = cart.reduce((acc, curr) => acc + curr, 0);
console.log(total);

// Task 3
let user = "ajay";
console.log(user.slice(0, 1).toUpperCase() + user.slice(1));

// Task 4
let otp = "560890";
console.log(otp.includes("0") ? "Valid OTP" : "Invalid OTP");

// Task 5
let orders = ["burger", "pizza"];
orders.push("shawarma");
orders.pop();
console.log(orders);

// Task 6
let marksList1 = [40, 50, 70, 80];
console.log(marksList1.every(mark => mark >= 35));

// Task 7
let customer = [
  {name: "Murugadas", purchase: 5000},
  {name: "Shreyas", purchase: 15000},
  {name: "Ajay B", purchase: 25000}
];
let vip = customer.find(c => c.purchase > 10000);
console.log(vip.name);

// Task 8
let msg = "hello";
console.log(msg.split("").reverse().join(""));

// Task 9
let products = ["tv", "laptop", "mobile", "watch"];
console.log(products.indexOf("mobile"));

// Task 10
let marksList2 = [99, 45, 12, 67, 89];
console.log(marksList2.sort((a, b) => a - b));

// Task 11
let movies1 = ["Jailer", "Leo", "Vikram"];
console.log(movies1.some(movie => movie === "Leo"));

// Task 12
let num = "6383366774";
console.log(num.slice(-4));

// Task 13
let mark = 78;
console.log(mark >= 35 ? "Pass" : "Fail");

// Task 14
function calculateFare(baseFare, extraKm) {
  return baseFare + extraKm;
}
console.log(calculateFare(100, 50));

// Task 15
let tag = "web developer";
console.log(tag.replaceAll(" ", "_"));

// Task 16
let movies2 = [
  {name: "A", age: 13},
  {name: "B", age: 18},
  {name: "C", age: 10}
];
movies2.filter(m => m.age < 18).forEach(m => console.log(m.name));

// Task 17
let product = "iphone";
console.log(product.startsWith("i"));

// Task 18
let groups = ["office", "friends", "family"];
groups.forEach((group, index) => {
  console.log(`${index + 1} ${group}`);
});

// Task 19
let salaryArr = [20000, 50000, 70000, 10000];
let highestSalary = salaryArr.reduce((max, curr) => curr > max ? curr : max, salaryArr[0]);
console.log(highestSalary);

// Task 20
let password = "ajay@password";
console.log(password.length >= 8 && password.includes("@") ? "Strong Password" : "Weak Password");