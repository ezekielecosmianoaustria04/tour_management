var ICON='<svg viewBox="0 0 24 24"><path d="M3 18V6M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="10" r="2"/></svg>';
var COS=["Palawan Seaside Hotel","Puerto Bay Resort","Wonder Garden Inn"];
var COLORS=["#cfe3df","#e6e1cb","#dfd3e3","#e3d4d0"];
var ROOMS=[
 {id:"standard",n:"Standard Room",c:[0,1,2],d:"Cozy room for 1–2 guests"},
 {id:"valued",n:"Valued Room",c:[0,1],d:"Better value, extra space"},
 {id:"deluxe",n:"Deluxe Room",c:[1,2],d:"Spacious with a view"},
 {id:"family",n:"Family Room",c:[0,2],d:"Good for 4–6 guests"},
 {id:"twin",n:"Twin Room",c:[1],d:"Two single beds"},
 {id:"suite",n:"Suite",c:[0],d:"Living area and bedroom"},
 {id:"garden",n:"Garden Room",c:[2],d:"Opens to the garden"},
 {id:"premier",n:"Premier Room",c:[0,1],d:"Top floor, premium comfort"}
];
var app=document.getElementById("app"),filter="all";
function page1(){
 var list=ROOMS.filter(function(r){return filter==="all"||r.c.indexOf(+filter)>-1});
 var opts='<option value="all">All hotel companies</option>'+COS.map(function(c,i){return '<option value="'+i+'"'+(filter==String(i)?' selected':'')+'>'+c+'</option>'}).join("");
 app.innerHTML='<div class="top"><div><h1>Hotel Accommodation</h1><p class="sub">'+list.length+' room types available</p></div><div><label for="f">Hotel company</label><select id="f">'+opts+'</select></div></div><div class="grid">'+
 list.map(function(r,i){return '<div class="card" onclick="goPage2(\''+r.id+'\')"><div class="pic" style="background:'+COLORS[i%4]+'">'+ICON+'<span class="tag">'+r.n+'</span></div></div>'}).join("")+'</div>';
 document.getElementById("f").onchange=function(e){filter=e.target.value;page1()};
}
var sel="standard";
function toggleSearch(){var b=document.getElementById("sbar");b.hidden=!b.hidden;if(!b.hidden)document.getElementById("q").focus()}
function goPage1(){location.hash="page-1";route()}
function goPage2(id){sel=id;location.hash="page-2";route()}
function page2(){
 var r=ROOMS.filter(function(x){return x.id===sel})[0]||ROOMS[0];
 app.innerHTML='<button class="back" onclick="goPage1()">← Back to Hotel Accommodation</button><div class="top"><div><h1>Hotel Accommodation</h1></div></div><h2>'+r.n.replace(" Room","")+'</h2><div class="grid">'+
 r.c.map(function(i){return '<div class="card"><div class="pic" style="background:'+COLORS[i]+'">'+ICON+'</div><div class="info" style="color:var(--ink);font-weight:700;font-size:16px">'+COS[i]+'</div></div>'}).join("")+'</div>';
}
function route(){location.hash==="#page-2"?page2():page1();window.scrollTo(0,0)}
window.addEventListener("hashchange",route);route();