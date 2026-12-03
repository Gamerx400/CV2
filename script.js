let btnPrint = document.getElementById("print");
let switchBtn = document.getElementById("switch")
if(btnPrint){
  btnPrint.onclick = function(){
    window.print();
  }
}

if(switchBtn){
  switchBtn.onclick = function(){
    if (location.pathname.includes("english.html")){
      
    window.location.href ="index.html";
    }else{
    window.location.href ="english.html";
    
    }
  }
}