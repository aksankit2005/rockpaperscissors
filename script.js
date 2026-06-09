let user =0;
let com=0;
let  c=document.querySelectorAll(".o");
let msg=document.querySelector(".msg");
let s=document.querySelector("#user");
let s2=document.querySelector("#com");
const draw=() =>{

    msg.innerText=" Draw ! "
     msg.style.backgroundColor="yellow";
     msg.style.color="black"
}
const showwinner=(userwin) =>{
    if(userwin){
        user++;
        s.innerText=user;
        msg.innerText="You win ! "
        msg.style.backgroundColor="green";
        msg.style.color="white"

        
    }else{
        com++;
        s2.innerText=com;
        msg.innerText="You loss ! "
         msg.style.backgroundColor="red";
         msg.style.color="white"
    }
}
const  complay=()=>{
    const op=["rock","paper","scissors"];
    const ran=Math.floor(Math.random()*3);
    return op[ran];

    
}

const play=((id)=>{
    console.log("user",id);
    const compc=complay();
    console.log("com",compc);

    if(id==compc){
        draw();

    }else{
        let userwin=true;
        if(id=="rock"){
            userwin=compc=="paper" ? false : true;
        }else if(id=="paper"){
            userwin=compc=="scissors" ? false : true;
        }else{
            userwin =compc=="rock"? false :true;
        }
        showwinner(userwin);

    }
    
    
});

c.forEach((o)=>{
o.addEventListener("click", ()=>{
    const id=o.getAttribute("id");
    play(id);
  
    
});
});

