
//----------------------------------------------------------
// document.querySelectorAll(".drum")[i].addEventListener("click", function(){  //annonamus function 
    // alert("I got clicked!");
// });


// document.querySelectorAll(".drum").addEventListener("click", handleCick)
// function handleCick(){  //name function 
//     alert("I got clicked!");
// }


//------------------------Calculator----------------------------------------
// function add(num1 ,num2){
//     return num1 + num2;
// }
// function multiply(num1 ,num2){
//     return num1 * num2;
// }
// function subtract(num1 ,num2){
//     return num1 - num2;
// }
// function divide(num1 ,num2){
//     if(num2 == 0 && num1 == 0){
//         console.log("No divide");
//     }
//     else{    
//         return num1 / num2;
//     }

// }
// function modulus(num1 ,num2){
//     return num1 % num2;
// }

// function calculator(num1 ,num2 ,operator){
//     return operator(num1, num2);
// }
//calculator(4,5,add);  //add wala function chalega




//--------------------------------(Object)for a single person use this function------------
// var houseKeeper1 =  {
//  yearsOfExp: 12,
//  name: "Jame",
//  CleaningRepetorie: ["bathroom","lobby","bedroom"]
// }
// console.log(houseKeeper1.name);

// //But More than 1 person data use constructor 
// //constructor---------
// function BellBoy (name, age, hasWorkPermit, languages){
//     this.name = name;
//     this.age = age;
//     this.hasWorkPermit = hasWorkPermit;
//     this.languages = languages;
// }
// var bellBoy1 = new BellBoy( "Jimmy",19,true,["Hindi","English"]);
// var bellBoy2 = new BellBoy( "Timmy",29,true,["Hindi","English"]);

// // constructor example2-----------
// function HouseKeeper( yearsOfExp , name ,CleaningRepetorie){
//     this.yearsOfExp = yearsOfExp;
//     this.name = name;
//     this.CleaningRepetorie = CleaningRepetorie;
// }
// var houseKeeper1 = new HouseKeeper( 12, "Tinna",["Bathroom", "Lobby", "Bedroom"]);
// var houseKeeper2 = new HouseKeeper( 18, "Janet",["Lobby", "Bedroom"]);

// //Method--------------------------------------------------------------------------------
// function HouseKeeper( yearsOfExp , name ,CleaningRepetorie){
//     this.yearsOfExp = yearsOfExp;
//     this.name = name;
//     this.CleaningRepetorie = CleaningRepetorie;
//     this.clean = function(){                 //Methods
//         alert("Cleaning in progress..");
//     }
// }
// var houseKeeper1 = new HouseKeeper( 12, "Tinna",["Bathroom", "Lobby", "Bedroom"]);
// var houseKeeper2 = new HouseKeeper( 18, "Janet",["Lobby", "Bedroom"]);
// houseKeeper1.clean(); //answer "Cleaning in progress.."



//Higher Order Function------------
// document.addEventListener("keypress",responToKey(event));  //callback function
// function responToKey(event){
//     console.log("Key Pressed.");
// }


// //Callback Function-----------
// function anotherAddEventListener(typeOfEvent,callback){  //this part we can not see
//     //detect Event Code..
//     var eventThatHappened = {
//         eventType: "keypress",
//         key:"p",
//         durations: 2
//     }
//     if(eventThatHappened.eventType === typeOfEvent){
//     callback(eventThatHappened);
//     }
// }

// anotherAddEventListener("keypress",function(event){
//     console.log(event);
// })


