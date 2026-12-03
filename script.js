let btnPrint = document.getElementById("print");
let switchBtn = document.getElementById("switch")
if(btnPrint){
  btnPrint.onclick = function(){
    window.print();
  }
}
if(switchBtn){
  switchBtn.onclick = function(){
    if(window.location.pathname == "/index.html"){
      
    window.location.href ="english.html";
    }else{
    window.location.href ="index.html";
    
    }
  }
}