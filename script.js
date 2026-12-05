(function(){
var PH="+610410998932",mn=document.getElementById("menu"),mb=document.getElementById("mb"),mi=document.getElementById("mi");
function tm(o){mn.classList.toggle("open",o);mb.setAttribute("aria-expanded",o);mi.setAttribute("d",o?"M6 6l12 12M18 6L6 18":"M4 7h16M4 12h16M4 17h16");document.body.style.overflow=o?"hidden":""}
mb.onclick=function(){tm(!mn.classList.contains("open"))};
mn.onclick=function(e){if(e.target.closest("a"))tm(false)};
document.addEventListener("submit",function(e){if(!e.target.classList.contains("qf"))return;e.preventDefault();var f=e.target.elements,v=function(k){return f[k].value.trim()};
var b="Quote request. Name: "+v("n")+". Phone: "+v("p")+". Suburb: "+v("s")+". Service: "+v("t")+"."+(v("d")?" Details: "+v("d"):"");
window.location.href="sms:"+PH+"?&body="+encodeURIComponent(b)});
})();
