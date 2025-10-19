/**
 * Looping Techniques in JavaScript
 * 1. for loop
 * 2. while loop
 * 3. do...while loop
 * 4. for...in loop ---> use in for objects looping
 * 5. for...of loop ---> use in for arrays looping
 * 
 * 
 */


const friends = ['Alice', 'Bob', 'Charlie', 'David'];

for(const friend of friends){
    console.log(friend);
}

for(let i = 0; i < 10; i++){
    console.log(i);
    console.log(friends[i]);
}


for(let i = 0; i < friends.length; i++){
    console.log(i);
    console.log(friends[i]);
}


const numbers = [10, 20, 30, 40, 50];

for(let i = 0; i < numbers.length; i++){
    console.log(numbers[i]);
}


let i = 0;
while(i < friends.length){
    console.log(friends[i]);
    i++;
}


let n = 0;
while(n < numbers.length){
    console.log(numbers[n]);
    n++
}