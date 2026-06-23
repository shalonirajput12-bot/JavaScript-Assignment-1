
console.log("Question 1 :-");
let a =3;
let b = 4;
 
console.log("Sum of a and b is :- ", a+b);

console.log("Question 2 :-");

console.log(a<10 && a>b ? "Both Condition Satisfied " : "Both condition are not satisified " );

console.log("Question 3:- ");
if (a % 10 === 0 && b % 10 === 0) {
    console.log("True");
} else if ((a % 10 === 0 && b % 10 !== 0) || (a % 10 !== 0 && b % 10 === 0)) {
    console.log("True");
} else {
    console.log("False");
}

console.log("Question 4:- ");
let N= 4567;
console.log("Number is :- ", N);

while (N>=10){
    N=Math.floor(N/10);

}
console.log("First digit :- " ,N);

console.log("Question 5 :-");
num= 4567;
console.log("Number is :- ",num);

let last_digit= num % 10;


console.log("last_digit :- ", last_digit);

console.log("Question 6 :- ");
let A= 3;
let B= 79;
console.log ("A is :- ", A , " and B is :- ",B);

let remainder = B%A;
console.log("Remainder is :- ",remainder);

console.log("Question 7 :- ");
console.log ("A is :- ", A , " and B is :- ",B);
let mul= A * B;
console.log ("Multiplication is :- ", mul);

console.log("Question 8 ");
let marks1 = 45;
let marks2 = 56;
let marks3 = 89;
console.log ("Marks 1 :- ",marks1 , " , Marks 2:- ", marks2," , Marks 3 :- ",marks3);

let total_marks = (marks1 + marks2 + marks3);
console.log("Total Marks gained are :- ", total_marks);
let avg = (total_marks)/3;
console.log("Average marks :- ", avg);











