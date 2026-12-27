const fmt=n=>Number(n||0).toLocaleString("en-US");
let DATA=null,HISTORY=[];
const $=id=>document.getElementById(id);
function renderList(d){
  $("range").textContent=d.range||"";$("stat-date").textContent=d.updated||"—";
  const ps=d.projects||[];
  $("stat-total").textContent="+"+fmt(ps.reduce((s,p)=>s+(p.gain||0),0));
  $("stat-top").textContent="+"+fmt(Math.max(...ps.map(p=>p.gain||0)));
  $("list").innerHTML=ps.map((p,i)=>`
   <button class="card" onclick="showDetail(${i})">
     <img src="https://github.com/${p.repo.split("/")[0]}.png?size=128" alt="" loading="lazy">
     <div style="flex:1;min-width:0;text-align:left">
       <span class="rank">#${p.rank}</span><h2>${p.name}</h2>
       <div class="repo">github.com/${p.repo}</div><p>${p.desc||""}</p>
       <div class="meta"><span>${p.lang||""}</span><span>★ ${fmt(p.total)}</span><span class="gain">+${fmt(p.gain)}</span></div>
     </div></button>`).join("");
}
function showDetail(i){
  const p=DATA.projects[i],max=Math.max(...DATA.projects.map(x=>x.gain||0));
  const pct=p.total?Math.round(p.gain/p.total*1000)/10:0;
  $("list").hidden=true;$("archive").hidden=true;$("detail").hidden=false;
  $("detail").innerHTML=`<div class="detail">
    <button class="back" onclick="backToList()">← 返回榜单</button>
    <h2>#${p.rank} ${p.name}</h2><div class="repo">github.com/${p.repo}</div>
    <img class="shot" src="https://opengraph.githubassets.com/1/${p.repo}" alt="${p.name} 项目截图">
    <p style="font-size:18px;line-height:1.8">${p.desc||""}</p>
    <div class="grid">
      <div class="box"><b>★ ${fmt(p.total)}</b><span>总 Star 数</span></div>
      <div class="box"><b>+${fmt(p.gain)}</b><span>近 7 天净增</span></div>
      <div class="box"><b>${pct}%</b><span>周增占总星比例</span></div>
      <div class="box"><b>${p.lang||"—"}</b><span>主要语言</span></div>
    </div>
    <p style="color:#6b6f66">增长趋势（与本期最高涨星对比）</p>
    <div class="bar"><i style="width:${Math.round(p.gain/max*100)}%"></i></div>
    <p><a class="jump" href="https://github.com/${p.repo}" target="_blank" rel="noopener">在 GitHub 打开 ${p.repo} ↗</a></p>
  </div>`;window.scrollTo({top:0,behavior:"smooth"});
}
function backToList(){$("detail").hidden=true;$("list").hidden=false}
function showArchive(){
  $("tab-current").classList.remove("on");$("tab-archive").classList.add("on");
  $("list").hidden=true;$("detail").hidden=true;$("archive").hidden=false;
  $("archive").innerHTML='<div class="arch">'+HISTORY.map((h,i)=>
    `<button onclick="openIssue(${i})"><span>${h.range} · 涨星榜</span><span style="color:#8a8f84">${h.updated} 更新 →</span></button>`).join("")+'</div>';
}
function openIssue(i){DATA=HISTORY[i];$("tab-archive").classList.remove("on");$("tab-current").classList.add("on");$("archive").hidden=true;$("list").hidden=false;renderList(DATA)}
$("tab-archive").onclick=showArchive;
$("tab-current").onclick=()=>openIssue(0);
Promise.all([fetch("data.json?"+Date.now()).then(r=>r.json()),
             fetch("history.json?"+Date.now()).then(r=>r.json()).catch(()=>[])])
 .then(([d,h])=>{DATA=d;HISTORY=h.length?h:[d];renderList(d)})
 .catch(()=>{$("list").innerHTML="<p>数据加载失败，请稍后刷新。</p>"});
$("year").textContent=new Date().getFullYear();