//  console.log("Apna college");
//  console.log("first program");
//  let fullname = "tony stark";
//  const pie=3.14; 
//  console.log(fullname);

// const product = {
//     title:"Ball pen",
//     rating:4,
//     offer:5,
//     price:270,
// };
// console.log(product);


// let input=prompt("Enter a number:");
// console.log(input);

// if((input%10)===5||(input%10)===0){
//     console.log("divisible by 5");
// }else{
//     console.log("nope");
// }

// let marks=prompt("Enter marks:");
// console.log(marks);

// if(90<=marks && marks<=100){
//     console.log("Grade is A at",marks);
// }
// else if(70<marks && marks<89){
//     console.log("Grade is B at",marks);   
// }
// else if(60<marks && marks<69){
//     console.log("Grade is C at",marks);   
// }

// let input=prompt("Enter a number:");
// let sum=0;
// for(let i=1;i<=input;i++){
//     sum = sum+i;
// }
// console.log(sum);


// let string="Aditya";
// for( let i of string){
//     console.log("i",i);
// }

// let student={
//     Name:"Addy",
//     age:18,
//     cgpa:8.0,
//     isPass:true,

// };

// for(let key in student){
//     console.log("key=",key,"value=",student[key]);
// }

// practiceQ1
// for(let i=1;i<=100;i++){
//    if(i%2===0) console.log("i=",i);
// }

// practiceQ2
// let num=prompt("Enter a number:");
// let gamenum=25;
// while(num!=gamenum){
//  num= prompt("You Enter wrong number huess again: ");
 
// }
// console.log("YOu guessed correct");


// strings
// let s1="ADITYA";
// console.log(s1[0]);


// template literal
// let specialString=`Ehis is a template literal`;
// console.log(specialString);

// let obj={
//     item:"pen",
//     price:10,
// };
// let output=`The cost of ${obj.item} is ${obj.price}`;
// console.log(output);


// practiceQ1
// let input=prompt("Enter your full name:");
// console.log(input);
// let username=`@${input}${input.length}`;
// console.log(username);

// practice Q(Arrays)
// let marks=[85,97,44,37,76,60];
// let sum=0;
// for(let i=0;i<marks.length;i++){
//     sum+=marks[i];
// }
// let average=sum/marks.length;
// console.log(average);

// arraysQ2
// let items=[250,645,300,900,50];

// for(let price of items){
//     let price = (10/100)*price;
    
//     console.replace
// }

// arrow functions
// let mul=(a,b)=>{
//     console.log(a*b);
// }

// let newBut=document.createElement("button");
// newBut.innerText="clickme!";
// newBut.style.color="white";
// newBut.style.backgroundColor="red";
// document.querySelector("body").prepend(newBut);

// let modeBtn=document.querySelector("#btn1");
// let currMode="light";
// let body=document.querySelector("Body");
// modeBtn.addEventListener("click",()=>{
//     if(currMode==="light"){
//         currMode="dark";
//         // body.style.backgroundColor="black";
//          body.classList.add("dark");
//          body.classList.remove("light");
         

//     }
//     else{
//         currMode="light";
//         // body.style.backgroundColor="white";
//          body.classList.add("light");
//          body.classList.remove("dark");
//     }

// })

// tic tac toe game
// let boxes=document.querySelectorAll(".box");
// let resetBtn=document.querySelector("#reset-btn");

// let turnO=true;
// const winPat=[
//     [0,1,2],
//     [0,3,6],
//     [0,4,8],
//     [1,4,7],
//     [2,5,8],
//     [2,4,6],
//     [3,4,5],
//     [6,7,8],
// ]
// boxes.forEach((box)=>{
//     box.addEventListener("click",()=>{
//         console.log("Box is clicked");
//         if(turnO===true){
//             box.innerText="O";
//             turnO = "False";
//         }
//         else{
//             box.innerText="X";
//             turnO=true;

//         }
//         box.disabled = true;
//         CheckWinner();
//     });
// });

// const CheckWinner = ()=>{
//     for(let patterns of winPat){
        // console.log(patterns[0],patterns[1],patterns[2]);
        // console.log(boxes[patterns[0]],boxes[patterns[1]],boxes[patterns[2]]);
//         let pos1=boxes[patterns[0]].innerText;
//         let pos2=boxes[patterns[1]].innerText;
//         let pos3=boxes[patterns[2]].innerText;
//         if(pos1!="" && pos2!="" && pos3!=""){
//             if(pos1===pos2 && pos2===pos3){
//                 console.log("winner",pos1);
//             }
//         }
//     }

// }

function asynfunction(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("some detail");
            resolve("Success");
        },4000);
    });
};
console.log("fetching detail");

let p1=asynfunction();
p1.then((rsl)=>{
    console.log(rsl);
})
