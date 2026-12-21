import { KNOWLEDGE } from "./knowledge.js";

const HTML = `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Finanzas Home Lab | Asistente financiero peruano</title>
<style>
:root{font-family:Inter,system-ui,Arial;color:#172033;background:#eef2f7}*{box-sizing:border-box}
body{margin:0}.shell{max-width:1100px;margin:auto;padding:22px}.top{background:#101d35;color:white;padding:22px;border-radius:18px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.brand{display:flex;gap:12px;align-items:center}.logo{width:48px;height:48px;border-radius:14px;background:#1d9b75;display:grid;place-items:center;font-size:24px}
small,.muted{color:#64748b}.top small{color:#b9c7d9}.status{background:#143e35;color:#9af0cb;padding:7px 11px;border-radius:20px;font-size:12px}
.layout{display:grid;grid-template-columns:270px 1fr;gap:18px;margin-top:18px}.panel,.chat{background:white;border:1px solid #dce3ed;border-radius:16px;padding:18px}
h1{font-size:20px;margin:0}h2{font-size:15px;margin:0 0 12px}.tag{font-size:11px;color:#0c7658;background:#e4f7ef;padding:5px 8px;border-radius:20px}
button{border:0;border-radius:10px;background:#146c55;color:white;padding:11px 14px;cursor:pointer;font-weight:650}button.secondary{background:#edf2f7;color:#26364d}
.quick{display:grid;gap:8px}.quick button{text-align:left;background:#f2f6fa;color:#26364d;font-weight:500}.disclaimer{font-size:12px;line-height:1.5;color:#64748b;margin-top:15px}
.messages{height:430px;overflow:auto;display:flex;flex-direction:column;gap:12px;padding:5px}.msg{max-width:88%;padding:12px 14px;border-radius:14px;line-height:1.5;white-space:pre-wrap;font-size:14px}.bot{background:#f0f5f8;align-self:flex-start}.user{background:#dff4eb;align-self:flex-end}
.composer{display:flex;gap:8px;margin-top:12px}.composer textarea{flex:1;resize:vertical;min-height:48px;max-height:130px;border:1px solid #cbd5e1;border-radius:10px;padding:12px;font:inherit}
.tools{display:grid;grid-template-columns:1fr 1fr;gap:10px}.tools label{font-size:12px;color:#526176}.tools input{width:100%;padding:9px;border:1px solid #cbd5e1;border-radius:8px;margin:5px 0 10px}
.result{background:#f2f7f5;border-radius:10px;padding:12px;font-size:13px;margin-top:10px}.footer{text-align:center;font-size:11px;color:#7b8797;padding:18px}
@media(max-width:760px){.layout{grid-template-columns:1fr}.messages{height:380px}.shell{padding:12px}}
</style></head><body><div class="shell">
<header class="top"><div class="brand"><div class="logo">⌂</div><div><h1>MEGUMI · FINANZAS HOME LAB</h1><small>Asistente financiero peruano · entorno educativo</small></div></div><span class="status">● SERVICIO DISPONIBLE</span></header>
<div class="layout"><aside class="panel">
<h2>Centro de evaluación</h2><p class="muted" style="font-size:13px">Asesoría informativa, cálculos transparentes y comparación de escenarios.</p>
<div class="quick">
<button data-q="Explícame la diferencia entre TEA, TNA y TCEA con un ejemplo sencillo.">TEA vs. TCEA</button>
<button data-q="¿Qué información debo revisar en mi Reporte de Deudas SBS?">Reporte SBS</button>
<button data-q="¿Cómo puedo usar mi Reporte Tributario SUNAT para sustentar ingresos sin compartir mi Clave SOL?">Reporte SUNAT</button>
<button data-q="Quiero evaluar una compra de deuda hipotecaria. ¿Qué datos necesitas?">Compra de deuda</button>
<button data-q="¿Cómo se calcula mi nivel de endeudamiento mensual?">Capacidad de pago</button>
</div><hr style="border:0;border-top:1px solid #e5eaf0;margin:18px 0">
<h2>Calculadora de cuota</h2><div class="tools">
<label>Capital (S/)<input id="capital" type="number" value="180000"></label>
<label>Tasa anual (%)<input id="rate" type="number" value="10" step=".01"></label>
<label>Plazo (años)<input id="years" type="number" value="15"></label>
<label>Costos mensuales (S/)<input id="cost" type="number" value="0"></label>
</div><button id="calc" style="width:100%">Calcular cuota estimada</button><div id="calcresult" class="result">Ingresa datos y calcula. La tasa se interpreta como efectiva anual; no equivale a TCEA.</div><hr style="border:0;border-top:1px solid #e5eaf0;margin:18px 0"><h2>Comparar compra de deuda</h2><div class="tools"><label>Saldo (S/)<input id="bal" type="number" value="180000"></label><label>Plazo restante (años)<input id="term" type="number" value="15"></label><label>Tasa actual TEA (%)<input id="oldrate" type="number" value="14"></label><label>Nueva TEA (%)<input id="newrate" type="number" value="10"></label><label>Costos del traslado (S/)<input id="transfer" type="number" value="0"></label><label>Costos mensuales extra (S/)<input id="extra" type="number" value="0"></label></div><button id="compare" style="width:100%">Comparar escenarios</button><div id="compareresult" class="result">Ingresa los datos de ambas ofertas. Usa TEA comparable y costos documentados.</div>
<p class="disclaimer">Nunca ingreses Clave SOL, claves bancarias, PIN ni códigos OTP. Comparte reportes solo si lo decides y ocultando datos innecesarios.</p>
</aside><main class="chat"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><h2>Conversación financiera</h2><span class="tag">Gemini + reglas + RAG</span></div>
<div id="messages" class="messages"><div class="msg bot">Hola. Soy el asistente de Finanzas Home Lab. Puedo explicar productos financieros, ayudarte a organizar una evaluación preliminar y comparar escenarios de crédito. No soy un banco ni puedo aprobar préstamos. ¿Qué situación deseas analizar?</div></div>
<div class="composer"><textarea id="prompt" placeholder="Describe tu consulta financiera..."></textarea><button id="send">Enviar</button></div>
<div class="disclaimer">Las respuestas son orientativas. Las tasas y condiciones cambian; verifica siempre la oferta, TCEA, comisiones y seguros con la entidad financiera.</div></main></div>
<div class="footer">FINANZAS HOME LAB · Proyecto académico · No representa a SUNAT, SBS ni entidades bancarias.</div></div>
<script>
const messages=document.getElementById('messages'),promptBox=document.getElementById('prompt'),send=document.getElementById('send'); window.chatHistory=[];
function add(text,who){const d=document.createElement('div');d.className='msg '+who;d.textContent=text;messages.appendChild(d);messages.scrollTop=messages.scrollHeight;return d}
async function ask(q){if(!q.trim())return;add(q,'user');window.chatHistory.push({role:'user',text:q});promptBox.value='';send.disabled=true;send.textContent='Analizando...';const pending=add('Estoy revisando tu consulta y las fichas disponibles...','bot');
try{const r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:q,history:window.chatHistory.slice(-9,-1)})});const data=await r.json();pending.textContent=data.answer||data.error||'No se obtuvo respuesta.';if(data.answer)window.chatHistory.push({role:'model',text:data.answer})}
catch(e){pending.textContent='No se pudo conectar con el servicio. Intenta nuevamente.'}
finally{send.disabled=false;send.textContent='Enviar'}}
send.onclick=()=>ask(promptBox.value);promptBox.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();ask(promptBox.value)}});
document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>ask(b.dataset.q));
document.getElementById('calc').onclick=()=>{const P=+capital.value,annual=+rate.value/100,n=+years.value*12,extra=+cost.value;const i=Math.pow(1+annual,1/12)-1;if(!(P>0&&n>0&&annual>=0)){calcresult.textContent='Verifica capital, tasa y plazo.';return}const cuota=i===0?P/n:P*i/(1-Math.pow(1+i,-n));calcresult.textContent='Cuota financiera estimada: S/ '+cuota.toFixed(2)+'\\nCon costos mensuales ingresados: S/ '+(cuota+extra).toFixed(2)+'\\nTotal estimado de cuotas: S/ '+((cuota+extra)*n).toFixed(2)+'\\nNo equivale a TCEA ni incluye gastos no declarados.'};
</script></body></html>`;

