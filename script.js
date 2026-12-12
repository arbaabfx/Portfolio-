(function(){"use strict";
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var RM=matchMedia("(prefers-reduced-motion:reduce)").matches,FP=matchMedia("(hover:hover) and (pointer:fine)").matches;
var EMAIL="sheikharbaab419@gmail.com"; /* change here if needed */
/* ---------- project data (edit: name, type, use-case line, url, screenshot) ---------- */
var MAIN=[
{n:"Rafat Dental Clinic",k:"Healthcare",o:"Services, doctor info, timings and an appointment enquiry flow.",t:"Live",u:"https://arbaab1.github.io/Rafat-Dental-clinic-/",img:"proj-rafat.webp"},
{n:"Hotel Website",k:"Hospitality",o:"Rooms, gallery and a clear booking enquiry for guests on mobile.",t:"Demo",u:"https://arbaab1.github.io/Hotel-deml-/",img:"proj-hotel.webp"},
{n:"ABC Interior",k:"Interior Design",o:"Portfolio-style showcase with project photos and a contact path.",t:"Concept",u:"https://arbaab1.github.io/Abcinterior-/",img:"proj-abc.webp"},
{n:"Sunrises Public School",k:"Education",o:"Facilities, notices and an admission enquiry parents can use on a phone.",t:"Demo",u:"https://arbaab1.github.io/School-/",img:"proj-school.webp"},
{n:"Restaurant Website",k:"Food & Dining",o:"Menu, photos and a direct enquiry button for diners.",t:"Demo",u:"https://arbaabfx.github.io/-Demo-website-4/",img:"proj-rest.webp"}];
var CATS={
"Restaurant":[{n:"Sona’s Restaurant",k:"Food & Dining",o:"Menu and gallery for a local restaurant.",t:"Demo",u:"https://arbaab1.github.io/Demo-Sona-s-website-/",img:"proj-sona.webp"}],
"Spa":[{n:"APC Spa & Salon",k:"Wellness",o:"Services and booking enquiry for a spa & salon.",t:"Concept",u:"https://arbaab1.github.io/Spa-Upadated-/",img:"proj-spa.webp"}],
"Chocolate Brand":[{n:"Fresh Chocolate",k:"Food Brand",o:"Product-focused brand page.",t:"Concept",u:"https://arbaab1.github.io/Chocolate-/",img:"proj-choc.webp"}],
"Fashion Website":[{n:"Abrais",k:"Fashion",o:"Collection showcase for a fashion label.",t:"Concept",u:"https://arbaabfx.github.io/ARBAIS-FASHION-/",img:"proj-fash.webp"}]};
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")}
function card(p,i){return '<div class="pc2 hi" style="--i:'+i+'"><a href="'+esc(p.u)+'" target="_blank" rel="noopener" aria-label="'+esc(p.n)+' (opens in new tab)"><img class="shot" src="'+p.img+'" alt="'+esc(p.n)+' website preview" loading="lazy" decoding="async"><span class="tg2">'+p.t+'</span><span class="cp"><b>'+esc(p.n)+'</b><em>'+esc(p.k)+'</em><small>'+esc(p.o)+'</small></span><i class="ar" aria-hidden="true">↗</i></a><button class="lp" type="button" data-u="'+esc(p.u)+'" data-nm="'+esc(p.n)+'" data-img="'+p.img+'">Live preview</button></div>'}
$("#stack").innerHTML=MAIN.map(card).join("");
/* ---------- text splitting ---------- */
$$(".w").forEach(function(w){var k=0;w.innerHTML=w.textContent.split("").map(function(c){return '<span class="m"><i style="--k:'+(k++)+'">'+c+'</i></span>'}).join("")});
$$(".hd").forEach(function(h){var g=h.getAttribute("data-g"),k=0;h.innerHTML=h.textContent.split(" ").map(function(w){return '<span class="m2'+(w===g?" g":"")+'"><i style="--k:'+(k++)+'">'+w+"</i></span>"}).join(" ")});
var bg=$("#bgw"),wds=[];if(bg){bg.innerHTML=bg.textContent.split(" ").map(function(w){return '<span class="wd'+(/fast|clear|professional/.test(w)?" gd":"")+'">'+w+"</span>"}).join(" ");wds=$$(".wd")}
$$(".lb").forEach(function(l){if(l.closest(".ct")||l.closest(".ov"))return;var x=document.createElement("i");x.className="ln";l.parentNode.insertBefore(x,l.nextSibling)});
/* ---------- reveal + counters (one observer) ---------- */
function count(e){var n=+e.getAttribute("data-n"),s=e.getAttribute("data-s")||"";if(RM){e.textContent=n+s;return}var t0=performance.now();(function f(t){var p=Math.min(1,(t-t0)/1400);e.textContent=Math.round(n*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(f)})(t0)}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add("in");io.unobserve(e.target);if(e.target.hasAttribute("data-n"))count(e.target)})},{threshold:.12,rootMargin:"0px 0px -5% 0px"});
$$(".rv,.hd,.ln,#stack .pc2,[data-n]").forEach(function(e){io.observe(e)});
/* ---------- scroll: single rAF, only while needed ---------- */
var pg=$("#pg"),h1=$("h1"),pw=$("#pw"),bt2=$("#bt2"),wa=$("#wa"),ticking=false,bgVis=false;
if(bg)new IntersectionObserver(function(e){bgVis=e[0].isIntersecting;req()}).observe(bg);
function words(){var r=bg.getBoundingClientRect(),vh=innerHeight,p=(vh*.85-r.top)/(r.height+vh*.3);p=p<0?0:p>1?1:p;var n=wds.length;for(var i=0;i<n;i++){var v=p*(n+3)-i;v=v<0?0:v>1?1:v;wds[i].style.opacity=(.18+.82*v).toFixed(2)}}
function update(){ticking=false;var y=scrollY,max=document.documentElement.scrollHeight-innerHeight;if(pg)pg.style.transform="scaleX("+(max>0?y/max:0)+")";
if(!RM&&y<innerHeight*1.1){if(h1)h1.style.transform="translate3d(0,"+(-y*.08).toFixed(1)+"px,0)";if(pw)pw.style.transform="translate3d(0,"+(y*.1).toFixed(1)+"px,0)"}
var on=y>innerHeight;if(bt2)bt2.classList.toggle("on",on);if(wa)wa.classList.toggle("on",on);if(bgVis&&wds.length)words()}
function req(){if(!ticking){ticking=true;requestAnimationFrame(update)}}
addEventListener("scroll",req,{passive:true});addEventListener("resize",req);update();
if(bt2)bt2.onclick=function(){scrollTo({top:0,behavior:RM?"auto":"smooth"})};
/* ---------- modal helper: focus trap + Escape + restore ---------- */
var stackM=[];
function focusables(m){return $$('a[href],button:not([disabled]),select,input,[tabindex]:not([tabindex="-1"])',m).filter(function(e){return e.offsetParent!==null||e===document.activeElement})}
function openM(m,from,first){m.classList.add("open");m.setAttribute("aria-hidden","false");document.documentElement.classList.add("lock");stackM.push({m:m,from:from||document.activeElement});setTimeout(function(){var f=first||focusables(m)[0];if(f)f.focus()},30)}
function closeM(m){var i=-1;stackM.forEach(function(s,k){if(s.m===m)i=k});if(i<0)return;var s=stackM.splice(i,1)[0];m.classList.remove("open");m.setAttribute("aria-hidden","true");if(!stackM.length)document.documentElement.classList.remove("lock");if(s.from&&s.from.focus)try{s.from.focus()}catch(_){}}
addEventListener("keydown",function(e){var top=stackM[stackM.length-1];
if(e.key==="Escape"){if(top){e.preventDefault();top.m===lv?closeLv():closeM(top.m)}else menu(false);return}
if(e.key==="Tab"&&top){var f=focusables(top.m);if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}else if(!top.m.contains(document.activeElement)){e.preventDefault();a.focus()}}});
/* ---------- menu ---------- */
var mn=$("#mn"),b2=$("#bg2");if(mn)mn.setAttribute("inert","");function menu(o){if(!mn)return;var was=mn.classList.contains("open");mn.classList.toggle("open",o);b2.classList.toggle("on",o);b2.setAttribute("aria-expanded",o);mn.setAttribute("aria-hidden",o?"false":"true");if(o)mn.removeAttribute("inert");else mn.setAttribute("inert","");if(!stackM.length)document.documentElement.classList.toggle("lock",o);if(o&&!was){var f=$("a",mn);if(f)setTimeout(function(){f.focus()},60)}else if(!o&&was)b2.focus()}
if(b2){b2.setAttribute("aria-expanded","false");b2.onclick=function(){menu(!mn.classList.contains("open"))}}$$("#mn a").forEach(function(a){a.addEventListener("click",function(){menu(false)})});
/* ---------- other projects overlay ---------- */
var ov=$("#ov"),cats=$("#cats"),lst=$("#lst");
Object.keys(CATS).forEach(function(k){var b=document.createElement("button");b.type="button";b.innerHTML=k+"<small>"+CATS[k].length+(CATS[k].length>1?" projects":" project")+"</small>";b.onclick=function(){$$("button",cats).forEach(function(x){x.classList.remove("on")});b.classList.add("on");lst.innerHTML=CATS[k].map(card).join("");$$(".pc2",lst).forEach(function(c){c.classList.add("in")})};cats.appendChild(b)});
if($("#ob"))$("#ob").onclick=function(){if(!$(".on",cats))cats.firstChild.click();openM(ov,this)};
if($("#x"))$("#x").onclick=function(){closeM(ov)};
/* ---------- typing line ---------- */
var ty=$("#ty"),W=["clinics","hotels","schools","interiors","restaurants","local shops"];
if(ty){if(RM)ty.textContent=W[0];else{var wi=0,ci=0,del=false;(function tick(){var w=W[wi];ci+=del?-1:1;ty.textContent=w.slice(0,ci);var d=del?35:75;if(!del&&ci===w.length){del=true;d=1400}else if(del&&ci===0){del=false;wi=(wi+1)%W.length;d=350}setTimeout(tick,d)})()}}
/* ---------- hero particles (visible only) ---------- */
var hc=$("#hc"),hero=$(".hero");
if(hc&&!RM){var x=hc.getContext("2d"),cw,ch,P=[],dpr=Math.min(devicePixelRatio||1,1.5),run=false,N=innerWidth<700?22:44,i;
function rs(){var r=hc.getBoundingClientRect();cw=hc.width=Math.max(1,r.width*dpr);ch=hc.height=Math.max(1,r.height*dpr)}rs();addEventListener("resize",rs);
for(i=0;i<N;i++)P.push({x:Math.random(),y:Math.random(),r:Math.random()*1.6+.4,s:Math.random()*.00035+.00012,a:Math.random()*.5+.2,p:Math.random()*6});
var gc=getComputedStyle(document.documentElement).getPropertyValue("--gold").trim()||"#E1D8BC";
function fr(t){if(!run)return;x.clearRect(0,0,cw,ch);x.fillStyle=gc;for(var k=0;k<P.length;k++){var q=P[k];q.y-=q.s*16;if(q.y<-.02){q.y=1.02;q.x=Math.random()}x.globalAlpha=q.a*(.45+.55*Math.sin(t/700+q.p));x.beginPath();x.arc((q.x+Math.sin(t/2200+q.p)*.012)*cw,q.y*ch,q.r*dpr,0,6.3);x.fill()}requestAnimationFrame(fr)}
new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!run){run=true;requestAnimationFrame(fr)}run=v}).observe(hc)}
/* ---------- story screens ---------- */
$$(".stp .scr").forEach(function(sc){var vis=false,tm;function play(){sc.classList.remove("on");void sc.offsetWidth;sc.classList.add("on");tm=setTimeout(function(){if(vis)play()},7500)}new IntersectionObserver(function(e){vis=e[0].isIntersecting;clearTimeout(tm);if(vis)play();else sc.classList.remove("on")},{threshold:.45}).observe(sc)});
/* ---------- cursor dot + magnetic buttons (desktop only) ---------- */
if(FP&&!RM){var cur=$("#cur");if(cur){var cx=0,cy=0,pend=false;addEventListener("mousemove",function(e){cx=e.clientX;cy=e.clientY;if(!pend){pend=true;requestAnimationFrame(function(){pend=false;cur.style.transform="translate3d("+cx+"px,"+cy+"px,0)"})}},{passive:true});
document.addEventListener("mouseover",function(e){cur.classList.toggle("big",!!(e.target.closest&&e.target.closest(".pc2 a,.more")))})}
$$(".bt").forEach(function(b){b.addEventListener("mousemove",function(e){var r=b.getBoundingClientRect();b.style.transform="translate("+((e.clientX-r.left-r.width/2)*.2)+"px,"+((e.clientY-r.top-r.height/2)*.3)+"px)"});b.addEventListener("mouseleave",function(){b.style.transform=""})})}
/* ---------- hero: soft spotlight + subtle photo parallax (desktop only) ---------- */
if(FP&&!RM&&hero){var hp=false,hx=0,hy=0;hero.addEventListener("mousemove",function(e){var r=hero.getBoundingClientRect();hx=(e.clientX-r.left)/r.width;hy=(e.clientY-r.top)/r.height;if(!hp){hp=true;requestAnimationFrame(function(){hp=false;hero.style.setProperty("--sx",(hx*100).toFixed(1)+"%");hero.style.setProperty("--sy",(hy*100).toFixed(1)+"%");hero.style.setProperty("--tx",((hx-.5)*18).toFixed(1));hero.style.setProperty("--ty",((hy-.5)*10).toFixed(1))})}},{passive:true})}
/* ---------- side dot nav ---------- */
var secs=[["top","Home"],["about","About"],["story","Shift"],["cmp","Compare"],["svc","Services"],["work","Work"],["plan","Plan"],["faq","FAQ"],["contact","Contact"]],dn=document.createElement("nav");dn.className="dn";dn.setAttribute("aria-label","Sections");
secs.forEach(function(s){if(!document.getElementById(s[0]))return;var a=document.createElement("a");a.href="#"+s[0];a.setAttribute("data-s",s[0]);a.innerHTML="<span>"+s[1]+"</span><i></i>";dn.appendChild(a)});document.body.appendChild(dn);
var dio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)$$("a",dn).forEach(function(a){a.classList.toggle("on",a.getAttribute("data-s")===e.target.id)})})},{rootMargin:"-45% 0px -50% 0px"});secs.forEach(function(s){var el=document.getElementById(s[0]);if(el)dio.observe(el)});
/* ---------- compare slider: two clipped layers, rAF-smoothed ---------- */
(function(){var w=$("#cmpw"),A=$("#cla"),B=$("#clb"),H=$("#cmph"),TL=$("#tgl"),TR=$("#tgr");if(!w)return;
var cur=50,tgt=50,drag=false,raf=0,touched=false;
function paint(){var a="inset(0 0 0 "+cur.toFixed(2)+"%)",b="inset(0 "+(100-cur).toFixed(2)+"% 0 0)";A.style.clipPath=A.style.webkitClipPath=a;B.style.clipPath=B.style.webkitClipPath=b;H.style.left=cur.toFixed(2)+"%";var r=Math.round(cur);H.setAttribute("aria-valuenow",r);H.setAttribute("aria-valuetext",r<=3?"Before only":r>=97?"After only":r+" percent After");if(TL)TL.style.opacity=cur<16?0:1;if(TR)TR.style.opacity=cur>84?0:1}
function loop(){var d=tgt-cur;if(Math.abs(d)<.05||RM){cur=tgt;raf=0;paint();return}cur+=d*(drag?.5:.2);paint();raf=requestAnimationFrame(loop)}
function go(v){tgt=Math.max(3,Math.min(97,v));if(!raf)raf=requestAnimationFrame(loop)}
function fromE(e){var r=w.getBoundingClientRect();go((e.clientX-r.left)/r.width*100)}
w.addEventListener("pointerdown",function(e){drag=true;touched=true;try{w.setPointerCapture(e.pointerId)}catch(_){}fromE(e)});
w.addEventListener("pointermove",function(e){if(drag)fromE(e)});
["pointerup","pointercancel","lostpointercapture"].forEach(function(n){w.addEventListener(n,function(){drag=false})});
H.addEventListener("keydown",function(e){var k=e.key,s=e.shiftKey?15:5;if(k==="ArrowLeft"||k==="ArrowDown"){go(tgt-s)}else if(k==="ArrowRight"||k==="ArrowUp"){go(tgt+s)}else if(k==="Home"){go(3)}else if(k==="End"){go(97)}else return;touched=true;e.preventDefault()});
paint();
if(!RM)new IntersectionObserver(function(es,o){if(!es[0].isIntersecting)return;o.disconnect();setTimeout(function(){if(touched)return;go(30);setTimeout(function(){if(!touched)go(70);setTimeout(function(){if(!touched)go(50)},700)},700)},400)},{threshold:.6}).observe(w)})();
/* ---------- planner ---------- */
function sel(g){return $("button.on",g)}
function plan(){var pg=sel($("#opg")),lo=+pg.dataset.lo,hi=+pg.dataset.hi,fe=[];
$$("#oft button.on").forEach(function(b){lo+=+b.dataset.lo;hi+=+b.dataset.hi;fe.push(b.dataset.t)});
var tl=$("#stl").value,bd=$("#sbd").value,bz=sel($("#obz")).dataset.t,gl=sel($("#ogl")).dataset.t,rng=lo+"–"+hi+" working days";
$("#pd").textContent=lo+"–"+hi+" days";
var m="Hi Arbaab,\n\nI'd like a website. Quick summary:\n• Business type: "+bz+"\n• Main goal: "+gl+"\n• Size: "+pg.dataset.t+"\n• Features: "+(fe.length?fe.join(", "):"None yet")+"\n• Timeline: "+tl+"\n• Budget: "+bd+"\n• Rough estimate: "+rng+"\n\nMy name:\nMy business:\n\nThanks!";
$("#ps").textContent=m;$("#pa").href="mailto:"+EMAIL+"?subject="+encodeURIComponent("Website enquiry – "+bz)+"&body="+encodeURIComponent(m)}
["#obz","#ogl","#opg"].forEach(function(id){$$(id+" button").forEach(function(b){b.onclick=function(){$$(id+" button").forEach(function(x){x.classList.remove("on");x.setAttribute("aria-pressed","false")});b.classList.add("on");b.setAttribute("aria-pressed","true");plan()}})});
$$("#oft button").forEach(function(b){b.onclick=function(){b.classList.toggle("on");b.setAttribute("aria-pressed",b.classList.contains("on"));plan()}});
$("#stl").onchange=plan;$("#sbd").onchange=plan;plan();
/* ---------- live preview with screenshot fallback ---------- */
var lv=$("#lv"),fr2=$("#fr"),ifr=$("#ifr"),fb=$("#fb"),fbt=$("#fbt"),fbo=$("#fbo"),tmo=0;
function setM(m){fr2.classList.toggle("d",m==="d");fr2.classList.toggle("shot",m==="s");$$(".ld button").forEach(function(b){var on=b.getAttribute("data-m")===m;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});if(m==="s")fbt.textContent="Screenshot preview. Open the live site for the full experience."}
function openLv(u,n,img,from){clearTimeout(tmo);fr2.className="fr";$("#lnm").textContent=n;$("#lo").href=u;fbo.href=u;fb.src=img;fb.alt=n+" website screenshot";fbt.textContent="Loading live preview…";
ifr.onload=function(){clearTimeout(tmo);fr2.classList.add("ok");fbt.textContent="If this looks blank, the site blocks embedded previews. Use Screenshot or open the live site."};
ifr.src=u;setM("m");openM(lv,from,$("#lx"));
tmo=setTimeout(function(){if(!fr2.classList.contains("ok")){fr2.classList.add("fail");fbt.textContent="This site could not be shown here (some sites block embedded previews). Here is a screenshot instead."}},6500)}
function closeLv(){clearTimeout(tmo);ifr.onload=null;ifr.removeAttribute("src");closeM(lv)}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".lp");if(b){e.preventDefault();openLv(b.getAttribute("data-u"),b.getAttribute("data-nm"),b.getAttribute("data-img"),b)}});
$$(".ld button").forEach(function(b){b.type="button";b.onclick=function(){setM(b.getAttribute("data-m"))}});$("#lx").onclick=closeLv;
})();
