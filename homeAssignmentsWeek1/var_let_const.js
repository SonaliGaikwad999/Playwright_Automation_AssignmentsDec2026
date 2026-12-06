
//Redeclaration and reassignment 
var designation = 'Tester';
var designation = 'software tester'
    console.log(designation);
    console.log(typeof designation);

// Redeclaration    
let userName='Test';
    userName='Leaf'; // cannot be redeclared as it is block scoped variable
    console.log(userName);
    console.log(typeof userName);

// const cannot be redeclared or reassigned as it is a block scoped variable
const num=10;
console.log(num);
    console.log(typeof num);