function json(data, status=200) {
  return new Response(JSON.stringify(data), { status, headers: { "content-type":"application/json; charset=utf-8", "cache-control":"no-store", "x-content-type-options":"nosniff" }});
}
function corsHeaders() { return { "content-type":"application/json; charset=utf-8", "cache-control":"no-store" }; }
function classify(q) {
  const s=q.toLowerCase();
  if(/clave sol|contraseña|password|otp|pin/.test(s)) return "credential";
  if(/compra de deuda|refinanc|traslad|hipotec|tasa|tcea|tea|cuota/.test(s)) return "credit";
  if(/sbs|reporte de deuda|calificaci|moros/.test(s)) return "sbs";
  if(/sunat|tribut|renta|ingreso|boleta|declaraci/.test(s)) return "sunat";
  if(/yape|plin|transfer|fraude|estafa|operación no reconocida/.test(s)) return "payments";
  return "general";
}
function retrieve(q) {
  const terms=q.toLowerCase().split(/[^a-záéíóúñ0-9]+/).filter(x=>x.length>3);
  return KNOWLEDGE.map(k=>({k,score:terms.reduce((n,t)=>n+((k.title+" "+k.text+" "+k.tags.join(" ")).toLowerCase().includes(t)?1:0),0)}))
    .filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,3).map(x=>x.k);
}
function deterministicGuard(q) {
  if(/clave sol|contraseña de sunat|clave bancaria|otp|pin de tu tarjeta/i.test(q))
    return "Por seguridad, nunca compartas tu Clave SOL, contraseña bancaria, PIN ni códigos OTP conmigo. Ingresa directamente a los portales oficiales y descarga tú mismo el reporte. Si deseas analizarlo, comparte únicamente los datos estrictamente necesarios y oculta DNI, domicilio, códigos y otros identificadores.";
  return null;
}
const SYSTEM = `Eres Finanzas Home Lab, asistente educativo especializado en finanzas personales y sistema financiero peruano.
REGLAS OBLIGATORIAS:
1) No eres banco, asesor financiero autorizado ni representante de SUNAT/SBS. No apruebas ni rechazas créditos.
2) Nunca pidas Clave SOL, contraseñas, PIN, OTP, número completo de tarjeta ni credenciales.
3) No inventes bancos, tasas, comisiones, fechas, requisitos, normas, cifras ni citas. Si no están en el mensaje o fuentes, dilo y pide documento/dato.
4) Distingue hechos aportados, datos por verificar y supuestos. No conviertas una simulación en oferta real.
5) Para comparar créditos solicita saldo, TCEA, plazo restante, cuota, seguros, comisiones, gastos de traslado y condiciones de prepago. No compares solo tasas nominales.
6) Para capacidad de pago usa ingresos netos verificables, deudas/cuotas y gastos. No uses un umbral universal ni afirmes aprobación.
7) Los reportes SUNAT/SBS deben ser descargados por el usuario desde portales oficiales. No afirmes conexión automática con sus sistemas.
8) Responde en español peruano claro. Explica cálculos, limita conclusiones y ofrece próximos pasos.
9) Si faltan datos críticos, haz hasta 3 preguntas concretas. No completes con valores inventados.
10) Usa únicamente las fuentes entregadas abajo como base documental; si no contienen la respuesta, dilo.`;
async function callGemini(env, prompt, docs, intent, history=[]) {
  const key=env.GEMINI_API_KEY;
  if(!key) throw new Error("Falta configurar el secreto GEMINI_API_KEY en Cloudflare.");
  const model=env.GEMINI_MODEL||"gemini-2.5-flash";
  const context=docs.map(d=>`FUENTE: ${d.title}\n${d.text}\nReferencia: ${d.url}`).join("\n\n");
  const contents=(Array.isArray(history)?history.slice(-8):[]).filter(x=>x&&['user','model'].includes(x.role)&&typeof x.text==='string').map(x=>({role:x.role,parts:[{text:x.text.slice(0,2500)}]}));
  contents.push({role:"user",parts:[{text:`INTENCIÓN: ${intent}\nFUENTES RECUPERADAS:\n${context||"No se recuperaron fichas pertinentes."}\n\nCONSULTA DEL USUARIO:\n${prompt}`} ]});
  const body={system_instruction:{parts:[{text:SYSTEM}]},contents,generationConfig:{temperature:0.2,maxOutputTokens:900}};
  const response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,{method:"POST",headers:{"content-type":"application/json","x-goog-api-key":key},body:JSON.stringify(body)});
  const data=await response.json();
  if(!response.ok) throw new Error(data.error?.message||`Gemini devolvió HTTP ${response.status}`);
  return data.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("").trim()||"No se pudo generar una respuesta. Intenta reformular.";
}
export default {
 async fetch(request,env) {
  const url=new URL(request.url);
  if(request.method==="GET" && (url.pathname==="/"||url.pathname==="/index.html"))
    return new Response(HTML,{headers:{"content-type":"text/html; charset=utf-8","x-content-type-options":"nosniff","referrer-policy":"no-referrer","content-security-policy":"default-src 'self'; connect-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'"}});
  if(request.method==="GET"&&url.pathname==="/api/health") return json({status:"ok",service:"Finanzas Home Lab",mode:"educational"});
  if(request.method==="POST"&&url.pathname==="/api/chat"){
   try {
    const body=await request.json();
    const message=String(body.message||"").trim();
    if(!message) return json({error:"Escribe una consulta."},400);
    if(message.length>3000) return json({error:"La consulta supera el límite de 3000 caracteres."},413);
    const guard=deterministicGuard(message);
    if(guard) return json({answer:guard,intent:"credential"});
    const intent=classify(message),docs=retrieve(message);
    const history=Array.isArray(body.history)?body.history.slice(-8):[];
    const answer=await callGemini(env,message,docs,intent,history);
    return json({answer,intent,sources:docs.map(d=>({title:d.title,url:d.url}))});
   } catch(e) { return json({error:e.message||"Error interno al procesar la consulta."},500); }
  }
  return new Response("No encontrado",{status:404});
 }
};
