(function(){
  var root=document.documentElement,btn=document.querySelector(".theme");
  if(!btn)return;
  btn.addEventListener("click",function(){
    var next=root.getAttribute("data-theme")==="dark"?"light":"dark";
    root.setAttribute("data-theme",next);
    try{localStorage.setItem("theme",next)}catch(e){}
  });
})();
