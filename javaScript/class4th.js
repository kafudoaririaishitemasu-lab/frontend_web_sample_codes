// let new1 = document.createElement("p");
// new1.innerHTML = "Cagers";
// console.log(new1);

// let div = document.querySelector("div");
// div.after(new1);
// console.log(div);

// new1.remove();


// EventListner
// let n = document.querySelector("body");
// let h = document.querySelector("h1");
// h.addEventListener("mouseenter",function(){
//     h.style.color="red";
    
// });
// n.addEventListener("click",function(){
//     n.style.backgroundColor="red";
// });
// function fun(){
//     h.style.color="orange";
// }
// h.addEventListener("dblclick",function(){
//     fun();
// });

//de structure

// const student ={
//     name:"Ayush",
//     id:"ak12",
//     batch:"A4",
// }
// //console.log(student.name);
// const {name} = student;
// const {batch} = student;
// console.log(name);
// console.log(batch);


//class

// class Student {
//     constructor(name , id , batch){
//         this.name = name;
//         this.id = id;
//         this.batch = batch;
//     }
//     printDetails = function(){
//         console.log(`name = ${this.name} id = ${this.id} batch = ${this.batch}`);
//     }
// }
// const s1 = new Student("Ayush","ak12","A4");
// s1.printDetails();


//constructor function

// function student(name , id , batch){
//     this.name = name;
//     this.id = id;
//     this.batch = batch;
//     this.printDetails = function(){
//         console.log(`name = ${name} id = ${id} batch = ${batch}`);
//     }

//     return this;
// }

// const s1 = new student("Ayush" , "ak12" , "A4");
// const s2 = new student("kawaki" , "kawa01" , "team7");
// s1.printDetails();


//Abstraction 
//Encapsulation
//Polymorphism


// class Animal{
//     constructor(name){
//         this.name = name
//     }
//     eat(){
//         console.log(this.name+' eats food');
//     }
// }
// class Cat extends Animal{
//     // eat(){
//     //     console.log(this.name+' eats fishes');
//     // }
// }
// let puff = new Cat ('puff');
// puff.eat();