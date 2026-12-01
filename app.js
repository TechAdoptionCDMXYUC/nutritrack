const DEFAULT_TARGET={kcal:2200,protein:165,carbs:202,fat:73,water:2500};let savedTargets={};try{savedTargets=JSON.parse(localStorage.getItem("nutritrack_targets")||"{}")}catch{}const TARGET=Object.assign({},DEFAULT_TARGET,savedTargets);
const FOODS=[
["Pechuga de pollo cocida",165,31,0,3.6,"g"],["Pechuga de pollo cruda",120,23,0,2.6,"g"],["Huevo entero",143,13,1,10,"pieza",50],["Claras de huevo",52,11,0.7,0.2,"ml"],["Tocino",450,15,1,43,"rebanada",15],["Pan de caja blanco",265,9,49,3.2,"rebanada",28],["Pan integral",247,13,41,4.2,"rebanada",30],["Tortilla de maíz",218,5.7,44,2.9,"pieza",28],["Tortilla de harina",310,8,52,8,"pieza",45],["Arroz blanco cocido",130,2.7,28,0.3,"taza",158],["Pasta cocida",158,5.8,31,0.9,"taza",140],["Avena",389,16.9,66.3,6.9,"taza",80],["Frijoles cocidos",127,8.7,22.8,0.5,"taza",170],["Papa cocida",87,1.9,20.1,0.1,"pieza",150],["Plátano",89,1.1,22.8,0.3,"pieza",118],["Manzana",52,0.3,13.8,0.2,"pieza",180],["Sandía",30,0.6,7.6,0.2,"taza",152],["Pepino",15,0.7,3.6,0.1,"pieza",300],["Jícama",38,0.7,8.8,0.1,"taza",120],["Queso panela",200,20,2,12,"g"],["Yogur griego natural 0%",59,10.3,3.6,0.4,"taza",170],["Leche descremada",34,3.4,5,0.1,"ml"],["Leche entera",61,3.2,4.8,3.3,"ml"],["Proteína en polvo (scoop)",120,24,3,1.5,"scoop",30],["Almendras",579,21.2,21.6,49.9,"g"],["Aguacate",160,2,8.5,14.7,"pieza",150],["Aceite Nutrioli",884,0,0,100,"cucharadita",5],["Verduras mixtas cocidas",35,2.5,7,0.3,"taza",150],["Brócoli",34,2.8,6.6,0.4,"taza",90],["Zanahoria",41,0.9,9.6,0.2,"pieza",60],["Atún en agua escurrido",116,25.5,0,0.8,"lata",130],["Salmón cocido",206,22,0,12,"g"],["Carne molida magra cocida",217,26,0,12,"g"],["Camarón cocido",99,24,0.2,0.3,"g"],["Queso Oaxaca",320,22,2,25,"g"],["Mayonesa",680,1,1,75,"cucharadita",5],["Cereal de maíz",357,7,84,0.4,"taza",30],["Galleta María",430,7,77,11,"pieza",7],["Naranja",47,0.9,11.8,0.1,"pieza",130],["Mandarina",53,0.8,13.3,0.3,"pieza",90],
["Papaya",43,0.5,10.8,0.3,"taza",140],
["Fresas",32,0.7,7.7,0.3,"taza",150],
["Uvas",69,0.7,18.1,0.2,"taza",150],
["Piña",50,0.5,13.1,0.1,"taza",165],
["Mango",60,0.8,15,0.4,"taza",165],
["Pera",57,0.4,15.2,0.1,"pieza",170],
["Kiwi",61,1.1,14.7,0.5,"pieza",75],
["Guayaba",68,2.6,14.3,1,"pieza",55],
["Durazno",39,0.9,9.5,0.3,"pieza",150],
["Limón",29,1.1,9.3,0.3,"pieza",60],
["Toronja",42,0.8,10.7,0.1,"pieza",230],
["Melón",34,0.8,8.2,0.2,"taza",160],
["Jitomate",18,0.9,3.9,0.2,"pieza",123],
["Espinaca",23,2.9,3.6,0.4,"taza",30],
["Lechuga",15,1.4,2.9,0.2,"taza",50],
["Calabacita",17,1.2,3.1,0.3,"pieza",200],
["Chayote",19,0.8,4.5,0.1,"pieza",200],
["Nopales cocidos",16,1.3,3.3,0.1,"taza",150],
["Champiñones",22,3.1,3.3,0.3,"taza",70],
["Coliflor",25,1.9,5,0.3,"taza",100],
["Col",25,1.3,5.8,0.1,"taza",90],
["Pimiento morrón",31,1,6,0.3,"pieza",120],
["Cebolla",40,1.1,9.3,0.1,"pieza",110],
["Ejotes",31,1.8,7,0.1,"taza",125],
["Apio",14,0.7,3,0.2,"taza",100],
["Betabel cocido",44,1.7,10,0.2,"taza",136],
["Elote",96,3.4,21,1.5,"taza",165],
["Acelga",19,1.8,3.7,0.2,"taza",175],
["Rábanos",16,0.7,3.4,0.1,"taza",116],
["Berenjena",25,1,6,0.2,"taza",82],
["Espárragos",20,2.2,3.9,0.1,"taza",134],
["Lentejas cocidas",116,9,20,0.4,"taza",198],
["Garbanzo cocido",164,8.9,27.4,2.6,"taza",164],
["Bolillo",270,9,53,3.2,"pieza",60],
["Camote cocido",90,2,20.7,0.2,"taza",200],
["Quinoa cocida",120,4.4,21.3,1.9,"taza",185],
["Granola",471,10,64,20,"g"],
["Miel",304,0.3,82,0,"cucharadita",7],
["Crema",340,2.1,3.4,35,"cucharada",15],
["Pico de gallo",25,1,5,0.2,"taza",60],
["Leche de almendra sin azúcar",15,0.6,0.3,1.2,"ml"],
["Yogur griego natural",97,9,3.9,5,"taza",170],
["Pepino sin cáscara",15,0.7,3.6,0.1,"taza",104],
["Tomate cherry",18,0.9,3.9,0.2,"taza",149],
["Perejil",36,3,6.3,0.8,"taza",60],
["Salsa roja",35,1,7,0.2,"cucharada",15],
["Salsa verde",25,0.8,5,0.2,"cucharada",15],
["Chile jalapeño",29,0.9,6.5,0.4,"pieza",14],
["Chile poblano",25,1,5.5,0.2,"pieza",120],
["Lechuga romana",17,1.2,3.3,0.3,"taza",47]
];
const DBKEY="nutritrack_data", CUSTOMKEY="nutritrack_custom_foods";
const key=()=>new Date().toISOString().slice(0,10),load=()=>{try{return JSON.parse(localStorage.getItem(DBKEY)||"{}")}catch{return {}}},save=d=>localStorage.setItem(DBKEY,JSON.stringify(d)),el=id=>document.getElementById(id),fmt=n=>Math.round(n||0).toLocaleString("es-MX");
let db=load(),editing=null,parsedMeal=null,customFoods=JSON.parse(localStorage.getItem(CUSTOMKEY)||"[]");
function day(){db[key()]??={meals:[],water:0,workout:false};return db[key()]}function sum(k){return day().meals.reduce((s,m)=>s+(Number(m[k])||0),0)}function pct(v,t){return Math.min(100,Math.max(0,v/t*100))}function bar(id,v,t){el(id).style.width=pct(v,t)+"%"}function esc(s){return String(s).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]))}
const allFoods=()=>FOODS.concat(customFoods.map(x=>[x.name,x.kcal,x.protein,x.carbs,x.fat,x.unit,x.unitGrams||0]));
function findFood(name){return allFoods().find(f=>f[0].toLowerCase()===name.toLowerCase())}
function nutrientEstimate(food,qty,unit){let f=findFood(food);if(!f)return null;let grams;if(unit==="g"||unit==="ml")grams=+qty;else if(unit==="cucharada")grams=+qty*15;else if(unit==="cucharadita")grams=+qty*5;else if(unit===f[5])grams=+qty*(f[6]||100);else grams=+qty*(f[6]||100);let factor=grams/100;return {kcal:f[1]*factor,protein:f[2]*factor,carbs:f[3]*factor,fat:f[4]*factor,grams}}
function score(){let k=sum("kcal"),p=sum("protein"),c=sum("carbs"),f=sum("fat"),w=day().water,train=day().workout;let cal=Math.max(0,2-Math.abs(k-TARGET.kcal)/TARGET.kcal*2),prot=Math.min(2,p/TARGET.protein*2),macro=Math.min(1,c/TARGET.carbs)+Math.min(1,f/TARGET.fat),hyd=Math.min(1,w/TARGET.water),act=train?1.5:0,qual=k>0?1:0;return Math.min(10,cal+prot+macro+hyd+act+qual)}
function render(){let d=day(),k=sum("kcal"),p=sum("protein"),c=sum("carbs"),f=sum("fat"),s=score();el("dateLabel").textContent=new Date().toLocaleDateString("es-MX",{weekday:"short",day:"numeric",month:"short"});el("kcal").textContent=fmt(k);el("kcalPercent").textContent=Math.round(pct(k,TARGET.kcal))+"%";bar("kcalBar",k,TARGET.kcal);el("remainingKcal").textContent=fmt(Math.max(0,TARGET.kcal-k));el("kcalGoalLabel").textContent=" / "+fmt(TARGET.kcal)+" kcal";el("protein").textContent=fmt(p)+" / "+fmt(TARGET.protein)+" g";el("carbs").textContent=fmt(c)+" / "+fmt(TARGET.carbs)+" g";el("fat").textContent=fmt(f)+" / "+fmt(TARGET.fat)+" g";bar("proteinBar",p,TARGET.protein);bar("carbsBar",c,TARGET.carbs);bar("fatBar",f,TARGET.fat);el("waterLabel").textContent=(d.water/1000).toFixed(2)+" / "+(TARGET.water/1000).toFixed(1)+" L";bar("waterBar",d.water,TARGET.water);el("workoutStatus").textContent=d.workout?"Registrado ✓":"Sin registrar";el("toggleWorkout").textContent=d.workout?"Desmarcar entrenamiento":"Registrar entrenamiento";el("score").textContent=s.toFixed(1);el("scoreTitle").textContent=s>=8?"Excelente consistencia":s>=5?"Vas construyendo tu día":"Tu día apenas comienza";el("scoreAdvice").textContent=s>=8?"Mantén el patrón y prioriza recuperación.":s>=5?"Revisa qué objetivo está más lejos y ajusta la siguiente comida.":"Registra tus comidas, agua y actividad para calcular tu puntuación.";
el("mealList").innerHTML=d.meals.length?d.meals.map((m,i)=>'<article class="meal-item"><div class="meal-visual">'+({"Desayuno":"🥣","Comida":"🍲","Cena":"🍽️","Colación":"🍓","Snack":"🍎"}[m.type]||"🥗")+'</div><div class="meal-info"><strong>'+esc(m.name)+'</strong><span class="meal-type">'+esc(m.type)+'</span><div class="meal-macros"><span>P <b>'+fmt(m.protein)+'g</b></span><span>C <b>'+fmt(m.carbs)+'g</b></span><span>G <b>'+fmt(m.fat)+'g</b></span></div></div><div class="meal-side"><small class="meal-kcal">'+fmt(m.kcal)+' kcal'+(m.estimated?' · est.':'')+'</small><div class="meal-actions"><button class="tiny" data-edit="'+i+'" aria-label="Editar">✎</button><button class="tiny danger" data-del="'+i+'" aria-label="Eliminar">×</button></div></div></article>').join(""):'<div class="empty-state">Registra tu primera comida para comenzar.</div>';
el("mealList").querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>openEdit(+b.dataset.edit));el("mealList").querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{if(confirm("¿Eliminar este registro de comida?")){day().meals.splice(+b.dataset.del,1);save(db);render()}});
let dates=[];for(let i=6;i>=0;i--){let dt=new Date();dt.setDate(dt.getDate()-i);dates.push(dt.toISOString().slice(0,10))}const records=dates.map(date=>({date,rec:db[date]})).filter(x=>x.rec&&x.rec.meals.length);const totals=records.reduce((t,x)=>{t.k+=x.rec.meals.reduce((a,m)=>a+(+m.kcal||0),0);t.p+=x.rec.meals.reduce((a,m)=>a+(+m.protein||0),0);t.c+=x.rec.meals.reduce((a,m)=>a+(+m.carbs||0),0);t.f+=x.rec.meals.reduce((a,m)=>a+(+m.fat||0),0);t.w+=x.rec.water||0;t.train+=x.rec.workout?1:0;return t},{k:0,p:0,c:0,f:0,w:0,train:0});const n=records.length||1;el("weekTotals").innerHTML="<div class=week-stat><strong>"+Math.round(totals.k/n)+"</strong><span>kcal / día</span></div><div class=week-stat><strong>"+(totals.p/n).toFixed(1)+" g</strong><span>Proteína / día</span></div><div class=week-stat><strong>"+(totals.c/n).toFixed(1)+" g</strong><span>Carbs / día</span></div><div class=week-stat><strong>"+(totals.f/n).toFixed(1)+" g</strong><span>Grasas / día</span></div><div class=week-stat><strong>"+(totals.w/n/1000).toFixed(2)+" L</strong><span>Agua / día</span></div><div class=week-stat><strong>"+totals.train+"</strong><span>Entrenamientos</span></div><p class=week-note>"+records.length+" de 7 días con registros</p>";el("weekly").innerHTML=dates.map(date=>{let rec=db[date],meals=rec?.meals||[],kcal=meals.reduce((a,m)=>a+(+m.kcal||0),0),prot=meals.reduce((a,m)=>a+(+m.protein||0),0);return '<div class="week-row"><span>'+new Date(date+"T12:00:00").toLocaleDateString("es-MX",{weekday:"short",day:"numeric"})+'</span><span>'+ (rec&&meals.length?kcal+" kcal · "+Math.round(prot)+"g prot · "+((rec.water||0)/1000).toFixed(1)+" L"+(rec.workout?" · 🏋️":""):"Sin registro")+'</span></div>'}).join("")}
function normalizeFoodText(value){return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9\s]/g," ").replace(/\s+/g," ").trim().replace(/^(?:de|del|la|el|los|las)\s+/,"").replace(/\s+(?:de|del|la|el|los|las)\s+/g," ")}
function parseMealText(text){
 const parsed=[],unknown=[],foods=allFoods();
 const aliases={"huevo":"Huevo entero","huevos":"Huevo entero","huevo entero":"Huevo entero","claras":"Claras de huevo","clara":"Claras de huevo","clara huevo":"Claras de huevo","claras huevo":"Claras de huevo","pan":"Pan de caja blanco","pan caja":"Pan de caja blanco","pan blanco":"Pan de caja blanco","pan de caja blanco":"Pan de caja blanco","melon":"Melón","platano":"Plátano","banana":"Plátano","banano":"Plátano","jitomates":"Jitomate","tomate":"Jitomate","tomates":"Jitomate","fresa":"Fresas","fresas":"Fresas","frutilla":"Fresas","frijol":"Frijoles cocidos","frijoles":"Frijoles cocidos","tortilla maiz":"Tortilla de maíz","tortillas maiz":"Tortilla de maíz","tortilla":"Tortilla de maíz","tortillas":"Tortilla de maíz","pechuga pollo":"Pechuga de pollo cocida","pollo":"Pechuga de pollo cocida","pechuga":"Pechuga de pollo cocida","yogurt":"Yogur griego natural 0%","yogur":"Yogur griego natural 0%","yogurt griego":"Yogur griego natural 0%","yogur griego":"Yogur griego natural 0%","leche":"Leche descremada","aceite":"Aceite Nutrioli","aceite nutrioli":"Aceite Nutrioli","nutrioli":"Aceite Nutrioli","aceite normal":"Aceite Nutrioli","aceite vegetal":"Aceite Nutrioli","queso":"Queso panela","queso panela":"Queso panela","crema":"Crema","salsa":"Salsa roja","salsa roja":"Salsa roja","salsa verde":"Salsa verde","jalapeno":"Chile jalapeño","chile jalapeno":"Chile jalapeño","chile":"Chile jalapeño","poblano":"Chile poblano","chile poblano":"Chile poblano","cebolla":"Cebolla","cebollas":"Cebolla","verduras":"Verduras mixtas cocidas","vegetales":"Verduras mixtas cocidas","verduras mixtas":"Verduras mixtas cocidas","mix de verduras":"Verduras mixtas cocidas"};
 const qtyWords={"una":1,"uno":1,"un":1,"dos":2,"tres":3,"cuatro":4,"cinco":5,"seis":6,"siete":7,"ocho":8,"nueve":9,"diez":10,"medio":0.5,"media":0.5,"mitad":0.5};
 const qPattern="(?:\\d+(?:[.,]\\d+)?|una|uno|un|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|medio|media|mitad)";
 const units=[["mililitros","ml"],["mililitro","ml"],["ml","ml"],["gramos","g"],["gramo","g"],["gr","g"],["g","g"],["kilogramos","kg"],["kilogramo","kg"],["kilos","kg"],["kilo","kg"],["rebanadas","rebanada"],["rebanada","rebanada"],["piezas","pieza"],["pieza","pieza"],["tazas","taza"],["taza","taza"],["scoops","scoop"],["scoop","scoop"],["latas","lata"],["lata","lata"],["cucharadas","cucharada"],["cucharada","cucharada"],["cucharaditas","cucharadita"],["cucharadita","cucharadita"]];
 const prep=/\b(revueltos?|revueltas?|fritos?|fritas?|hervidos?|hervidas?|asados?|asadas?|a la plancha|al horno|horneados?|horneadas?|cocidos?|cocidas?|salteados?|salteadas?)\b/gi;
 let cleaned=text;
 // Ingredientes implícitos conservadores: se agregan porciones estándar y se muestran en preview.
 cleaned=cleaned.replace(/\b(a la mexicana|estilo mexicano)\b/gi,", 0.25 pieza cebolla, 0.5 pieza jitomate, 0.5 pieza chile jalapeño");
 cleaned=cleaned.replace(/\bcon (?:salsa|salsita)\b/gi,", 2 cucharadas salsa roja");
 cleaned=cleaned.replace(/\bcon (?:verduras|vegetales)\b/gi,", 1 taza verduras mixtas");
 cleaned=cleaned.replace(/\bcon\s+aceite(?:\s+nutrioli)?\b/gi,", 1 cucharadita aceite nutrioli");
 // Extras with implied portions: queso=30 g panela; crema=1 tbsp; aceite=1 tsp.
 cleaned=cleaned.replace(/\bcon\s+(?:queso(?:\s+panela)?|crema)\b/gi,match=>match.toLowerCase().includes("crema")?", 1 cucharada crema":", 30 g queso panela");
 // Split only when next ingredient begins with an explicit quantity, preserving compound food names.
 let parts=cleaned.split(/[,;\n]+/).map(s=>s.trim()).filter(Boolean);
 parts=parts.flatMap(s=>s.split(new RegExp("\\s+(?:y|con)\\s+(?="+qPattern+"\\b)","i")).map(x=>x.trim()).filter(Boolean));
 function lookup(raw){const n=normalizeFoodText(raw),mapped=aliases[n]||raw,target=normalizeFoodText(mapped);return foods.find(f=>normalizeFoodText(f[0])===target)||null}
 for(const part of parts){
  const m=part.match(new RegExp("^("+qPattern+")\\s*(.*?)$","i"));
  let qty,rest,unit="";
  if(!m){
   const implicitFood=lookup(part);
   if(!implicitFood){unknown.push({text:part,reason:"No se detectó cantidad"});continue}
   // Porción implícita conservadora para ingredientes mencionados sin cantidad.
   qty=(implicitFood[5]==="g"||implicitFood[5]==="ml")?(implicitFood[0]==="Pechuga de pollo cocida"?150:100):1;
   rest=part;
   unit=implicitFood[5];
  }else{
   const qtoken=m[1].toLowerCase();qty=qtyWords[qtoken]??parseFloat(qtoken.replace(",","."));rest=m[2].trim();
  }
  for(const [word,canonical] of units){const re=new RegExp("^"+word+"\\b\\s*","i");if(re.test(rest)){unit=canonical;rest=rest.replace(re,"").trim();break}}
  // Accept quantity/unit after food name: "yogur de 150 g", "pollo 200 gramos".
  if(!unit){for(const [word,canonical] of units){const re=new RegExp("\\s+(?:de\\s+)?("+qPattern+")\\s*"+word+"\\s*$","i"),tr=rest.match(re);if(tr){const t=tr[1].toLowerCase(),n=qtyWords[t]??parseFloat(t.replace(",","."));unit=canonical;qty=n;rest=rest.replace(re,"").trim();break}}}
  rest=rest.replace(/^(?:de|del)\s+/i,"").trim();
  rest=rest.replace(prep,"").replace(/\s+/g," ").trim();
  const food=lookup(rest);
  if(!food){unknown.push({text:part,reason:"Alimento fuera del catálogo"});continue}
  if(!unit)unit=food[5];
  const finalUnit=unit==="kg"?"g":unit,finalQty=unit==="kg"?qty*1000:qty;
  const est=nutrientEstimate(food[0],finalQty,finalUnit);
  if(est)parsed.push({food:food[0],qty:finalQty,unit:finalUnit,...est});else unknown.push({text:part,reason:"No se pudo calcular la porción"});
 }
 return {parsed,unknown};
}
function fillFoodOptions(){el("foodOptions").innerHTML=allFoods().map(f=>'<option value="'+esc(f[0])+'"></option>').join("")}
function preview(){let name=el("foodName").value,qty=el("quantity").value,unit=el("unit").value,est=nutrientEstimate(name,qty,unit);if(est){el("previewBox").hidden=false;el("previewNutrients").textContent=Math.round(est.kcal)+" kcal · P "+est.protein.toFixed(1)+"g · C "+est.carbs.toFixed(1)+"g · G "+est.fat.toFixed(1)+"g";["foodKcal","foodProtein","foodCarbs","foodFat"].forEach((id,i)=>el(id).value=[est.kcal,est.protein,est.carbs,est.fat][i].toFixed(i?1:0));el("foodKcal").dataset.auto="1"}else{el("previewBox").hidden=true;if(el("foodKcal").dataset.auto==="1")["foodKcal","foodProtein","foodCarbs","foodFat"].forEach(id=>el(id).value="");el("foodKcal").dataset.auto="0"}}
function openEdit(i){editing=i;let m=day().meals[i];el("mealType").value=m.type;el("foodName").value=m.name;el("quantity").value=m.quantity||1;el("unit").value=m.unit||"g";["foodKcal","foodProtein","foodCarbs","foodFat"].forEach((id,j)=>el(id).value=[m.kcal,m.protein,m.carbs,m.fat][j]);el("previewBox").hidden=false;el("previewNutrients").textContent="Valores guardados";el("dialogTitle").textContent="Editar registro";el("saveFood").textContent="Guardar cambios";el("mealDialog").showModal()}
function resetDialog(){editing=null;parsedMeal=null;el("mealForm").reset();if(el("previewBox"))el("previewBox").hidden=true;if(el("mealText"))el("mealText").value="";if(el("parsedPreview"))el("parsedPreview").hidden=true;el("dialogTitle").textContent="Agregar alimentos";el("saveFood").textContent="Guardar alimento"}
el("analyzeMeal").onclick=()=>{let result=parseMealText(el("mealText").value);if(!result.parsed.length){el("parsedPreview").hidden=false;el("parsedPreview").innerHTML="<p>No reconocí alimentos; revisa nombres y cantidades.</p>";parsedMeal=null;return;}parsedMeal={parsed:result.parsed,unknown:result.unknown,kcal:result.parsed.reduce((a,x)=>a+x.kcal,0),protein:result.parsed.reduce((a,x)=>a+x.protein,0),carbs:result.parsed.reduce((a,x)=>a+x.carbs,0),fat:result.parsed.reduce((a,x)=>a+x.fat,0)};el("parsedPreview").hidden=false;el("parsedPreview").innerHTML="<strong>"+result.parsed.length+" alimentos detectados</strong><ul>"+result.parsed.map(x=>"<li>"+esc(x.qty+" "+x.unit+" "+x.food)+" — "+Math.round(x.kcal)+" kcal</li>").join("")+"</ul><b>Total: "+Math.round(parsedMeal.kcal)+" kcal · P "+parsedMeal.protein.toFixed(1)+" g · C "+parsedMeal.carbs.toFixed(1)+" g · G "+parsedMeal.fat.toFixed(1)+" g</b>"+(result.unknown.length?"<p class='warning'>Sin reconocer: "+esc(result.unknown.map(x=>x.text).join(", "))+"</p>":"");el("foodName").value=parsedMeal.parsed.map(x=>x.qty+" "+x.unit+" "+x.food).join(", ");["foodKcal","foodProtein","foodCarbs","foodFat"].forEach((id,i)=>el(id).value=[parsedMeal.kcal,parsedMeal.protein,parsedMeal.carbs,parsedMeal.fat][i].toFixed(i?1:0));};el("openMeal").onclick=()=>{resetDialog();parsedMeal=null;el("parsedPreview").hidden=true;el("mealDialog").showModal()};el("closeDialog").onclick=()=>el("mealDialog").close();el("mealDialog").addEventListener("close",resetDialog);el("foodName").addEventListener("input",preview);el("foodName").addEventListener("change",()=>{let f=findFood(el("foodName").value);if(f){el("unit").value=f[5];el("quantity").value=(f[5]==="g"||f[5]==="ml")?100:1;preview()}});el("quantity").addEventListener("input",preview);el("unit").addEventListener("change",preview);
el("mealForm").onsubmit=e=>{e.preventDefault();if(parsedMeal&&parsedMeal.unknown.length){alert("Hay alimentos sin reconocer. Corrige el texto antes de guardar para no omitir ingredientes.");return;}let entry;if(parsedMeal){entry={type:el("mealType").value,name:parsedMeal.parsed.map(x=>x.qty+" "+x.unit+" "+x.food).join(", "),kcal:parsedMeal.kcal,protein:parsedMeal.protein,carbs:parsedMeal.carbs,fat:parsedMeal.fat,estimated:true,items:parsedMeal.parsed,at:new Date().toISOString()};}else{entry={type:el("mealType").value,name:el("foodName").value.trim(),quantity:+el("quantity").value,unit:el("unit").value,kcal:+el("foodKcal").value||0,protein:+el("foodProtein").value||0,carbs:+el("foodCarbs").value||0,fat:+el("foodFat").value||0,estimated:!!findFood(el("foodName").value),at:new Date().toISOString()};}if(editing!==null)day().meals[editing]=entry;else day().meals.push(entry);parsedMeal=null;save(db);el("mealDialog").close();render()};
el("addCustomFood").onclick=()=>{const n=el("foodName").value.trim();if(!n||!el("foodKcal").value){alert("Completa el nombre y los valores nutricionales para guardar el alimento personalizado.");return}customFoods.push({name:n,kcal:+el("foodKcal").value,protein:+el("foodProtein").value||0,carbs:+el("foodCarbs").value||0,fat:+el("foodFat").value||0,unit:el("unit").value,unitGrams:+el("quantity").value||100});localStorage.setItem(CUSTOMKEY,JSON.stringify(customFoods));fillFoodOptions();alert("Alimento guardado en tu catálogo local.")};
el("addWater").onclick=()=>{day().water+=250;save(db);render()};el("subtractWater").onclick=()=>{day().water=Math.max(0,day().water-250);save(db);render()};el("toggleWorkout").onclick=()=>{day().workout=!day().workout;save(db);render()};let currentView="day";function setView(v){currentView=v;el("dayView").hidden=v!=="day";el("weekView").hidden=v!=="week";el("dataView").hidden=v!=="data";el("dayView").classList.toggle("active",v==="day");el("weekView").classList.toggle("active",v==="week");el("dataView").classList.toggle("active",v==="data");el("tabDay").classList.toggle("active",v==="day");el("tabWeek").classList.toggle("active",v==="week");el("tabData").classList.toggle("active",v==="data");}el("tabDay").onclick=()=>setView("day");el("tabWeek").onclick=()=>setView("week");el("tabData").onclick=()=>setView("data");
fillFoodOptions();if("serviceWorker"in navigator&&location.protocol!=="file:"){navigator.serviceWorker.register("./sw.js").catch(()=>{})}render();

