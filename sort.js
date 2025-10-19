const person = ['ravi', 'ajay', 'sachin', 'vijay', 'amar', 'rahul'];

const sortedPerson = person.sort();

console.log(sortedPerson);


//sort ---->
// Ascending order----> smaller to larger
// Descending order----> larger to smaller

const numbers = [40, 100, 1, 5, 25, 10];
//const numbers_asc = numbers.sort(); 
//console.log(numbers_asc);  //incorrect sorting not working for numbers


const numbers_asc = [...numbers].sort(function(a, b){return a - b}); 
console.log(numbers_asc);  //correct sorting for numbers in ascending order 

const numbers_desc = [...numbers].sort(function(a, b){return b - a}); 
console.log(numbers_desc);  //correct sorting for numbers in descending order   


