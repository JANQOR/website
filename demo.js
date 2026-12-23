"use strict";
const $=id=>document.getElementById(id);
let started=false, elapsed=0, confirmed=false, breached=false;
function log(message){const li=document.createElement("li");li.textContent=elapsed+" сек. — "+message;$("log").append(li);}
function render(){
 $("order").textContent=started?"DEMO-001 создан":"Не создан";
 $("crm").textContent=confirmed?"Подтвержден":"Ожидание";
 $("state").textContent=!started?"Ожидание":confirmed?(breached?"Восстановлен":"Выполнен"):breached?"Нарушение SLA":"В процессе";
 $("clock").textContent=elapsed+" сек.";
 $("start").disabled=started;$("confirm").disabled=!started||confirmed;$("advance").disabled=!started||confirmed||elapsed>=3600;
}
$("start").onclick=()=>{started=true;log("shop.order.created");render();};
$("advance").onclick=()=>{elapsed+=10;if(elapsed>=30&&!breached){breached=true;log("Sentinel: срок подтверждения истек");}render();};
$("confirm").onclick=()=>{confirmed=true;log("crm.order.received");log(breached?"Sentinel: восстановление":"Sentinel: контракт выполнен");render();};
$("reset").onclick=()=>{started=confirmed=breached=false;elapsed=0;$("log").replaceChildren();render();};render();
