// Q1. Basic Array Destructuring
// Ek array diya gaya hai:
// const fruits = ["Apple", "Banana", "Mango", "Orange"];


// Tasks:
// 1. Destructuring use karke first, second aur third fruit separate variables mein store karo.
// 2. Teeno variables console mein print karo.

// const fruits = ["Apple", "Banana", "Mango", "Orange"];

// const [fisrt,second,third] = fruits;
// console.log(fisrt);
// console.log(second);
// console.log(third);


// Q2. Skipping Array Values
// const numbers = [10, 20, 30, 40, 50];


// Tasks:
// 1. First value ko a mein store karo.
// 2. Second value skip karo.
// 3. Third value ko b mein store karo.
// 4. Remaining values ko ignore kar

// const numbers = [10, 20, 30, 40, 50];
// const [a,,b] = numbers
// console.log(a);
// console.log(b);

// Q3. Object Destructuring with Renaming
// const student = {
//     name: "Areeb",
//     age: 19,
//     course: "BSCS",
//     university: "Ilma University"
// };


// Tasks:
// 1. name ko studentName variable mein store karo.
// 2. course ko studentCourse variable mein store karo.
// 3. age ko studentAge variable mein store karo.
// 4. Variables print karo.

// const {name:studentName,course:studentCourse,age:studentAge } = student;
// console.log(studentName);
// console.log(studentAge);
// console.log(studentCourse);


// 4. Default Values in Destructuring
// const employee = {
//     name: "Ali",
//     salary: 50000,
//     department:"Free"
// };


// Tasks:
// 1. name extract karo.
// 2. salary extract karo.
// 3. department extract karo, lekin agar property available na ho toh default value "IT" honi chahiye.

// const {name,salary,department = "IT"} = employee
// console.log(name);
// console.log(salary);
// console.log(department);




// const copy = {
//     ...employee,
//     department:"IT"
// }
// console.log(copy);



// Q5. Array Rest Operator
// const numbers = [5, 10, 15, 20, 25, 30];


// Tasks:
// 1. First number ko firstNumber mein store karo.
// 2. Second number ko secondNumber mein store karo.
// 3. Baqi saare numbers ko remainingNumbers mein collect karo.
// 4. Teeno variables print karo.

// const [fisrt,second,...remaining] = numbers
// console.log(fisrt);
// console.log(second);
// console.log(remaining);



// Q6. Rest Operator with Functions
// Ek function banao jiska naam showSubjects ho.

// Requirements:
// 1. Function ka first parameter student ka name ho.
// 2. Baqi saare parameters Rest Operator se collect hone chahiye.
// 3. Student ka name print karo.
// 4. Saare subjects ek array mein print karo.
// Function ko is tarah call karna:
// showSubjects("Areeb", "HTML", "CSS", "JavaScript", "React");

function showSubjects(name,...subjects){
   console.log(name);
   console.log(subjects);
   
}
showSubjects("Areeb", "HTML", "CSS", "JavaScript", "React");


// Q7. Object Rest Destructuring
const user = {
    id: 101,
    name: "Areeb",
    email: "areeb@gmail.com",
    password: "abc123",
    city: "Karachi"
};


// Tasks:
// 1. password ko separately extract karo.
// 2. Rest operator ki madad se baqi properties ko userInfo naam ke object mein collect karo.
// 3. Dono variables print karo.

const {password,...userInfo} = user;
console.log(password);
console.log(userInfo);


// Q8. Copy an Array Using Spread
const originalArray = [10, 20, 30, 40];


// Tasks:
// 1. Spread operator use karke originalArray ki copy banao.
// 2. Copy mein 50 aur 60 add karo.
// 3. Original aur copied array dono print karo.
// 4. Check karo ke original array change hua ya nahi.
// Expected output:

let copyArry = [...originalArray,50,60];
console.log(originalArray);
console.log(copyArry);


// Q9. Merge Two Arrays
const frontend = ["HTML", "CSS", "JavaScript"];

const backend = ["Node.js", "Express.js", "MongoDB"];


// Tasks:
// 1. Spread operator use karke dono arrays merge karo.
// 2. New array ka naam fullStack rakho.
// 3. Complete array print karo.

const fullStack = [...frontend,...backend];
console.log(fullStack);


// Q10. Spread with Objects
// const student = {
//     name: "Areeb",
//     age: 19,
//     course: "BSCS"
// };


// Tasks:
// 1. Spread operator se original object ki copy banao.
// 2. Copy mein age 20 kar do.
// 3. Copy mein city: "Karachi" add karo.
// 4. Original aur updated object dono print karo.
// 5. Verify karo ke original object ki age 19 hi hai.

// const copyStudent = {
//     ...student,
//     age :20,
//     city: "karachi",
// }
// console.log(student);
// console.log(copyStudent);


// Final Challenge — Student Management
// Advanced
// Ab ek practical problem solve karo jisme teeno concepts use honge.

// Tumhein ye data diya gaya hai:
const student = {
    id: 101,
    name: "Areeb",
    age: 19,
    skills: ["HTML", "CSS", "JavaScript"],
    address: {
        city: "Karachi",
        country: "Pakistan"
    }
};


// Requirements:
// 1. Object destructuring se name aur age extract karo.
// 2. Nested destructuring se city extract karo.
// 3. Skills array mein se first skill separately extract karo aur remaining skills Rest operator se collect karo.
// 4. Spread operator use karke skills array ki copy banao aur usmein "React" add karo.
// 5. Spread operator use karke student object ki copy banao aur usmein isEnrolled: true add karo.
// 6. Original student object aur updated object dono print karo.

// const {name,age} = student;
// console.log(name);
// console.log(age);
// const {city} = student.address;
// console.log(city);
// const [first,...remaining] = student.skills;
// console.log(first);
// console.log(remaining);
// const copySkills = [...student.skills,"React"];
// console.log(copySkills);
// const StudentCopy = {
//     ...student,
//     isEnrolled : true,
// }
// console.log(student);
// console.log(StudentCopy);


// Q1. Default Values in Destructuring
// Ye object diya gaya hai:
const product = {
    name1: "Laptop",
    price: 120000,
    brand: "Dell"
};


// Tasks:
// 1. name, price aur brand ko destructuring se extract karo.
// 2. discount property bhi extract karo.
// 3. Agar discount property object mein available nahi hai, toh uski default value 10 honi chahiye.
// 4. Saari values console mein print karo.

const {name1,price,brand,discount = 10} = product
console.log(name1);
console.log(price);
console.log(brand);
console.log(discount);


// Q2. Nested Destructuring
// Ye object diya gaya hai:

const employee = {
    name: "Ali",
    age: 25,
    address: {
        city: "Karachi",
        country: "Pakistan"
    },
    job: {
        title: "Developer",
        salary: 80000
    }
};


// Tasks:
// 1. name aur age extract karo.
// 2. Nested destructuring se city aur country extract karo.
// 3. job object se title aur salary extract karo.
// 4. Saari values print karo.

const {name,age,address:{city,country},job:{title,salary}} = employee
console.log(name);
console.log(city);
console.log(age);
console.log(country);
console.log(title);
console.log(salary);
