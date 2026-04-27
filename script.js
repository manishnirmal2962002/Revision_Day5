  console.log(this)               //this keyword window object ko refer karta hai(global object)return karta hai
//---------------------------------------------------------------------------------------------
let obj={
    firstName:"Manish",
    lastName :"Nirmal",
    fullName :function(){
console.log(this);
console.log(`${this.firstName} - ${this.lastName}`)
    }
}
obj. fullName()

let fullNameData = obj.fullName
fullNameData()

//-----------------------------------------------------------------------------
 
let student={                  
    firstName:"Rahul",
    lastName :"Rajak",
    // fullName :function()
    fullName :function(city,age){
console.log(this);
console.log(`${this.firstName} - ${this.lastName} - city is ${city} and age is ${age}`);
    }
}
// student.fullName()

let teacher = {                                                   //Function call bind karke use kar sakte hai
    firstName:"Shiv",
    lastName :"Yadav"
}
// student.fullName.call(teacher)   
student.fullName.call(teacher,"Delhi",21)
//// student.fullName.apply(teacher)
student.fullName.apply(teacher,["Madhya Pradesh",22])


//-----------------------Start Object (Bind)-------------------------------------------------------------------------------------------
//  let fullName()  {
// console.log(this);
// console.log(`${this.firstName} - ${this.lastName} - city is ${city} and age is ${age}`);
//     }
// let teacherData = fullname.bind(teacher)
// teacherData("Noida",23)

//---------------------------Option Chaining--------------------------------------------------------

let students = {
    name:"Manish",
    address:{
        city:"delhi"
    }
}
console.log(students.address.city);
console.log(students.address ? students.address.city:undefined);
console.log(students.address && students.address.city);

//-----------------------------------------------------------------------------------------------------

let customerDetails = {
    userId:1,
    account:{
        name:"private",
        holder:{
        //  profile:{
        //     firstName:"Manish",
        //     lastName:"nirmal"
        //  }
        }
    }
}
// console.log(customerDetails.account.holder.profile.firstName)
console.log(customerDetails?.account?.holder?.profile?.firstName)
