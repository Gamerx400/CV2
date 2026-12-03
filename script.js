let btnPrint = document.getElementById("print");
let switchBtn = document.getElementById("switch")
if(btnPrint){
  btnPrint.onclick = function(){
    window.print();
  }
}
let h2 = document.querySelector("h2");
  
h2.textContent = window.location.pathname;
if(switchBtn){
  switchBtn.onclick = function(){
    if(window.location.pathname == "/index.html"){
      
    window.location.href ="english.html";
    }else{
    window.location.href ="index.html";
    
    }
  }
}