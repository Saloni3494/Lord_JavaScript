// rules for naming variables 

// you cannot start with number 
// example :- 
// 1value (invalid)
// value1 (valid)

var value1 = 2;
console.log(value1);
console.log(value1 ** 3);  // power of value
console.log(value1 ** 0.5); // square root

// you can use only undersore _ or dollar symbol 
// first_name (valid)
// _firstname (valid) 

// first$name (valid)
// $firstname (valid)

// you cannot use spaces 
// var first_name = "Rohit"; // snake case writing 
// var firstName = "rohit"; // camel case writing 
// first name (invalid)

// convention for pro
// start with small letter and use camelCase 

// -------------------------------------------------changes--------------------------------------------------------------------------//

let userName = "Alex";      // camelCase (Preferred)
let UserName = "Alex";      // PascalCase (Not wrong, but reserved for classes)
let user_name = "Alex";     // snake_case (More common in Python, not JS)

//Use meaningful variable names
let a = 42; // Unable to understand what does 'a' mean?
let userAge = 42; // Undertood much better!

//JavaScript is Case-Sensitive
let age = 25;
let Age = 30;
console.log(age); // 25
console.log(Age); // 30

//can't use reserved words as variable names
let function = "oops"; // Invalid
let return = "something"; // Invalid

//variables can include letters, digits, underscore, or dollar sign, but no spaces
let my full name = "Jane Doe"; // Invalid! Spaces not allowed

//variable must begin with letter, underscore(_), or dollar sign($) :-
let name = "Rohit";  // Valid
let _privateData = "secret"; // Valid
let $price = 99.99; // Valid
let 2cool = true; // Invalid! Can't start with a number
