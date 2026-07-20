let p = 10000;
let r = 0.09;
let n = 1;
let t = 12;

const a = p*(1 + (r/n))**(n*t);

console.log("Principle amount is:",p)
console.log("Rate of Interest is:",r)
console.log("Number of time interest is calculated per year is:",n)
console.log("Number of years:",t)
console.log("The copound interest after",t,"years is",a);

