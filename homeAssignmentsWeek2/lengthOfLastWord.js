//Example 1: s="Hello World"

console.log("Example 1 Output:");
let s="Hello World";
let arr=s.split(" ");//converted string into array of words
lastWord = arr[arr.length-1];///Identified the last word
console.log(lastWord.length);//length of the word-- 5

//Example 2: str=" fly me to the moon "
console.log("Example 2 Output:");
let str= " fly me to the moon ";
let trimmedStr=str.trim();//Removed before and after spaces
let strArray=trimmedStr.split(" ");//Converted string into array of words
last_Word = strArray[strArray.length-1];//Identified the last word
console.log(last_Word.length);//length of the last word--4