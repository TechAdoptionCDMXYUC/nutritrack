functfunction normalizeFoodText(value){return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9\s]/g," ").replace(/\s+/g," ").trim().replace(/^(?:de|del|la|el|los|las)\s+/,"").replace(/\s+(?:de|del|la|el|los|las)\s+/g," ")}
function parseMealText(text){
 const parsed=[],unknown=[],parts=text.split(/[,;\n]+/).map(x=>x.trim()).filter(Boolean),foods=allFoods();
 const aliases={"huevo":"Huevo entero","huevos":"Huevo entero","claras":"Claras de huevo","clara":"Claras de huevo","pan":"Pan de caja blanco","pan caja":"Pan de caja blanco","pan blanco":"Pan de caja blanco","pan de caja":"Pan de caja blanco","melon":"Melón","melones":"Melón","platano":"Plátano","banano":"Plátano","fresa":"Fresas","frutilla":"Fresas","frijol":"Frijoles cocidos","frijoles":"Frijoles cocidos","tortilla":"Tortilla de maíz","tortillas":"Tortilla de maíz","tortillas maiz":"Tortilla de maíz","tortilla maiz":"Tortilla de maíz","tortilla harina":"Tortilla de harina","pechuga":"Pechuga de pollo cocida","pollo":"Pechuga de pollo cocida","yogurt":"Yogur griego natural 0%","yogur":"Yogur griego natural 0%","leche":"Leche descremada","queso panela":"Queso panela"};
 function lookupFood(raw){const n=normalizeFoodText(raw),mapped=aliases[n]||raw,target=normalizeFoodText(mapped);const exact=foods.find(f=>normalizeFoodText(f[0])===target)||foods.find(f=>normalizeFoodText(f[0])===n);if(exact)return exact;const candidates=foods.map(f=>({f,n:normalizeFoodText(f[0])})).filter(x=>x.n.includes(n)||n.includes(x.n)).sort((x,y)=>Math.abs(x.n.length-n.length)-Math.abs(y.n.length-n.length));return candidates[0]?.f||null}
 const words={"un":1,"una":1,"uno":1,"dos":2,"tres":3,"cuatro":4,"cinco":5,"media":0.5,"medio":0.5,"mitad":0.5};
 for(const part of parts){
  const m=part.match(/^(?:([\d]+(?:[.,]\d+)?)|(una|uno|un|dos|tres|cuatro|cinco|media|medio|mitad))\s*(ml|mililitros|mililitro|g|gr|gramos|gramo|kg|kilo|piezas|pieza|rebanadas|rebanada|tazas|taza|scoop|lata|cucharada|cucharaditas|cucharadita)?\s*(.*?)$/i);
  if(!m){unknown.push({text:part,reason:"No se detectó cantidad"});continue;}
  const qty=m[1]?parseFloat(m[1].replace(",",".")):words[m[2].toLowerCase()],unit=(m[3]||"").toLowerCase(),foodText=m[4].trim().replace(/^(?:de|del|la|el|los|las)\s+/i,"");
  if(!foodText){unknown.push({text:part,reason:"Falta alimento"});continue;}
  const food=lookupFood(foodText);if(!food){unknown.push({text:part,reason:"Alimento fuera del catálogo"});continue;}
  const u=/ml|mililitro/i.test(unit)?"ml":/kg|kilo/i.test(unit)?"g":/^(?:g|gr|gramo)/i.test(unit)?"g":/taza/i.test(unit)?"taza":/rebanada/i.test(unit)?"rebanada":/pieza/i.test(unit)?"pieza":/scoop/i.test(unit)?"scoop":/lata/i.test(unit)?"lata":/cucharada/i.test(unit)?"cucharada":/cucharadita/i.test(unit)?"cucharadita":food[5];
  const q=/kg|kilo/i.test(unit)?qty*1000:qty,est=nutrientEstimate(food[0],q,u);
  if(est)parsed.push({food:food[0],qty:q,unit:u,...est});else unknown.push({text:part,reason:"No se pudo calcular"});
 }
 return {parsed,unknown};
}
