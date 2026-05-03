let days=document.querySelector(".days")
let Hours=document.querySelector(".hours")
let Minutes=document.querySelector(".Minutes")
let Seconds=document.querySelector(".Seconds")
let year=document.querySelector(".year")
let Months=document.querySelector(".Months")
const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];
const dayName=[
   "Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"
]
function countdown (){
     let date=new Date();
   //   
     let h=date.getHours();
     h=h%12
     h = h ? h : 12;
   //   
    days.innerHTML=dayName[date.getDay()];
    Hours.innerHTML=h;
    Minutes.innerHTML=(date.getMinutes());
    Seconds.innerHTML=(date.getSeconds());
    Months.innerHTML = monthNames[date.getMonth()];

    
   
    year.innerHTML=(date.getFullYear())
}
countdown()
setInterval(()=>{
   countdown()
    
},1000)