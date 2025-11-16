//Questions Level - 1

//Q1. Write a function sayHello() that prints "Hello Javascript".

// function sayHello() {
//     console.log("Hello Javascript")
// }

// sayHello();

//Q2. Create a function add(a,b) that returns their sum and log the result.

// function add(a,b) {
//     return a + b;
// };

// let ans = add(7,5);
// console.log(ans);

//Q3. Writes a function with a default parameter name = "Guest" that prints "Hi <name>".

// function greeting(guest = "Guest") {
//     console.log(`Hi ${guest}`)
// }

// greeting();

//Q4. Use rest parameters to make a function that adds unlimited numbers.

// function addsUnlimited(...nums) {
//     let sum = 0;
//     nums.forEach(function (val) {
//         sum = sum + val;
//     })
//     console.log(sum);
// }
// addsUnlimited(1, 2, 3)

// function addsUnlimited(...nums) {
//     let sum = 0;
//     for(let i = 0; i<nums.length; i++) {
//         sum = sum + nums[i]
//     }
//     console.log(sum)
// }
// addsUnlimited(1, 2, 3);

// function addsUnlimited(...nums) {
//     let ans = nums.reduce(function (acc, val){
//         return acc + val
//     }, 0)
//     console.log(ans)
// }
// addsUnlimited(1, 2, 3);

//Q5. Create an IIFE that prints "I run instantly!".

// (function() {
//   console.log("I run Instantly!")
// })();

//Q6. Make a nested function where the inner one prints a variable from the outer one.

// function outer() {
//     let a = 12;
//     function inner () {
//         console.log(a)
//     }
//     inner();
// }
// outer();

//Q7. Create an array of 5 fruits. Add one at the end and remove one from the begining.

// let arr = ["Apple", "Orange", "Guava", "Pineapple", "Grapes"]
// arr.push("Mango")
// arr.shift()

//Q8. Use a for loop to print all elements of an array.
// let arr = [1, 2, 3, 4, 5, 6];
// for(let i = 0; i<arr.length; i++) {
//     console.log(arr[i]);
// }

//Q9. Create an object person with keys name, age, and city, and print each key's value.

// let lolo = {
//     name: "anirban",
//     age: 38,
//     city: "Kolkata",
//     education: "BA Graduate"
// };

// for(let key in lolo) {
//     console.log(key + " : " + lolo[key]);
// }

//Q10. Use setTimeout() to log "Time's up!" after 2 seconds.

// setTimeout(function () {
//   console.log("Time's up!");
// }, 2000)

//Level 2

//Q1. Write a higer-order function runtwice(fn) that takes another function and ececutes it two times.

// function runTwice(fn) {
//     fn();
//     fn();
// }

// runTwice(function () {
//     console.log("Hello");
// });

//Q2. Create one pure function that always returns the same output for given input, and one impure function using a global variable.

// function pure(a, b) {
//     console.log(a+b)
// }

// pure(1,2);
// pure(1,2);

// let global = 0;
// function impure(a) {
//     global++;
//     console.log(a+global);
// }

// impure(2);
// impure(2);

//Q3. Write a function that uses object destructuring inside parameters to extract and print name and age.

// function abcd ({name, age}) {
//    console.log(name, age);
// }

// abcd({ name: "anirban", age: 27 });

//Q4. Demonstrate the difference between normal function and arrow function when used as object methods (this issue).

// obj = {
//     name: "anirban",
//     fnc: function () {
//         console.log(this)
//     },
//     fnc2: () => {
//         console.log(this)
//     }
// }

// obj.fnc();
// obj.fnc2();

//Q5. Given an array of numbers, use map() to create a new array where each number is squared.

// let arr = [1, 2, 3, 4, 5]
// let newarr = arr.map(function (val) {
//     return val * val;
// })
// console.log(newarr);

//Q6. Use filter() to get only even numbers from an array.

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9]
// let newarr = arr.filter(function (val) {
//     return val%2 === 0;
// })
// console.log(newarr);

//Q7. Use reduce() to find the total salary from an array of numbers [1000, 2000, 3000].

// let salary = [1000, 2000, 3000];
//  newSalaray = salary.reduce(function (acc, val){
//     return acc + val;
// },0)

// console.log(newSalaray);

//Q8. Create an array of names and use some() and every() to test a condition (e.g., all names longer than 3 chat).

// let arr = ["anirban", "sangita", "debu", "om", "tom", "Pom", "rupam"]

// let ans = arr.some(function (val) {
//     return val.length > 3;
// })
// console.log(ans);

// let ans = arr.every(function (val) {
//     return val.length > 3;
// })
// console.log(ans)

//Q9. Create an object user and test the behaviour of object.freeze() and Object.seal() by adding/changing keys.

// let user = {
//     name: "anirban",
//     age: 38,
//     email: "anirban@test.com",
// };

// // Object.freeze(user);
// Object.seal(user);

// user.age = 87;
// user.name = "Anumita";

//Q10. Create a nested object (user -> address -> city) and access the city name inside it.

// let obj = {
//     user: {
//         name: "anirban",
//         address: {
//             city: "Bhopal",
//         },
//     },
// };

// let { city } = obj.user.address;
