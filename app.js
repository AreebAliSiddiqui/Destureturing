// Q1. Basic Array Destructuring
// Ek array diya gaya hai:
// const fruits = ["Apple", "Banana", "Mango", "Orange"];


// Tasks:
// 1. Destructuring use karke first, second aur third fruit separate variables mein store karo.
// 2. Teeno variables console mein print karo.

const fruits = ["Apple", "Banana", "Mango", "Orange"];

const [fisrt,second,third] = fruits;
console.log(fisrt);
console.log(second);
console.log(third);


// Q2. Skipping Array Values
// const numbers = [10, 20, 30, 40, 50];


// Tasks:
// 1. First value ko a mein store karo.
// 2. Second value skip karo.
// 3. Third value ko b mein store karo.
// 4. Remaining values ko ignore kar

const numbers = [10, 20, 30, 40, 50];
const [a,,b] = numbers
console.log(a);
console.log(b);

// Q3. Object Destructuring with Renaming
const student = {
    name: "Areeb",
    age: 19,
    course: "BSCS",
    university: "Ilma University"
};


// Tasks:
// 1. name ko studentName variable mein store karo.
// 2. course ko studentCourse variable mein store karo.
// 3. age ko studentAge variable mein store karo.
// 4. Variables print karo.

const {name:studentName,course:studentCourse,age:studentAge } = student;
console.log(studentName);
console.log(studentAge);
console.log(studentCourse);


// 4. Default Values in Destructuring
const employee = {
    name: "Ali",
    salary: 50000
};


// Tasks:
// 1. name extract karo.
// 2. salary extract karo.
// 3. department extract karo, lekin agar property available na ho toh default value "IT" honi chahiye.

const copy = {
    ...employee,
    department:"IT"
}
console.log(copy);



// Q5. Array Rest Operator
const numbers = [5, 10, 15, 20, 25, 30];


// Tasks:
// 1. First number ko firstNumber mein store karo.
// 2. Second number ko secondNumber mein store karo.
// 3. Baqi saare numbers ko remainingNumbers mein collect karo.
// 4. Teeno variables print karo.