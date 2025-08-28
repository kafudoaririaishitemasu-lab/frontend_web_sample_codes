// var imput = prompt("Enter size of pattern");
// for(var i = 0; i < imput; i++){
//     for(var j = 0; j < imput; j++){
//         document.write("*");
//     }
//     document.write("\n");
// }
// const data = "Ayush";
// const roll = 10;
// var studentData = {
//     myname : data,
//     const : roll
// }


// for(for let i in){
//     console.log(studentData.myname[i]);
//     console.log(studentData.rollNo[i]);
// }

// function function1(a){
//     for(let i = 0; i < a; i++){
//         console.log(i);
//     }
// }

// function1(4);
// let a = function(){
//     console.log(5);
// }

// a();

// let f = ()=> 9*9

// f();

// var arr =[];
// var obj = {
//     name : "",
//     phoneNumb : "",

// }
// for(let i in obj){
//     obj.name = input("")
// }

function call(){
    console.log("callBackFunction");

}
function main(call){
    console.log("main");
    setTimeout(function() {
        call("opreation complete");

    }, 1000);
}
main(call);