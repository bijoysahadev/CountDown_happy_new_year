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
function countdown() {
    let date = new Date();

    // 1. Handle Hours (24h to 12h conversion)
    let h = date.getHours();
    h = h % 12;
    h = h ? h : 12;
    // Add "0" padding for hours
    let displayH = h < 10 ? "0" + h : h;

    // 2. Handle Minutes (Padding)
    let m = date.getMinutes();
    let displayM = m < 10 ? "0" + m : m;

    // 3. Handle Seconds (Padding)
    let s = date.getSeconds();
    let displayS = s < 10 ? "0" + s : s;

    // 4. Update the HTML
    days.innerHTML = dayName[date.getDay()];
    Hours.innerHTML = displayH;    // Use the padded version
    Minutes.innerHTML = displayM;  // Use the padded version
    Seconds.innerHTML = displayS;  // Use the padded version
    Months.innerHTML = monthNames[date.getMonth()];
    year.innerHTML = date.getFullYear();
}
countdown()
setInterval(()=>{
   countdown()
    
},1000)