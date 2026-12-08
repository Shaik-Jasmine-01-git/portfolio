console.log("internal script running");

let count=0;
const siteName="My portfolio"

//-----greeting 
const hour=new Date().getHours();

let message;
if(hour < 12){
    message="Good Morning";
}
else if(hour < 17){
    message="Good Afternoon";
}
else{
    message="Good Evening";
}


document.getElementById("greeting").innerText=message + ", I am Jasmine ";
console.log(message);


//---toggle mode of theme
const btn=document.getElementById("themeBtn");
btn.addEventListener("click",() =>{
    document.body.classList.toggle("dark");
    btn.textContent=document.body.classList.contains("dark") ? "Light Mode" : "Dark Mode";
})


