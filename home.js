const container= document.querySelector('.container');
const btns=document.querySelectorAll('.btn')
const imagelist =["home1","home2","home3"]
let index=0
btns.forEach((button)=>{
button.addEventListener('click',()=>{
    if(button.classList.contains('btn-left')){
       index--;
       if(index<0){
        index=imagelist.length-1;
       }
       console.log(imagelist[index])
       //container.style.background ='url("images/${imagelist[index]}.jpg") center/cover fixed no-repeat'

       //container.style.background ='url("${imagelist[index]}.jpg") center/cover fixed no-repeat'
 }else{
       index++;
       if(index===imagelist.length){
        index=0;
       }
    //    container.style.background='url("images/${imagelist[index]}.jpg") center/cover fixed no-repeat'
    }
})
})
