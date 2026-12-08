//1) Create an array that can hold a list of your friends.
//2) use a JS functuon to add a new friend as an object including their first name and  last name to the friends array .
//3) Add more firends to your array so that you have several friends in the array.
//4) create a loop to output all friends into the console listing their first and last name.

const friends = [];
const person1 = { first: "Arda", last:"Guler"};
friends.push(person1);
const person2 = {first: "Ousmane", last:"Dembele"};
const person3 = {first:"Kvicha", last:"Kvaratskhelia"};
friends.push(person2);
friends.push(person3);

friends.forEach((person,index)=>{
    console.log(index+ "." + person.first + " " + person.last);
});