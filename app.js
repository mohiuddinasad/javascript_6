let imgWraper= Array.from(document.querySelectorAll(".image_wraper img"));
let preview= document.querySelector(".preview");
let previewImg= document.querySelector(".preview_img img");
let cross= document.querySelector(".cross");
let right= document.querySelector(".right");
let left= document.querySelector(".left");

imgWraper.map((item,index)=>{
    item.addEventListener("click",()=>{
        preview.classList.add("active");
        previewImg.src= imgWraper[index].src;
        right.addEventListener("click", function(){
            index++;
            if(imgWraper.length == index){
                index = 0;
            }
            previewImg.src= imgWraper[index].src;
        })
        left.addEventListener("click", function(){
            index--;
            if(index < 0){
                index = imgWraper.length - 1;
            }
            previewImg.src= imgWraper[index].src;
        })
    })
})

cross.addEventListener("click", function(){
    preview.classList.remove("active");
});