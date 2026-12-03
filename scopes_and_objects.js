// TODO: Create a global variable called globalCount 
let globalCount = 0;



// TODO: Create a function that demonstrates local scope 
let firstName = function() {
  console.log("Wandy");
 }
firstName();


// TODO: Create a function that tries to modify both variables
let modifyVariables = function(){
 globalCount =5;
 firstName();
}

// TODO: Create a Student constructor function
let Student = function(name, surname, age) {
    this.name = name;
    this.surname = surname;
    this.age = age;}


// TODO: Create several student instances 
let student1 = new Student("wandy", "madhlala", 20);
let student2 = new Student("ignatia", "mkhize", 22);
let student3 = new Student("nondu", "mkhize", 21);


// TODO: Create an object literal with nested properties/
 let school = {
    name: "Glenwood High",
    location: "Durban",
    students: [student1, student2, student3]
}