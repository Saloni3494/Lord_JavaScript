// String indexing 
// index always start from 0
let firstName = "RohitBhai";

//  R    o   h   i   t   
//  0    1   2   3   4   

console.log(firstName[0]);
// length of string 
// firstName.length 

console.log(firstName.length);  // spaces are count in length

console.log(firstName[firstName.length-2]); // index from last

// last Index : length - 1 

// --------------------Ways to create string--------------------------

//Way - 1 (as primitive, using string literals)
const string1 = "A string primitive";
const string2 = 'Also a string primitive';
const string3 = `Yet another string primitive`;

//Way - 2 (as Objects, using String() constructor)
const string4 = new String("A String object");
