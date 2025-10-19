const numbers = [10, 20, 30, 40, 50];   

console.log(numbers);

let reversedNumbers = numbers.reverse();
//console.log(reversedNumbers);



const rev_numbers = [];

for(const num of numbers){
    console.log(num);
    rev_numbers.unshift(num);
}

//console.log(rev_numbers);