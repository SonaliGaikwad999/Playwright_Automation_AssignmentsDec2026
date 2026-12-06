//To find whether a number is palindrome or not(Taking a number which is a palindrom)
let num = 1221;
let originalNum = num;
let reverse = 0;

while(num>0){
    let digit = num%10;
    reverse = reverse*10+digit;
    num = Math.floor(num/10);
}

if(originalNum===reverse){
    console.log("The number is palindrome")
}
else{
    console.log("The number is not a palindrome")
}

//To find whether a number is palindrome or not(Taking a number which is not a palindrom)

let num1 = 1228;
let originalNum1 = num1;
let reverse1 = 0;

while(num1>0){
    let newDigit = num1%10;
    reverse1 = reverse1*10+newDigit;
    num1 = Math.floor(num1/10);
}

if(originalNum1===reverse1){
    console.log("The number is palindrome")
}
else{
    console.log("The number is not a palindrome")
}

