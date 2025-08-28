// const readline = require('node:readline').createInterface({
//     input: process.stdin,
//     output: process.stdout,
//   });
//   readline.question(`What's your signal?\n`, signal => {
//     switch (signal) {
//         case "y":
//         case "Y":
//           console.log("wait");
//           break;
      
//         case "g":
//         case "G":
//           console.log("go");
//           break;
      
//         case "r":
//         case "R":
//           console.log("wait");
//           break;
//         default:
      
//       }
//       readline.close();
//   });

const readline = require('node:readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question(`Enter a number\n`, number =>{
    if(number >= 0)
    {
        if(number % 2 == 0)
        {console.log("Even");}
        else
        {
            console.log("Odd");
        }
    }
    readline.close();
});