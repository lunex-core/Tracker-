const KEY="becomingHer_v1";
const defaultData={
 tasks:["Revise one BCA topic","Review class notes","Drink enough water","Take a proper meal break","Night revision"],
 studyTasks:["Choose today's study topic","Revise using active recall","Solve one past question"],
 careTasks:["Drink enough water","Eat proper meals","Morning / night skincare","Gentle movement or stretching","Get enough rest"],
 subjects:[{name:"DBMS",value:0},{name:"Software Engineering",value:0},{name:"Scripting Language",value:0},{name:"CACS155 · Microprocessor",value:0}],
 projectTasks:["Install and run XAMPP","Create project database in phpMyAdmin","Plan homepage layout","Build PHP connection file","Create futsal booking pages","Test booking workflow","Prepare project report and journal"],
 mood:"",careNote:"",projectNotes:"",ideas:[],journals:{},checks:{},studyChecks:{},careChecks:{},projectChecks:{}
};
let data=loadData();
function loadData(){try{return {...defaultData,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch(e){return structuredClone(defaultData)}}
function save(){localStorage.setItem(KEY,JSON.stringify(data));renderAll()}
function todayKey(){let d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`}
function dailyBucket(key){if(!data.checks[key])data.checks[key]={};return data.checks[key]}
function studyBucket(key){if(!data.studyChecks[key])data.studyChecks[key]={};return data.studyChecks[key]}
function careBucket(key){if(!data.careChecks[key])data.careChecks[key]={};return data.careChecks[key]}
function projectBucket(){if(!data.projectChecks) data.projectChecks={};return data.projectChecks}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function toast(msg){let t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2100)}
function setBar(id,p){let el=document.getElementById(id);if(el)el.style.width=Math.max(0,Math.min(100,p))+"%"}
function addTaskTo(listId,inputId,bucketName){let input=document.getElementById(inputId),v=input.value.trim();if(!v)return;data[bucketName].push(v);input.value="";save();toast("A little task has been planted ♡")}
function renderTasks(containerId,items,bucket,kind,allowDelete=false){
 const root=document.getElementById(containerId);if(!root)return;let checks=bucket();
 root.innerHTML=items.map((item,i)=>`<label class="task-row ${checks[i]?"done":""}"><input type="checkbox" data-kind="${kind}" data-index="${i}" ${checks[i]?"checked":""}><span class="task-text">${esc(item)}</span>${allowDelete?`<button class="task-delete" data-delete="${kind}" data-index="${i}" aria-label="Delete task">×</button>`:""}</label>`).join("")||'<p class="muted small">Nothing here yet. Add a little task above. ♡</p>';
}
function renderSubjects(){let root=document.getElementById("subjectGrid");root.innerHTML=data.subjects.map((s,i)=>`<div class="subject-card"><h3>${esc(s.name)}</h3><div class="subject-meta"><span>Revision coverage</span><strong>${s.value}%</strong></div><input type="range" min="0" max="100" step="5" value="${s.value}" data-subject="${i}" aria-label="${esc(s.name)} progress"></div>`).join("");let avg=Math.round(data.subjects.reduce((a,s)=>a+s.value,0)/Math.max(1,data.subjects.length));document.getElementById("studyPercent").textContent=avg+"%";document.getElementById("studyOverall").textContent=avg+"%";setBar("studyBar",avg);setBar("studyOverallBar",avg);setBar("progressStudyBar",avg);document.getElementById("progressStudy").textContent=avg+"%"}
function renderMood(){document.querySelectorAll("[data-mood]").forEach(b=>b.classList.toggle("selected",b.dataset.mood===data.mood));let messages={Happy:"Keep a little sunshine for yourself. ☀",Okay:"An ordinary day is still a day worth living. ♡",Tired:"Rest is allowed. You don't have to earn it. ☾",Overwhelmed:"One breath, one thing, one moment at a time. ♡"};document.getElementById("moodMessage").textContent=messages[data.mood]||"Your feelings are welcome here. ♡"}
function renderIdeas(){let root=document.getElementById("ideaList");root.innerHTML=data.ideas.map((x,i)=>`<div class="idea-item"><span>🦋</span><p><small>${esc(x.type)} · ${esc(x.date)}</small>${esc(x.text)}</p><button data-idea-delete="${i}" aria-label="Delete idea">×</button></div>`).join("")||'<p class="muted small">Your little ideas will appear here. Plant the first one. 🌷</p>'}
function renderJournals(){let root=document.getElementById("journalEntries"),entries=Object.entries(data.journals).sort((a,b)=>b[0].localeCompare(a[0]));root.innerHTML=entries.map(([date,x])=>`<div class="journal-entry"><small class="muted">${date}</small><br><strong>${esc(x.title||"A little page")}</strong><p>${esc(x.body)}</p><button class="text-button" data-open-journal="${date}">Open / edit this page →</button></div>`).join("")||'<p class="muted">Your saved pages will bloom here.</p>'}
function renderAll(){
 const key=todayKey();renderTasks("todayTasks",data.tasks,()=>dailyBucket(key),"daily",true);renderTasks("studyTasks",data.studyTasks,()=>studyBucket(key),"study",true);renderTasks("careTasks",data.careTasks,()=>careBucket(key),"care");
 renderTasks("projectTasks",data.projectTasks,()=>projectBucket(),"project");
 renderSubjects();renderMood();renderIdeas();renderJournals();
 let td=dailyBucket(key),sd=studyBucket(key),cd=careBucket(key);
 let dailyPct=Math.round(data.tasks.filter((_,i)=>td[i]).length/Math.max(1,data.tasks.length)*100),careN=data.careTasks.filter((_,i)=>cd[i]).length,carePct=Math.round(careN/Math.max(1,data.careTasks.length)*100);
 document.getElementById("todayPercent").textContent=dailyPct+"%";setBar("todayBar",dailyPct);document.getElementById("todayCount").textContent=`${data.tasks.filter((_,i)=>td[i]).length} of ${data.tasks.length} tasks completed`;
 document.getElementById("careCount").textContent=`${careN}/${data.careTasks.length}`;setBar("careBar",carePct);document.getElementById("careProgressTag").textContent=`${careN} of ${data.careTasks.length}`;document.getElementById("progressCare").textContent=carePct+"%";setBar("progressCareBar",carePct);
 document.getElementById("progressToday").textContent=dailyPct+"%";setBar("progressTodayBar",dailyPct);
 document.getElementById("winsText").textContent=dailyPct===100?"You completed today's list. Let yourself feel proud. ♡":`${data.tasks.filter((_,i)=>td[i]).length} little task(s) completed today. Every check is a small win.`;
 document.getElementById("careNote").value=data.careNote||"";document.getElementById("projectNotes").value=data.projectNotes||"";
 let j=data.journals[key]||{};document.getElementById("journalTitle").value=j.title||"";document.getElementById("journalBody").value=j.body||"";
}

const THEME_KEY="daylune_preferences_v1";
const themeNames=Object.fromEntries(["roselune","florielle","peachy","sakura","cottage","monet","sherwood","ocean","galaxy","starlight","academia","silvermoon","y2k","minimalmuse","neon","scrapbook"].map(x=>[x,true]));
const fontChoices=["Cormorant Garamond","Playfair Display","Lora","DM Sans","Lato","Nunito","Poppins","Inter","Quicksand","Comfortaa","Caveat","Patrick Hand","Kalam"];
const iconSets={
 botanical:["⌂","❀","♡","❧","🦋","▤","◷","✿"],
 celestial:["☾","✧","☼","☄","☽","✦","◷","⚙"],
 coquette:["୨୧","♡","ღ","♔","🦋","✉","♥","୨୧"],
 minimal:["⌂","✎","♡","⌘","◇","▤","◷","⚙"],
 pixel:["▣","▤","♥","▦","▧","▤","◴","⚙"]
};
function loadThemePreferences(){let p={theme:"roselune",mode:"light",headingFont:"Cormorant Garamond",bodyFont:"Lato",iconStyle:"botanical",background:"default",decoration:"petals",layout:"cozy",widgets:{stats:true,today:true,reminder:true,mood:true,quote:true}};try{p={...p,...JSON.parse(localStorage.getItem(THEME_KEY)||"{}")};p.widgets={stats:true,today:true,reminder:true,mood:true,quote:true,...(p.widgets||{})}}catch(e){}return p}
function applyIcons(style){const set=iconSets[style]||iconSets.botanical;document.querySelectorAll(".nav-link").forEach((b,i)=>{const icon=b.querySelector("span");if(icon)icon.textContent=set[i]||"✧"});document.querySelectorAll(".section-flower,.mini-flower").forEach((el,i)=>el.textContent=set[(i+1)%set.length]);document.querySelectorAll(".mood-options button b").forEach((el,i)=>el.textContent=set[(i+2)%set.length]);document.querySelectorAll(".exam-flower,.big-heart").forEach((el,i)=>el.textContent=set[(i+3)%set.length]);const preview=document.getElementById("iconPreview");if(preview)preview.innerHTML=set.slice(0,5).map(x=>`<span>${x}</span>`).join("")}
function applyThemePreferences(){
 const p=loadThemePreferences(),legacy={auralune:"starlight",everbloom:"monet",rosemoire:"galaxy"},candidate=legacy[p.theme]||p.theme,t=themeNames[candidate]?candidate:"roselune";
 document.body.dataset.theme=t;document.querySelectorAll(".theme-card").forEach(c=>c.classList.toggle("is-active",c.dataset.themeCard===t));document.body.dataset.mode=p.mode==="dark"?"dark":"light";
 document.body.dataset.background=p.background||"default";document.body.dataset.decoration=p.decoration||"petals";document.body.dataset.icons=p.iconStyle||"botanical";document.body.dataset.layout=p.layout||"cozy";
 const heading=fontChoices.includes(p.headingFont)?p.headingFont:"Cormorant Garamond",body=fontChoices.includes(p.bodyFont)?p.bodyFont:"Lato";
 document.body.style.setProperty("--font-heading",`'${heading}', serif`);document.body.style.setProperty("--font-body",`'${body}', sans-serif`);
 const s=document.getElementById("themeSelect");if(s)s.value=t;
 const fields={settingsTheme:t,settingsMode:p.mode,headingFont:heading,bodyFont:body,iconStyle:p.iconStyle,backgroundStyle:p.background,decorationStyle:p.decoration,dashboardLayout:p.layout};
 Object.entries(fields).forEach(([id,value])=>{const el=document.getElementById(id);if(el)el.value=value});
 document.querySelectorAll("[data-widget]").forEach(el=>{el.hidden=p.widgets[el.dataset.widget]===false});
 document.querySelectorAll("[data-widget-toggle]").forEach(el=>{el.checked=p.widgets[el.dataset.widgetToggle]!==false});
 applyIcons(p.iconStyle);
 const b=document.getElementById("modeToggle");if(b){b.innerHTML=p.mode==="dark"?'☀ <span>Light</span>':'☾ <span>Dark</span>';b.setAttribute("aria-label",p.mode==="dark"?"Switch to light mode":"Switch to dark mode")}
 const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=p.mode==="dark"?"#202231":"#f8e7e8";
 const preview=document.getElementById("fontPreview");if(preview){preview.style.fontFamily=`'${heading}',serif`;preview.querySelector("span").style.fontFamily=`'${body}',sans-serif`}
}
function saveThemePreferences(p){localStorage.setItem(THEME_KEY,JSON.stringify(p));applyThemePreferences()}
function updateAppearance(field,value){const p=loadThemePreferences();p[field]=value;saveThemePreferences(p);const status=document.getElementById("appearanceStatus");if(status)status.textContent="Saved automatically ♡"}
function updateWidget(key,value){const p=loadThemePreferences();p.widgets[key]=value;saveThemePreferences(p)}

function renderHeader(){let d=new Date(),h=d.getHours(),g=h<12?"Good morning":h<18?"Good afternoon":"Good evening";document.getElementById("greeting").textContent=g+", beautiful ♡";document.getElementById("dateText").textContent=d.toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric",year:"numeric"});document.getElementById("journalDate").textContent=d.toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric",year:"numeric"})}
function showPage(name){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active-page",p.id==="page-"+name));document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===name));document.getElementById("sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"})}
document.addEventListener("click",e=>{
 let nav=e.target.closest("[data-page]");if(nav){showPage(nav.dataset.page);return}
 let check=e.target.closest('input[type="checkbox"][data-kind]');if(check){let kind=check.dataset.kind,i=+check.dataset.index,key=todayKey();let b=kind==="daily"?dailyBucket(key):kind==="study"?studyBucket(key):kind==="care"?careBucket(key):kind==="project"?projectBucket():null;if(b){b[i]=check.checked;save()}return}
 
 let mood=e.target.closest("[data-mood]");if(mood){data.mood=mood.dataset.mood;save();return}
 let ideaDel=e.target.closest("[data-idea-delete]");if(ideaDel){data.ideas.splice(+ideaDel.dataset.ideaDelete,1);save()}
});
document.getElementById("addTask").onclick=()=>addTaskTo("todayTasks","newTask","tasks");
document.getElementById("newTask").addEventListener("keydown",e=>{if(e.key==="Enter")addTaskTo("todayTasks","newTask","tasks")});
document.getElementById("addStudyTask").onclick=()=>addTaskTo("studyTasks","studyTaskInput","studyTasks");
document.getElementById("studyTaskInput").addEventListener("keydown",e=>{if(e.key==="Enter")addTaskTo("studyTasks","studyTaskInput","studyTasks")});
document.addEventListener("input",e=>{if(e.target.matches("[data-subject]")){data.subjects[+e.target.dataset.subject].value=+e.target.value;localStorage.setItem(KEY,JSON.stringify(data));renderSubjects()}});
document.getElementById("saveCareNote").onclick=()=>{data.careNote=document.getElementById("careNote").value;save();document.getElementById("careSaveStatus").textContent="Saved ♡";toast("Your note is saved")};
document.getElementById("saveProjectNotes").onclick=()=>{data.projectNotes=document.getElementById("projectNotes").value;save();document.getElementById("projectSaveStatus").textContent="Saved ♡";toast("Project notes saved")};
document.getElementById("addIdea").onclick=()=>{let input=document.getElementById("ideaInput"),v=input.value.trim();if(!v)return;data.ideas.unshift({text:v,type:document.getElementById("ideaType").value,date:new Date().toLocaleDateString()});input.value="";save();toast("Idea planted in your garden 🦋")};
document.getElementById("saveJournal").onclick=()=>{data.journals[todayKey()]={title:document.getElementById("journalTitle").value.trim(),body:document.getElementById("journalBody").value.trim()};save();document.getElementById("journalStatus").textContent="Page saved ♡";toast("Your diary page is safe here")};
document.getElementById("menuBtn").onclick=()=>document.getElementById("sidebar").classList.toggle("open");
document.getElementById("exportData").onclick=()=>{let blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="daylune-backup.json";a.click();URL.revokeObjectURL(a.href);toast("Backup downloaded ♡")};
document.getElementById("importData").onchange=async e=>{let f=e.target.files[0];if(!f)return;try{let imported=JSON.parse(await f.text());data={...defaultData,...imported};save();toast("Your garden has been restored ♡")}catch(err){toast("That backup file could not be read")}};
document.getElementById("resetData").onclick=()=>{if(confirm("This will erase your saved Daylune data in this browser. Download a backup first if you want to keep it. Continue?")){data=structuredClone(defaultData);localStorage.removeItem(KEY);save();toast("A fresh little beginning ♡")}};
document.getElementById("themeSelect").addEventListener("change",e=>updateAppearance("theme",e.target.value));
document.getElementById("modeToggle").addEventListener("click",()=>{const p=loadThemePreferences();p.mode=p.mode==="dark"?"light":"dark";saveThemePreferences(p)});
const appearanceFields={settingsTheme:"theme",settingsMode:"mode",headingFont:"headingFont",bodyFont:"bodyFont",iconStyle:"iconStyle",backgroundStyle:"background",decorationStyle:"decoration",dashboardLayout:"layout"};
Object.entries(appearanceFields).forEach(([id,key])=>{const el=document.getElementById(id);if(el)el.addEventListener("change",e=>updateAppearance(key,e.target.value))});
document.querySelectorAll("[data-widget-toggle]").forEach(el=>el.addEventListener("change",e=>updateWidget(e.target.dataset.widgetToggle,e.target.checked)));
document.getElementById("resetAppearance").addEventListener("click",()=>{localStorage.removeItem(THEME_KEY);applyThemePreferences();toast("Your Daylune appearance is refreshed ♡")});
applyThemePreferences();renderHeader();renderAll();

/* Extended Daylune controls: editable lists, personal navigation icons and dated history. */
const NAV_ICON_KEY='daylune_nav_icons_v1';
const NAV_DEFAULTS={home:'⌂',study:'✎',selfcare:'♡',projects:'⌘',creative:'🦋',journal:'▤',progress:'◷',themes:'✧',settings:'⚙'};
function getNavIcons(){try{return {...NAV_DEFAULTS,...JSON.parse(localStorage.getItem(NAV_ICON_KEY)||'{}')}}catch(e){return {...NAV_DEFAULTS}}}
function applyNavIcons(){const icons=getNavIcons();document.querySelectorAll('.nav-link[data-page]').forEach(b=>{const span=b.querySelector('span');if(span)span.textContent=icons[b.dataset.page]||NAV_DEFAULTS[b.dataset.page]||'✧'});document.querySelectorAll('[data-nav-icon]').forEach(el=>{el.value=icons[el.dataset.navIcon]||NAV_DEFAULTS[el.dataset.navIcon]})}
function addListItem(bucket,inputId,label){const input=document.getElementById(inputId),value=input?.value.trim();if(!value)return;data[bucket].push(value);input.value='';save();toast(label+' added ♡')}
function editListItem(kind,index){const map={daily:'tasks',study:'studyTasks',care:'careTasks',project:'projectTasks'},bucket=map[kind];if(!bucket)return;const current=data[bucket][index];const next=prompt('Edit this item:',current);if(next===null)return;if(!next.trim()){toast('An item needs a name ♡');return}data[bucket][index]=next.trim();save();toast('Updated ♡')}
function renderHistory(){const root=document.getElementById('historyEntries');if(!root)return;const dateInput=document.getElementById('historyDate');const chosen=dateInput?.value||todayKey();const daily=data.checks?.[chosen]||{},study=data.studyChecks?.[chosen]||{},care=data.careChecks?.[chosen]||{};const projectDone=data.projectTasks.filter((_,i)=>data.projectChecks?.[i]);const sections=[['Daily tasks',data.tasks,daily],['Study tasks',data.studyTasks,study],['Self-care',data.careTasks,care],['Project milestones',data.projectTasks,Object.fromEntries(projectDone.map(x=>[data.projectTasks.indexOf(x),true]))]];const rows=sections.map(([name,items,checks])=>{const done=items.filter((_,i)=>checks[i]);return done.length?`<div class="history-day"><strong>${name}</strong><p>${done.map(esc).join(' · ')}</p></div>`:''}).join('');root.innerHTML=rows||'<p class="muted small">No completed tasks saved for this date yet. Choose another date to revisit older activity.</p>'}
// Replace the simple list renderer with edit controls while keeping the original task data format.
const originalRenderTasks=renderTasks;
renderTasks=function(containerId,items,bucket,kind,allowDelete=false){
 const root=document.getElementById(containerId);if(!root)return;let checks=bucket();
 root.innerHTML=items.map((item,i)=>`<div class="task-row ${checks[i]?'done':''}"><input type="checkbox" data-kind="${kind}" data-index="${i}" ${checks[i]?'checked':''} aria-label="Mark ${esc(item)} complete"><span class="task-text">${esc(item)}</span><span class="task-actions"><button class="task-edit" data-edit="${kind}" data-index="${i}" aria-label="Edit task">✎</button>${allowDelete||kind==='care'||kind==='project'?`<button class="task-delete" data-delete="${kind}" data-index="${i}" aria-label="Delete task">×</button>`:''}</span></div>`).join('')||'<p class="muted small">Nothing here yet. Add a little task above. ♡</p>';
};
// Ensure the complete history remains available when opening Progress.
const previousShowPage=showPage;
showPage=function(name){previousShowPage(name);if(name==='progress')renderHistory()};
document.addEventListener('click',e=>{
 const edit=e.target.closest('[data-edit]');if(edit){editListItem(edit.dataset.edit,+edit.dataset.index);return}
 const del=e.target.closest('[data-delete]');if(del){const kind=del.dataset.delete,map={daily:'tasks',study:'studyTasks',care:'careTasks',project:'projectTasks'},bucket=map[kind];if(!bucket)return;if(!confirm('Delete this item? Your other saved entries will stay.'))return;const index=+del.dataset.index;data[bucket].splice(index,1);save();toast('Item removed');return}
});
document.getElementById('addCareTask')?.addEventListener('click',()=>addListItem('careTasks','careTaskInput','Self-care ritual'));
document.getElementById('careTaskInput')?.addEventListener('keydown',e=>{if(e.key==='Enter')addListItem('careTasks','careTaskInput','Self-care ritual')});
document.getElementById('addProjectTask')?.addEventListener('click',()=>addListItem('projectTasks','projectTaskInput','Project milestone'));
document.getElementById('projectTaskInput')?.addEventListener('keydown',e=>{if(e.key==='Enter')addListItem('projectTasks','projectTaskInput','Project milestone')});
document.querySelectorAll('[data-nav-icon]').forEach(el=>el.addEventListener('change',e=>{const icons=getNavIcons();icons[e.target.dataset.navIcon]=e.target.value;localStorage.setItem(NAV_ICON_KEY,JSON.stringify(icons));applyNavIcons();toast('Sidebar icon updated ♡')}));
document.getElementById('historyDate')?.addEventListener('change',renderHistory);
// More readable default typography; theme palette presets remain user-overridable.
const previousLoadThemePreferences=loadThemePreferences;
loadThemePreferences=function(){const p=previousLoadThemePreferences();if(!localStorage.getItem(THEME_KEY)){p.headingFont='Playfair Display';p.bodyFont='Nunito'}return p};
applyNavIcons();
const historyDateEl=document.getElementById('historyDate');if(historyDateEl){historyDateEl.value=todayKey();renderHistory()}

renderAll();applyNavIcons();if(document.getElementById("historyDate")){document.getElementById("historyDate").value=todayKey();renderHistory()}

document.addEventListener('click',e=>{const open=e.target.closest('[data-open-journal]');if(open){const entry=data.journals[open.dataset.openJournal]||{};document.getElementById('journalTitle').value=entry.title||'';document.getElementById('journalBody').value=entry.body||'';document.getElementById('journalDate').textContent='Editing page · '+open.dataset.openJournal;showPage('journal');toast('Past page opened for editing ♡')}});
// Keep personal icon choices intact when any appearance selector changes.
['themeSelect','settingsTheme','settingsMode','headingFont','bodyFont','iconStyle','backgroundStyle','decorationStyle','dashboardLayout'].forEach(id=>document.getElementById(id)?.addEventListener('change',()=>applyNavIcons()));
applyThemePreferences();applyNavIcons();renderAll();

// Theme Library: apply complete palettes without touching productivity data.
const themeGallery=document.querySelector('.theme-gallery');
if(themeGallery){themeGallery.addEventListener('click',e=>{const b=e.target.closest('[data-apply-theme]');if(!b)return;updateAppearance('theme',b.dataset.applyTheme);document.querySelectorAll('.theme-card').forEach(c=>c.classList.toggle('is-active',c.dataset.themeCard===b.dataset.applyTheme));toast('Your new Daylune look is blooming ♡')});}
const themeSearch=document.getElementById('themeSearch');if(themeSearch)themeSearch.addEventListener('input',()=>{const q=themeSearch.value.toLowerCase();document.querySelectorAll('.theme-card').forEach(c=>c.hidden=!c.innerText.toLowerCase().includes(q))});
