// Добавляйте новые независимые приложения в массив MODULES ниже.
const MODULES=[
{id:"schedule",title:"График работ",description:"Месячное планирование, сроки и загрузка работ.",icon:"▦",category:"Планирование",src:"./modules/schedule/index.html",featured:true},
{id:"GeoLispCAD_Studio",title:"GeoLispCAD_Studio",description:"Это инженерный прототип, не сертифицированный геодезический продукт.",icon:"⌖",category:"Геодезия",src:"./modules/GeoLispCAD_Studio/index.html",featured:true},
{id:"stena",title:"Инженерно-графический редактор",description:"инструменты и полевые измерения.",icon:"∑",category:"Расчёты",src:"./modules/stena/index.html",featured:true},
{id:"readiness",title:"Отчёт готовности",description:"Учёт готовности, расчёты и отчётность.",icon:"✓",category:"Контроль",src:"./modules/readiness/index.html",featured:true},
{id:"geodesy",title:"Геодезия и нивелирование",description:"Геодезические инструменты и полевые измерения.",icon:"⌖",category:"Геодезия",src:"./modules/geodesy/index.html",featured:true},

{id:"calculations",title:"Строительные расчёты",description:"Объёмы, материалы и расчёты конструкций.",icon:"∑",category:"Расчёты",src:"./modules/calculations/index.html",planned:true},
{id:"documents",title:"Документы проекта",description:"Документы проекта.",icon:"⊟",category:"Документы",src:"./modules/documents/index.html",planned:true},

{id:"armatura",title:"Калькулятор арматуры",description:"Калькулятор арматуры фундаментной плиты.",icon:"⍈",category:"Калькулятор",src:"./modules/armatura/index.html",featured:true},
{id:"vkzurnal",title:"Журнал входного контроля",description:"Журнал входного контроля.",icon:"⍈",category:"Журналы",src:"./modules/vkzurnal/index.html",featured:true},
{id:"progrev",title:"Калькулятор Прогрева",description:"Калькулятор прогрева фундаментной плиты.",icon:"⍈",category:"Калькулятор",src:"./modules/progrev/index.html",featured:true},
{id:"teplyak",title:"Калькулятор Тепляка",description:"Калькулятор тепляка под прогрев фундаментной плиты.",icon:"⍈",category:"Калькулятор",src:"./modules/teplyak/index.html",featured:true},
{id:"raznoe",title:"ProgrammYankov — дополнительные ресурсы",description:"ProgrammYankov — дополнительные ресурсы.",icon:"📢",category:"Ресурсы",src:"./modules/raznoe/index.html",featured:true}
];
const $=s=>document.querySelector(s), featured=$("#featured"), all=$("#allModules"), frame=$("#frame");
function card(m){return `<article class="card"><div><span class="tag">${m.category}</span><div class="card-icon">${m.icon}</div></div><h3>${m.title}</h3><p>${m.description}</p><button data-open="${m.id}" ${m.planned?"disabled":""}>${m.planned?"В разработке":"Открыть →"}</button></article>`}
function render(q=""){const found=MODULES.filter(m=>(m.title+" "+m.description+" "+m.category).toLowerCase().includes(q.toLowerCase()));featured.innerHTML=MODULES.filter(m=>m.featured&&!m.planned).map(card).join("");all.innerHTML=found.map(card).join("");$("#count").textContent=`Инструментов в каталоге: ${found.length}`;$("#empty").hidden=found.length>0}
function view(name){$("#workspace").hidden=true;document.querySelectorAll(".view").forEach(x=>x.classList.remove("active"));$("#"+(name==="catalog"?"catalog":name==="about"?"about":"home")).classList.add("active");$("#hero").hidden=name!=="home";$("#heading").textContent=name==="catalog"?"Каталог инструментов":name==="about"?"О платформе":"Быстрый запуск";$("#subheading").textContent=name==="catalog"?"Все доступные и запланированные модули.":"Основные инструменты платформы.";document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("active",b.dataset.view===name));$("#nav").classList.remove("open")}
function openModule(id){const m=MODULES.find(x=>x.id===id);if(!m||m.planned)return;document.querySelectorAll(".view").forEach(x=>x.classList.remove("active"));$("#hero").hidden=true;$("#workspace").hidden=false;$("#moduleTitle").textContent=m.title;$("#external").href=m.src;if(frame.dataset.module!==id){frame.src=m.src;frame.dataset.module=id}window.scrollTo(0,0)}
document.addEventListener("click",e=>{const v=e.target.closest("[data-view]"),o=e.target.closest("[data-open]");if(v)view(v.dataset.view);if(o)openModule(o.dataset.open)});
$("#goCatalog").onclick=()=>view("catalog");$("#back").onclick=()=>view("catalog");$("#search").oninput=e=>render(e.target.value);$("#hamb").onclick=()=>$("#nav").classList.toggle("open");$("#year").textContent=new Date().getFullYear();render();
