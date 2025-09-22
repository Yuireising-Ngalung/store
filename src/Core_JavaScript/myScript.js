

console.log("Hello World");

for(let i = 1 ; i<= 10; i++){
    console.log(i)
}

function reverseString(str){
    let reversed = "";

    for(let i=str.length - 1; i>=0; i--){
        reversed += str[i]
    }

    return reversed
}

console.log(reverseString("Hello"))

function findLargest(arr){
    let max = arr[0];

    for(let i of arr){
        if(i > max){
            max = i;
        }
    }

    return max;
}

console.log(findLargest([1,2,3,4,5,6,9,7]))

function checkPrime(num){
    if(num < 2) return false

    for(let i = 2; i < num; i++){
        if(num % i === 0 ) return false
    }

    return true
}

console.log(checkPrime(2))

function isPalindrome(str){
    let reversed = str.split("").reverse().join("");
    return str.toLowerCase() === reversed.toLowerCase()
}

console.log(isPalindrome("Madam"))

function factorial(num){
    let factorial=1;
    for(let i=1; i<= num; i++){
        factorial *= i;
    }

    return factorial;
}

console.log(factorial(5))

function removeDuplicate(arr){
    return [...new Set(arr)];
}

console.log(removeDuplicate(["apple", "apple", "Mango", "grapes", "grapes", "orange"]))


function countVowels(str){
    let count = 0;
    let vowels = "aeiouAEIOU";

    for(let char of str){
        if(vowels.includes(char)) count++
    }

    return count;
}

console.log(countVowels("Hello world"))

function sortArray(arr){
    return arr.sort((a,b) => a - b)

}

console.log("Using Sort()", sortArray([10,2,4,3,6,11]))

function withoutSort(arr){
    const sortArr = [];

    for(let i=0; i<arr.length; i++){
        sortArr.push(arr[i])
    }

    return sortArr;
}
console.log("New Array:", withoutSort([10, 2, 4, 5, 7,9]))


let a=5, b=10;
[a,b] = [b,a]
console.log(a,b)

let x=15, y=20;
let temp = x;
x=y;
y=temp;
console.log(x,y)