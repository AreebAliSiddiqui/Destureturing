// MCQ's



// 1. What is the output?

// let greet = function() { console.log('Hello'); }; greet();

// undefined

// Hello  //correct

// Error



// 2. Which statement is correct about First-Class Functions?

// Functions can only be called  //correct

// Functions can be treated like values

// Functions cannot be returned



// 3. What is the output?

// function add(a, b) { return a + b; } function run(fn) { return fn(4, 5); } console.log(run(add));

// 9    //correct

// 45

// undefined



// 4. Which one is a Higher-Order Function?

// function greet() { console.log('Hi'); }

// function run(fn) { fn(); }   //correct
 
// let age = 20;



// 5. What does this pass?

// runFunction(greet);

// Function reference    ///correct

// Function's return value

// A string



// 6. A Higher-Order Function can...

// Only receive a function

// Only return a function

// Receive or return a function, or both  //correct



function discount10(price){
    return price - (price * 0.1);
}


function discount20(price){
    return price - (price * 0.2);
}

function calculateFinalPrice(price,fn){
    let total = fn(price);
    console.log(total);
    
}
calculateFinalPrice(500,discount10);
calculateFinalPrice(500,discount20);