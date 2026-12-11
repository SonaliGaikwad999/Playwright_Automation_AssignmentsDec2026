//To check a string isAnagram() 

function isAnagram(s1,s2){
s1=s1.replace(/\s/g,"").toLowerCase();//Removed spaces & converted all letters to lower case
s2=s2.replace(/\s/g,"").toLowerCase();

let str1=s1.split("").sort().join("");//Sorted the Characters
let str2=s2.split("").sort().join("");
//Compared Sorted Strings
return str1===str2;
}
//Direct passing strings as parameters and returning boolean output
console.log(isAnagram("listen","silent"));
console.log(isAnagram("Hello","World")); 
