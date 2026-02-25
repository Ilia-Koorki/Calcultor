let disply=document.getElementById("text-input");
let btn=document.querySelectorAll(".btn button");

btn.forEach((item)=>{
    item.addEventListener("click",()=>{
         let value=item.textContent;
         if(value==="="){
            disply.value=eval(disply.value)
         }else if(value==="c"){
            disply.value=" "
         }else{
            let lastchar=disply.value.slice(-1);
            if(["*","/","-","+"].includes(value)){
                if(disply.value===" "||["*","/","-","+"].includes(lastchar)) return;
            }
            disply.value+=value
         }
         
    })
})
