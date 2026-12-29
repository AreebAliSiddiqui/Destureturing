// let cars = ["mehran","fx","alto","cultus"];
// let myCar = new Set(cars)
// console.log(myCar);
// console.log(cars);

// for (let car of myCar){
//     console.log(car)
    
// }

// let mycar = [...myCar]
// console.log(mycar);

// let emails =["areeb@gmail.com","areeb@gmail.com","ali@gmail.com","usman@gmail.com","usman@gmail.com"]
// let myEmails = new Set(emails);
// console.log(myEmails);



// // Question 1 — Set: Student Skills Manager
// // Scenario: Tum ek student skills manager bana rahe ho. Students ki skills ki list mein duplicate skills bhi aa sakti hain.

// // Set Practice
// //  Intermediate


// // Given data:

// const skills = [
//     "HTML",
//     "CSS",
//     "JavaScript",
//     "HTML",
//     "React",
//     "CSS",
//     "Node.js"
// ];


// // Tasks:
// // 1. Is array se ek Set banao taake duplicate skills remove ho jayein.
// // 2. Set ka total size print karo.
// // 3. "MongoDB" aur "Express" Set mein add karo.
// // 4. Check karo ke "React" Set mein exist karta hai ya nahi.
// // 5. "CSS" ko Set se delete karo.
// // 6. Updated Set ko for...of loop se print karo.
// // 7. Set ko dobara array mein convert karo using spread operator.
// // 8. Set ko clear karo aur confirm karo ke uska size zero ho gaya hai.
// // Expected result: Starting mein 5 unique skills honi chahiye.

// let mySkills = new Set(skills);
// console.log(mySkills.size);
// mySkills.add("MongoDB");
// mySkills.add("Express");
// console.log(mySkills.has("React"));
// mySkills.delete("CSS")
// for (let values of mySkills){
//     console.log(values);
    
// } 
// let newSkills = [...mySkills];
// console.log(newSkills);
// mySkills.clear();
// console.log(mySkills.size);


// // Question 2 — Map: Student Marks Management System
// // Scenario: Tum ek student marks management system bana rahe ho. Har student ki ID uski key hogi aur uske marks value honge.

// // Map Practice
// //  Intermediate–Advanced


// // Tasks:
// // 1. Ek empty Map banao.
// // 2. Ye students add karo:
// // Student ID	Name	Marks
// // 101	Ali	85
// // 102	Ahmed	72
// // 103	Sara	91
// // 104	Zain	65

// // 3. .set() use karke students ka data add karo. Har value ek object honi chahiye.
// // 4. Student ID 103 ke marks .get() se access karo.
// // 5. Check karo ke ID 105 Map mein exist karti hai ya nahi using .has().
// // 6. Student 102 ke marks update karke 80 karo.
// // 7. Student 104 ko Map se delete karo.
// // 8. Map ki total entries .size se print karo.
// // 9. for...of loop aur destructuring use karke har student ki ID, name aur marks print karo.
// // 10. .keys(), .values() aur .entries() use karke data display karo.
// // 11. Ek object ko Map ki key bana kar ek extra student add karo. Phir usi object reference se uska data access karo.
// // 12. Finally Map ko .clear() karo aur confirm karo ke Map empty hai.



// // Expected output example:
// // Student ID: 101
// // Name: Ali
// // Marks: 85

// // Student ID: 102
// // Name: Ahmed
// // Marks: 80

// let studentData = new Map();
// studentData.set(101,{
//     name:"Ali",
//     marks:85
// })
// studentData.set(102,{
//     name:"Ahmed",
//     marks:72
// })
// studentData.set(103,{
//     name:"Sara",
//     marks:91
// })
// studentData.set(104,{
//     name:"Zain",
//     marks:65
// })
// console.log(studentData);
// console.log(studentData.get(103).marks);
// console.log(studentData.has(105));
// studentData.set(102,{
//     name:"Ahmed",
//     marks:80
// });
// studentData.delete(104);
// console.log(studentData);
// console.log(studentData.size);

// for(let [key,value] of studentData){
//  console.log(`id ${key}`);
//  console.log(`Name ${value.name}`);
//  console.log(`Marks ${value.marks}`);
 
// }

// console.log(studentData.keys());
// console.log(studentData.values());
// console.log(studentData.entries());

// let obj = {name:"areeb"};
// studentData.set(obj,95)
// console.log(studentData.get(obj));
// studentData.clear()
// console.log(studentData.size);

// const students = [
//     { name: "Ali", marks: 85 },
//     { name: "Ahmed", marks: 45 },
//     { name: "Sara", marks: 90 },   
//     { name: "Usman", marks: 35 }
// ];

// let passedStudents = students.filter(curEle=>{
//     if(curEle.marks >= 50){
//         return curEle
//     }
// })ddf
// console.log(passedStudents);

// let numbers =[1,2,3,4,5,6,7,8,9];
// let total = numbers.reduce((accu,curEle)=>{
//     return accu + curEle
// })
// console.log(total);


// let productPrice = 500;

// function discount10(){
//     let discount = productPrice * 0.1;
//     let totalPrice = productPrice - discount;
//     console.log(totalPrice);
    
// }


// function discount20(){
//     let discount = productPrice * 0.2;
//     let totalPrice = productPrice - discount;
//     console.log(totalPrice);
// }

// function calculateFinalPrice(){
//     let randomNum = Math.floor(Math.random() * 2);
//     if(randomNum === 0){
//         discount10();
//     }else{
//         discount20();
//     }
// }
// calculateFinalPrice();
    

// function discount10(price){
//     return price - (price * 0.1);
// }


// function discount20(price){
//     return price - (price * 0.2);
// }

// function calculateFinalPrice(price,fn){
//     let total = fn(price);
//     console.log(total);
    
// }
// calculateFinalPrice(500,discount10);
// calculateFinalPrice(500,discount20);
// hhh

// console.log(a);

// var a = 10;

// function show() {
//     console.log(a);
//     var a = 20;
//     console.log(a);
// }

// show();

// console.log(a);

// function one() {
//     console.log("One");

//     two();

//     console.log("Four");
// }

// function two() {
//     console.log("Two");

//     three();

//     console.log("Three completed");
// }

// function three() {
//     console.log("Three");
// }

// one();


function counter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const firstCounter = counter();
const secondCounter = counter();

console.log(firstCounter());
console.log(firstCounter());
console.log(secondCounter());
console.log(firstCounter());

// sssks
// hshsdjj