function downloadFile(filename,content,type){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function csvCell(value){return '"'+String(value??"").replace(/"/g,'""')+'"'}
function exportCSV(){const rows=[["Fecha","Tipo de registro","Tiempo de comida","Alimento","Cantidad","Unidad","Kcal","Proteina_g","Carbohidratos_g","Grasas_g","Agua_ml","Entrenamiento"]];Object.keys(db).sort().forEach(date=>{const rec=db[date]||{};(rec.meals||[]).forEach(meal=>{if(Array.isArray(meal.items)&&meal.items.length){meal.items.forEach(item=>rows.push([date,"Alimento",meal.type,item.food,item.qty,item.unit,Math.round(item.kcal||0),(item.protein||0).toFixed(1),(item.carbs||0).toFixed(1),(item.fat||0).toFixed(1),"", ""]))}else rows.push([date,"Comida",meal.type,meal.name,meal.quantity||"",meal.unit||"",Math.round(meal.kcal||0),(meal.protein||0).toFixed(1),(meal.carbs||0).toFixed(1),(meal.fat||0).toFixed(1),"",""]) });if(rec.water)rows.push([date,"Hidratación","","","","","","","","",rec.water,""]);if(rec.workout)rows.push([date,"Entrenamiento","","","","","","","","","","Sí"]) });downloadFile("NutriTrack_historico_"+new Date().toISOString().slice(0,10)+".csv","\uFEFF"+rows.map(r=>r.map(csvCell).join(",")).join("\r\n"),"text/csv;charset=utf-8")}
function exportJSON(){const backup={app:"NutriTrack",version:1,exportedAt:new Date().toISOString(),data:db,customFoods,targets:TARGET};downloadFile("NutriTrack_respaldo_"+new Date().toISOString().slice(0,10)+".json",JSON.stringify(backup,null,2),"application/json")}
function importJSON(file){if(!file)return;const reader=new FileReader();reader.onload=()=>{try{const backup=JSON.parse(reader.result),data=backup.data;if(!data||typeof data!=="object"||Array.isArray(data))throw new Error("Formato");const dates=Object.keys(data);if(!dates.every(d=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&data[d]&&Array.isArray(data[d].meals)))throw new Error("Registros");const foods=Array.isArray(backup.customFoods)?backup.customFoods:[];if(!confirm("Esto reemplazará el histórico actual de este dispositivo. ¿Continuar?"))return;db=data;customFoods=foods;if(backup.targets&&typeof backup.targets==="object"){Object.assign(TARGET,backup.targets);localStorage.setItem("nutritrack_targets",JSON.stringify(TARGET));}save(db);localStorage.setItem(CUSTOMKEY,JSON.stringify(customFoods));fillFoodOptions();render();alert("Respaldo restaurado correctamente.")}catch(e){alert("El archivo no parece ser un respaldo válido de NutriTrack. No se modificaron tus datos.")}};reader.readAsText(file)}
el("exportCsv").onclick=exportCSV;el("exportJson").onclick=exportJSON;el("importJson").onchange=e=>{importJSON(e.target.files?.[0]);e.target.value=""};

const targetFields=["targetKcal","targetProtein","targetFat","targetCarbs"];function fillTargets(){targetFields.forEach((id,i)=>el(id).value=[TARGET.kcal,TARGET.protein,TARGET.fat,TARGET.carbs][i]);}el("saveTargets").onclick=()=>{const vals=targetFields.map(id=>Number(el(id).value));if(vals.some(v=>!Number.isFinite(v)||v<=0)){alert("Todos los objetivos deben ser números mayores a cero.");return;}const warning="⚠️ ¿Estás seguro de cambiar tus objetivos nutricionales?\n\nLos objetivos actuales serán reemplazados por:\n\n"+vals[0]+" kcal\n"+vals[1]+" g proteína\n"+vals[2]+" g grasas\n"+vals[3]+" g carbohidratos\n\nEste cambio afectará tus indicadores y score diario. ¿Deseas continuar?";if(!confirm(warning))return;TARGET.kcal=vals[0];TARGET.protein=vals[1];TARGET.fat=vals[2];TARGET.carbs=vals[3];localStorage.setItem("nutritrack_targets",JSON.stringify(TARGET));render();alert("Objetivos nutricionales actualizados.");};fillTargets();