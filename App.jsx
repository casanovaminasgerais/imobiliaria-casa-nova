import { useState, useEffect, useRef } from "react";

function LogoCasaNova({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Casa - telhado */}
      <path d="M24 6L44 22H40V42H8V22H4L24 6Z" fill="#C9A84C" opacity="0.15"/>
      <path d="M24 6L44 22H40V42H8V22H4L24 6Z" stroke="#C9A84C" strokeWidth="2.2" strokeLinejoin="round"/>
      {/* Porta */}
      <rect x="19" y="28" width="10" height="14" rx="5" fill="#C9A84C" opacity="0.7"/>
      {/* Janela esquerda */}
      <rect x="11" y="24" width="8" height="7" rx="1.5" stroke="#C9A84C" strokeWidth="1.5"/>
      <line x1="15" y1="24" x2="15" y2="31" stroke="#C9A84C" strokeWidth="1.2"/>
      {/* Janela direita */}
      <rect x="29" y="24" width="8" height="7" rx="1.5" stroke="#C9A84C" strokeWidth="1.5"/>
      <line x1="33" y1="24" x2="33" y2="31" stroke="#C9A84C" strokeWidth="1.2"/>
      {/* Chaminé / detalhe topo */}
      <rect x="29" y="8" width="4" height="8" rx="1" fill="#C9A84C" opacity="0.5"/>
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════
   TOKENS
═══════════════════════════════════════════════════════ */
const T = {
  paper: "#F9F7F4",
  navy: "#1B3A6B",
  navyMid: "#2E5FA3",
  navyLight: "#4A80C4",
  gold: "#C9A84C",
  goldLight: "#E8D28A",
  goldPale: "#FBF5E0",
  charcoal: "#1C1C1E",
  white: "#FFFFFF",
  g50: "#F4F6FB",
  g100: "#E8EDF6",
  g200: "#C8D3E8",
  g400: "#8FA3C0",
  g600: "#4B5E7A",
  green: "#15803D", greenBg: "#DCFCE7",
  amber: "#B45309", amberBg: "#FEF3C7",
  red: "#B91C1C", redBg: "#FEE2E2",
  slate: "#64748B", slateBg: "#F1F5F9",
};

const STATUS = {
  disponivel: { label: "Disponível",     color: T.green,  bg: T.greenBg },
  negociacao: { label: "Em Negociação",  color: T.amber,  bg: T.amberBg },
  vendido:    { label: "Vendido",         color: T.red,    bg: T.redBg   },
  suspenso:   { label: "Suspenso",        color: T.slate,  bg: T.slateBg },
};

const TIPO_ICON = { Casa: "🏠", Apartamento: "🏢", Terreno: "🏗️", Fazenda: "🌾" };

function fmtR$(v) {
  if (!v && v !== 0) return "—";
  return Number(v).toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
}
function fmtM2(v) { return v ? `${Number(v).toLocaleString("pt-BR")} m²` : null; }
function fmtData(d) {
  if (!d) return "";
  const [y, m, dia] = d.split("-");
  return `${dia}/${m}/${y}`;
}

/* ═══════════════════════════════════════════════════════
   CAMPOS DO FORMULÁRIO
═══════════════════════════════════════════════════════ */
const CAMPOS = [
  { key:"tipo",           label:"Tipo",                  type:"select", opts:["Casa","Apartamento","Terreno","Fazenda"], required:true },
  { key:"status",         label:"Status",                type:"select", opts:Object.keys(STATUS), required:true },
  { key:"ficha",          label:"Nº da Ficha",           type:"text",   required:true },
  { key:"data_captacao",  label:"Data de Captação",      type:"date" },
  { key:"proprietario",   label:"Proprietário",          type:"text",   required:true },
  { key:"cpf_cnpj",       label:"CPF / CNPJ",            type:"text" },
  { key:"telefone",       label:"Telefone / WhatsApp",   type:"text" },
  { key:"email",          label:"E-mail",                type:"email" },
  { key:"endereco",       label:"Endereço",              type:"text",   required:true, wide:true },
  { key:"numero",         label:"Número",                type:"text" },
  { key:"complemento",    label:"Complemento",           type:"text" },
  { key:"bairro",         label:"Bairro",                type:"text",   required:true },
  { key:"cidade",         label:"Cidade",                type:"text",   required:true },
  { key:"estado",         label:"Estado",                type:"text",   placeholder:"MG" },
  { key:"cep",            label:"CEP",                   type:"text" },
  { key:"matricula",      label:"Matrícula",             type:"text" },
  { key:"cartorio",       label:"Cartório",              type:"text",   wide:true },
  { key:"area_total",     label:"Área Total (m²)",       type:"number" },
  { key:"area_construida",label:"Área Construída (m²)",  type:"number" },
  { key:"quartos",        label:"Quartos",               type:"number" },
  { key:"suites",         label:"Suítes",                type:"number" },
  { key:"banheiros",      label:"Banheiros",             type:"number" },
  { key:"vagas",          label:"Vagas",                 type:"number" },
  { key:"preco_venda",    label:"Preço de Venda (R$)",   type:"number", required:true },
  { key:"preco_minimo",   label:"Preço Mínimo (R$)",     type:"number" },
  { key:"iptu",           label:"IPTU Anual (R$)",       type:"number" },
  { key:"comissao",       label:"Comissão (%)",          type:"number" },
  { key:"corretor",       label:"Corretor",              type:"text",   required:true },
  { key:"creci_corretor", label:"CRECI",                 type:"text" },
  { key:"imobiliaria",    label:"Imobiliária",           type:"text" },
  { key:"financiamento",  label:"Aceita Financiamento",  type:"select", opts:["Sim","Não","A consultar"] },
  { key:"fgts",           label:"Aceita FGTS",           type:"select", opts:["Sim","Não","A consultar"] },
  { key:"permuta",        label:"Aceita Permuta",        type:"select", opts:["Sim","Não","A consultar"] },
  { key:"situacao_doc",   label:"Situação Documental",   type:"select", opts:["Completa","Pendente","Em regularização"] },
  { key:"condominio_nome",label:"Condomínio",            type:"text" },
  { key:"condominio_taxa",label:"Taxa Condomínio (R$)",  type:"number" },
  { key:"destaque",       label:"Destacar na vitrine",   type:"select", opts:["Não","Sim"] },
  { key:"observacoes",    label:"Observações",           type:"textarea", wide:true },
];

/* ═══════════════════════════════════════════════════════
   STORAGE
═══════════════════════════════════════════════════════ */
async function loadDB() {
  try { const r = await window.storage.get("imov_db"); return r ? JSON.parse(r.value) : []; }
  catch { return []; }
}
async function saveDB(data) {
  try { await window.storage.set("imov_db", JSON.stringify(data)); } catch {}
}

/* ═══════════════════════════════════════════════════════
   COMPONENTES BASE
═══════════════════════════════════════════════════════ */
function Badge({ status }) {
  const s = STATUS[status] || STATUS.disponivel;
  return (
    <span style={{
      background: s.bg, color: s.color,
      fontSize: 10, fontWeight: 800, letterSpacing: .5,
      padding: "3px 9px", borderRadius: 20, textTransform: "uppercase"
    }}>{s.label}</span>
  );
}

function Toast({ msg, type, onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 2800); return () => clearTimeout(t); }, []);
  return (
    <div style={{
      position:"fixed", bottom:28, right:28, zIndex:9999,
      background: type === "ok" ? T.green : T.red,
      color: T.white, borderRadius:12, padding:"13px 22px",
      boxShadow:"0 8px 32px rgba(0,0,0,.25)", fontWeight:700, fontSize:13,
      animation:"toastIn .3s ease"
    }}>
      {type === "ok" ? "✅" : "⚠️"} {msg}
    </div>
  );
}

function Modal({ title, onClose, children, wide }) {
  return (
    <div style={{
      position:"fixed", inset:0, zIndex:2000,
      background:"rgba(10,20,50,.6)", backdropFilter:"blur(4px)",
      display:"flex", alignItems:"center", justifyContent:"center", padding:16
    }}>
      <div style={{
        background:T.white, borderRadius:18,
        width: wide ? "min(960px,97vw)" : "min(580px,97vw)",
        maxHeight:"93vh", overflow:"auto",
        boxShadow:"0 32px 80px rgba(0,0,0,.3)"
      }}>
        <div style={{
          background:`linear-gradient(135deg, ${T.navy}, ${T.navyMid})`,
          padding:"18px 26px", display:"flex",
          justifyContent:"space-between", alignItems:"center",
          borderRadius:"18px 18px 0 0", position:"sticky", top:0, zIndex:1
        }}>
          <span style={{ color:T.white, fontWeight:800, fontSize:16, fontFamily:"'Playfair Display', Georgia, serif" }}>{title}</span>
          <button onClick={onClose} style={{
            background:"rgba(255,255,255,.15)", border:"none",
            color:T.white, borderRadius:9, width:34, height:34,
            cursor:"pointer", fontSize:18
          }}>✕</button>
        </div>
        <div style={{ padding:"26px 30px" }}>{children}</div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   GALERIA DE FOTOS
═══════════════════════════════════════════════════════ */
function Galeria({ fotos, height = 240 }) {
  const [idx, setIdx] = useState(0);
  if (!fotos?.length) return (
    <div style={{
      height, background:`linear-gradient(135deg,${T.g100},${T.g200})`,
      display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
      color:T.g400, gap:8
    }}>
      <span style={{ fontSize:40 }}>📷</span>
      <span style={{ fontSize:12 }}>Sem fotos</span>
    </div>
  );
  return (
    <div style={{ position:"relative", height, overflow:"hidden", background:T.charcoal }}>
      <img src={fotos[idx]?.data} alt="" style={{ width:"100%", height:"100%", objectFit:"cover", transition:"opacity .3s" }} />
      {fotos.length > 1 && <>
        <button onClick={e=>{e.stopPropagation();setIdx(i=>(i-1+fotos.length)%fotos.length)}} style={{
          position:"absolute", left:10, top:"50%", transform:"translateY(-50%)",
          background:"rgba(0,0,0,.45)", border:"none", color:T.white,
          borderRadius:"50%", width:34, height:34, cursor:"pointer", fontSize:20, lineHeight:"34px"
        }}>‹</button>
        <button onClick={e=>{e.stopPropagation();setIdx(i=>(i+1)%fotos.length)}} style={{
          position:"absolute", right:10, top:"50%", transform:"translateY(-50%)",
          background:"rgba(0,0,0,.45)", border:"none", color:T.white,
          borderRadius:"50%", width:34, height:34, cursor:"pointer", fontSize:20, lineHeight:"34px"
        }}>›</button>
        <div style={{
          position:"absolute", bottom:10, left:"50%", transform:"translateX(-50%)",
          display:"flex", gap:5
        }}>
          {fotos.map((_,i)=>(
            <div key={i} onClick={e=>{e.stopPropagation();setIdx(i)}} style={{
              width:7, height:7, borderRadius:"50%", cursor:"pointer",
              background: i===idx ? T.gold : "rgba(255,255,255,.5)", transition:"background .2s"
            }}/>
          ))}
        </div>
        <div style={{
          position:"absolute", bottom:10, right:10,
          background:"rgba(0,0,0,.55)", color:T.white,
          fontSize:10, padding:"2px 8px", borderRadius:6
        }}>📷 {fotos.length}</div>
      </>}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   FORMULÁRIO
═══════════════════════════════════════════════════════ */
function FormImovel({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || { tipo:"Casa", status:"disponivel", destaque:"Não" });
  const [fotos, setFotos] = useState(initial?.fotos || []);
  const [errors, setErrors] = useState({});
  const fileRef = useRef();

  const set = (k,v) => setForm(f=>({...f,[k]:v}));

  const addFotos = e => {
    Array.from(e.target.files).forEach(f => {
      const r = new FileReader();
      r.onload = ev => setFotos(prev => [...prev, {
        id: Date.now()+Math.random(), name:f.name,
        data:ev.target.result, principal: prev.length===0
      }]);
      r.readAsDataURL(f);
    });
  };

  const submit = () => {
    const e = {};
    CAMPOS.filter(c=>c.required).forEach(c=>{ if(!form[c.key]) e[c.key]="Obrigatório"; });
    if(Object.keys(e).length){ setErrors(e); return; }
    onSave({ ...form, fotos, id: initial?.id || Date.now() });
  };

  const inp = k => ({
    width:"100%", padding:"9px 12px", borderRadius:9,
    border:`1.5px solid ${errors[k]?T.red:T.g200}`,
    fontSize:13, color:T.charcoal, background:T.white,
    outline:"none", boxSizing:"border-box", fontFamily:"inherit"
  });

  const secLabel = txt => (
    <div style={{
      gridColumn:"1/-1", fontFamily:"'Playfair Display',Georgia,serif",
      fontSize:14, fontWeight:700, color:T.navy,
      borderBottom:`2px solid ${T.gold}`, paddingBottom:6, marginTop:8
    }}>{txt}</div>
  );

  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"12px 20px" }}>
        {secLabel("📋 Identificação")}
        {CAMPOS.slice(0,8).map(c=>(
          <div key={c.key} style={{ gridColumn: c.wide?"1/-1":undefined }}>
            <label style={{ fontSize:11, fontWeight:700, color:T.navy, display:"block", marginBottom:4 }}>
              {c.label}{c.required&&<span style={{color:T.red}}> *</span>}
            </label>
            {c.type==="select"?(
              <select value={form[c.key]||""} onChange={e=>set(c.key,e.target.value)} style={inp(c.key)}>
                <option value="">Selecione...</option>
                {c.opts.map(o=><option key={o} value={o}>{c.key==="status"?STATUS[o]?.label:o}</option>)}
              </select>
            ):(
              <input type={c.type} value={form[c.key]||""} placeholder={c.placeholder||""}
                onChange={e=>set(c.key,e.target.value)} style={inp(c.key)}/>
            )}
            {errors[c.key]&&<span style={{fontSize:10,color:T.red}}>{errors[c.key]}</span>}
          </div>
        ))}

        {secLabel("📍 Localização")}
        {CAMPOS.slice(8,17).map(c=>(
          <div key={c.key} style={{ gridColumn: c.wide?"1/-1":undefined }}>
            <label style={{ fontSize:11, fontWeight:700, color:T.navy, display:"block", marginBottom:4 }}>
              {c.label}{c.required&&<span style={{color:T.red}}> *</span>}
            </label>
            <input type={c.type} value={form[c.key]||""} placeholder={c.placeholder||""}
              onChange={e=>set(c.key,e.target.value)} style={inp(c.key)}/>
            {errors[c.key]&&<span style={{fontSize:10,color:T.red}}>{errors[c.key]}</span>}
          </div>
        ))}

        {secLabel("🏗️ Características")}
        {CAMPOS.slice(17,26).map(c=>(
          <div key={c.key} style={{ gridColumn: c.wide?"1/-1":undefined }}>
            <label style={{ fontSize:11, fontWeight:700, color:T.navy, display:"block", marginBottom:4 }}>
              {c.label}{c.required&&<span style={{color:T.red}}> *</span>}
            </label>
            {c.type==="select"?(
              <select value={form[c.key]||""} onChange={e=>set(c.key,e.target.value)} style={inp(c.key)}>
                <option value="">Selecione...</option>
                {c.opts.map(o=><option key={o} value={o}>{c.key==="status"?STATUS[o]?.label:o}</option>)}
              </select>
            ):(
              <input type={c.type} value={form[c.key]||""} onChange={e=>set(c.key,e.target.value)} style={inp(c.key)}/>
            )}
            {errors[c.key]&&<span style={{fontSize:10,color:T.red}}>{errors[c.key]}</span>}
          </div>
        ))}

        {secLabel("💰 Financeiro & Negociação")}
        {CAMPOS.slice(26,36).map(c=>(
          <div key={c.key} style={{ gridColumn: c.wide?"1/-1":undefined }}>
            <label style={{ fontSize:11, fontWeight:700, color:T.navy, display:"block", marginBottom:4 }}>
              {c.label}{c.required&&<span style={{color:T.red}}> *</span>}
            </label>
            {c.type==="select"?(
              <select value={form[c.key]||""} onChange={e=>set(c.key,e.target.value)} style={inp(c.key)}>
                <option value="">Selecione...</option>
                {c.opts.map(o=><option key={o} value={o}>{c.key==="status"?STATUS[o]?.label:o}</option>)}
              </select>
            ):(
              <input type={c.type} value={form[c.key]||""} onChange={e=>set(c.key,e.target.value)} style={inp(c.key)}/>
            )}
            {errors[c.key]&&<span style={{fontSize:10,color:T.red}}>{errors[c.key]}</span>}
          </div>
        ))}

        {secLabel("📝 Observações & Vitrine")}
        {CAMPOS.slice(36).map(c=>(
          <div key={c.key} style={{ gridColumn: c.wide?"1/-1":undefined }}>
            <label style={{ fontSize:11, fontWeight:700, color:T.navy, display:"block", marginBottom:4 }}>
              {c.label}
            </label>
            {c.type==="textarea"?(
              <textarea rows={3} value={form[c.key]||""} onChange={e=>set(c.key,e.target.value)}
                style={{...inp(c.key), resize:"vertical"}}/>
            ):c.type==="select"?(
              <select value={form[c.key]||""} onChange={e=>set(c.key,e.target.value)} style={inp(c.key)}>
                <option value="">Selecione...</option>
                {c.opts.map(o=><option key={o} value={o}>{o}</option>)}
              </select>
            ):(
              <input type={c.type} value={form[c.key]||""} onChange={e=>set(c.key,e.target.value)} style={inp(c.key)}/>
            )}
          </div>
        ))}
      </div>

      {/* FOTOS */}
      <div style={{ marginTop:24, borderTop:`2px solid ${T.g100}`, paddingTop:20 }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
          <span style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:700, color:T.navy, fontSize:15 }}>
            📷 Fotos do Imóvel
          </span>
          <button onClick={()=>fileRef.current.click()} style={{
            background:`linear-gradient(135deg,${T.navy},${T.navyMid})`,
            color:T.white, border:"none", borderRadius:9,
            padding:"8px 18px", cursor:"pointer", fontSize:12, fontWeight:700
          }}>+ Adicionar</button>
          <input ref={fileRef} type="file" accept="image/*" multiple style={{display:"none"}} onChange={addFotos}/>
        </div>
        {fotos.length===0?(
          <div onClick={()=>fileRef.current.click()} style={{
            border:`2px dashed ${T.g200}`, borderRadius:12, padding:30,
            textAlign:"center", cursor:"pointer", color:T.g400, background:T.g50
          }}>
            <div style={{fontSize:36,marginBottom:8}}>🖼️</div>
            <div style={{fontSize:13}}>Clique para adicionar fotos</div>
            <div style={{fontSize:11,marginTop:4}}>A primeira foto vira a capa do imóvel</div>
          </div>
        ):(
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))", gap:10 }}>
            {fotos.map(f=>(
              <div key={f.id} style={{
                borderRadius:10, overflow:"hidden", position:"relative",
                border: f.principal?`3px solid ${T.gold}`:`2px solid ${T.g200}`
              }}>
                <img src={f.data} alt={f.name} style={{width:"100%",height:95,objectFit:"cover",display:"block"}}/>
                <div style={{
                  position:"absolute", inset:0, background:"linear-gradient(to top,rgba(0,0,0,.7) 40%,transparent)",
                  display:"flex", flexDirection:"column", justifyContent:"flex-end", padding:7, gap:4
                }}>
                  {f.principal&&<span style={{background:T.gold,color:T.navy,borderRadius:4,fontSize:9,fontWeight:800,padding:"2px 6px",alignSelf:"flex-start"}}>⭐ CAPA</span>}
                  <div style={{display:"flex",gap:4}}>
                    {!f.principal&&<button onClick={()=>setFotos(p=>p.map(x=>({...x,principal:x.id===f.id})))} style={{flex:1,background:"rgba(255,255,255,.85)",border:"none",borderRadius:5,fontSize:9,cursor:"pointer",fontWeight:700,color:T.navy}}>Destacar</button>}
                    <button onClick={()=>setFotos(p=>{const n=p.filter(x=>x.id!==f.id);if(n.length&&!n.some(x=>x.principal))n[0].principal=true;return n;})} style={{background:"rgba(185,28,28,.85)",border:"none",borderRadius:5,fontSize:9,cursor:"pointer",padding:"3px 8px",color:T.white,fontWeight:700}}>✕</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ display:"flex", gap:12, marginTop:28, justifyContent:"flex-end" }}>
        <button onClick={onCancel} style={{
          padding:"10px 24px", borderRadius:9, border:`1.5px solid ${T.g200}`,
          background:T.white, cursor:"pointer", color:T.g600, fontSize:13, fontWeight:600
        }}>Cancelar</button>
        <button onClick={submit} style={{
          padding:"10px 28px", borderRadius:9, border:"none",
          background:`linear-gradient(135deg,${T.navy},${T.navyMid})`,
          color:T.white, cursor:"pointer", fontSize:13, fontWeight:800,
          boxShadow:`0 4px 18px ${T.navy}55`
        }}>💾 Salvar Ficha</button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   CARD VITRINE
═══════════════════════════════════════════════════════ */
function CardVitrine({ im, onClick }) {
  const st = STATUS[im.status]||STATUS.disponivel;
  return (
    <div onClick={onClick} style={{
      background:T.white, borderRadius:16, overflow:"hidden",
      cursor:"pointer", transition:"all .25s",
      boxShadow:"0 2px 16px rgba(27,58,107,.08)",
      border:`1px solid ${T.g100}`,
      display:"flex", flexDirection:"column"
    }}
      onMouseEnter={e=>{ e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow=`0 12px 36px rgba(27,58,107,.18)`; }}
      onMouseLeave={e=>{ e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow="0 2px 16px rgba(27,58,107,.08)"; }}
    >
      <div style={{ position:"relative" }}>
        <Galeria fotos={im.fotos} height={210}/>
        <div style={{ position:"absolute", top:12, left:12, right:12, display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <span style={{
            background:`${T.navy}EE`, color:T.white,
            fontSize:11, fontWeight:700, padding:"4px 10px", borderRadius:7
          }}>{TIPO_ICON[im.tipo]} {im.tipo}</span>
          <Badge status={im.status}/>
        </div>
        {im.destaque==="Sim"&&(
          <div style={{
            position:"absolute", top:0, right:0,
            background:`linear-gradient(135deg,${T.gold},${T.goldLight})`,
            color:T.navy, fontSize:9, fontWeight:800, padding:"4px 10px",
            borderRadius:"0 16px 0 10px", letterSpacing:.5
          }}>⭐ DESTAQUE</div>
        )}
      </div>
      <div style={{ padding:"16px 18px", flex:1, display:"flex", flexDirection:"column", gap:6 }}>
        <div style={{ fontSize:10, color:T.g400, fontWeight:700, letterSpacing:.5 }}>FICHA #{im.ficha}</div>
        <div style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:700, fontSize:17, color:T.charcoal, lineHeight:1.25 }}>
          {im.bairro&&`${im.bairro}, `}{im.cidade}
        </div>
        <div style={{ fontSize:12, color:T.g600 }}>
          {im.endereco}{im.numero?`, ${im.numero}`:""}
        </div>
        <div style={{ display:"flex", flexWrap:"wrap", gap:10, marginTop:4 }}>
          {im.area_total&&<Pill icon="📐" text={fmtM2(im.area_total)}/>}
          {im.quartos&&<Pill icon="🛏" text={`${im.quartos} qtos`}/>}
          {im.banheiros&&<Pill icon="🚿" text={`${im.banheiros} ban`}/>}
          {im.vagas&&<Pill icon="🚗" text={`${im.vagas} vaga${im.vagas>1?"s":""}`}/>}
        </div>
        <div style={{ marginTop:"auto", paddingTop:10, borderTop:`1px solid ${T.g100}` }}>
          <div style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:800, fontSize:22, color:T.navy }}>
            {fmtR$(im.preco_venda)}
          </div>
          {im.condominio_taxa&&<div style={{fontSize:11,color:T.g400}}>+ Cond. {fmtR$(im.condominio_taxa)}/mês</div>}
        </div>
      </div>
    </div>
  );
}

function Pill({ icon, text }) {
  return <span style={{ fontSize:11, color:T.g600, display:"flex", alignItems:"center", gap:3 }}>{icon} {text}</span>;
}

/* ═══════════════════════════════════════════════════════
   DETALHE DO IMÓVEL (VITRINE)
═══════════════════════════════════════════════════════ */
function DetalheImovel({ im, onClose }) {
  const st = STATUS[im.status]||STATUS.disponivel;
  const Row = ({label,val})=> val ? (
    <div style={{ display:"flex", gap:8, padding:"8px 0", borderBottom:`1px solid ${T.g100}` }}>
      <span style={{ fontSize:12, color:T.g400, fontWeight:700, minWidth:170, flexShrink:0 }}>{label}</span>
      <span style={{ fontSize:12, color:T.charcoal }}>{val}</span>
    </div>
  ):null;

  return (
    <Modal title={`${TIPO_ICON[im.tipo]} ${im.bairro||im.cidade} — ${im.tipo}`} onClose={onClose} wide>
      <Galeria fotos={im.fotos} height={340}/>
      {im.fotos?.length>1&&(
        <div style={{ display:"flex", gap:6, marginTop:8, overflowX:"auto" }}>
          {im.fotos.map((f,i)=>(
            <img key={i} src={f.data} alt="" style={{width:72,height:52,objectFit:"cover",borderRadius:7,flexShrink:0,border:`2px solid ${T.g200}`}}/>
          ))}
        </div>
      )}

      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginTop:20, marginBottom:16, flexWrap:"wrap", gap:12 }}>
        <div>
          <div style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:800, fontSize:26, color:T.charcoal }}>
            {im.bairro&&`${im.bairro}, `}{im.cidade}{im.estado&&`/${im.estado}`}
          </div>
          <div style={{ fontSize:13, color:T.g600, marginTop:4 }}>
            {im.endereco}{im.numero?`, ${im.numero}`:""}
            {im.complemento?` — ${im.complemento}`:""}
          </div>
          <div style={{ marginTop:8, display:"flex", gap:8, flexWrap:"wrap" }}>
            <Badge status={im.status}/>
            {im.destaque==="Sim"&&<span style={{background:T.goldPale,color:T.gold,fontSize:11,fontWeight:800,padding:"3px 10px",borderRadius:20}}>⭐ Destaque</span>}
          </div>
        </div>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:800, fontSize:32, color:T.navy }}>{fmtR$(im.preco_venda)}</div>
          {im.preco_minimo&&<div style={{fontSize:12,color:T.g400}}>Mínimo negociável: {fmtR$(im.preco_minimo)}</div>}
          {im.iptu&&<div style={{fontSize:12,color:T.g400}}>IPTU: {fmtR$(im.iptu)}/ano</div>}
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0 36px" }}>
        <div>
          <Sec title="Características"/>
          <Row label="Área Total" val={fmtM2(im.area_total)}/>
          <Row label="Área Construída" val={fmtM2(im.area_construida)}/>
          <Row label="Quartos" val={im.quartos}/>
          <Row label="Suítes" val={im.suites}/>
          <Row label="Banheiros" val={im.banheiros}/>
          <Row label="Vagas de Garagem" val={im.vagas}/>
          <Row label="Condomínio" val={im.condominio_nome}/>
          <Row label="Taxa de Condomínio" val={im.condominio_taxa?fmtR$(im.condominio_taxa):null}/>

          <Sec title="Documentação"/>
          <Row label="Matrícula" val={im.matricula}/>
          <Row label="Cartório" val={im.cartorio}/>
          <Row label="Situação Documental" val={im.situacao_doc}/>
          <Row label="Data de Captação" val={fmtData(im.data_captacao)}/>
        </div>
        <div>
          <Sec title="Negociação"/>
          <Row label="Financiamento" val={im.financiamento}/>
          <Row label="FGTS" val={im.fgts}/>
          <Row label="Permuta" val={im.permuta}/>
          <Row label="Comissão" val={im.comissao?`${im.comissao}%`:null}/>

          <Sec title="Contato do Corretor"/>
          <Row label="Corretor" val={im.corretor}/>
          <Row label="CRECI" val={im.creci_corretor}/>
          <Row label="Imobiliária" val={im.imobiliaria}/>
          <Row label="Telefone" val={im.telefone}/>
          <Row label="E-mail" val={im.email}/>
        </div>
      </div>

      {im.observacoes&&(
        <div style={{ marginTop:18, padding:16, background:T.goldPale, borderRadius:12, borderLeft:`4px solid ${T.gold}` }}>
          <div style={{ fontSize:11, fontWeight:800, color:T.navy, marginBottom:6, textTransform:"uppercase", letterSpacing:.5 }}>Observações</div>
          <div style={{ fontSize:13, color:T.g600, lineHeight:1.7 }}>{im.observacoes}</div>
        </div>
      )}

      <div style={{ marginTop:22, textAlign:"center" }}>
        <button onClick={onClose} style={{
          padding:"11px 32px", borderRadius:10, border:`1.5px solid ${T.g200}`,
          background:T.white, cursor:"pointer", color:T.g600, fontSize:13, fontWeight:600
        }}>Fechar</button>
      </div>
    </Modal>
  );
}

function Sec({ title }) {
  return <div style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:700, fontSize:13, color:T.navy, marginTop:16, marginBottom:4, paddingBottom:4, borderBottom:`2px solid ${T.gold}` }}>{title}</div>;
}

/* ═══════════════════════════════════════════════════════
   PAINEL ADMIN — CARD
═══════════════════════════════════════════════════════ */
function CardAdmin({ im, onEdit, onDelete, onView }) {
  const fotoCapa = im.fotos?.find(f=>f.principal)||im.fotos?.[0];
  return (
    <div style={{
      background:T.white, borderRadius:14, overflow:"hidden",
      border:`1px solid ${T.g100}`, boxShadow:"0 1px 8px rgba(27,58,107,.07)",
      display:"flex", flexDirection:"column", transition:"box-shadow .2s"
    }}
      onMouseEnter={e=>e.currentTarget.style.boxShadow="0 6px 24px rgba(27,58,107,.14)"}
      onMouseLeave={e=>e.currentTarget.style.boxShadow="0 1px 8px rgba(27,58,107,.07)"}
    >
      <div style={{ position:"relative", height:150 }}>
        {fotoCapa?(
          <img src={fotoCapa.data} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
        ):(
          <div style={{width:"100%",height:"100%",background:`linear-gradient(135deg,${T.g100},${T.g200})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:36}}>{TIPO_ICON[im.tipo]||"🏠"}</div>
        )}
        <div style={{ position:"absolute", top:8, left:8, right:8, display:"flex", justifyContent:"space-between" }}>
          <span style={{background:`${T.navy}EE`,color:T.white,fontSize:10,fontWeight:700,padding:"3px 8px",borderRadius:6}}>{TIPO_ICON[im.tipo]} {im.tipo}</span>
          <Badge status={im.status}/>
        </div>
        {im.destaque==="Sim"&&<div style={{position:"absolute",bottom:8,left:8,background:T.gold,color:T.navy,fontSize:9,fontWeight:800,padding:"2px 8px",borderRadius:5}}>⭐ DESTAQUE</div>}
      </div>
      <div style={{ padding:"12px 14px", flex:1 }}>
        <div style={{ fontSize:10, color:T.g400, fontWeight:700 }}>#{im.ficha}</div>
        <div style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:700, fontSize:14, color:T.charcoal, marginTop:2, lineHeight:1.3 }}>
          {im.bairro&&`${im.bairro}, `}{im.cidade}
        </div>
        <div style={{ fontSize:11, color:T.g600, marginTop:2 }}>
          {im.endereco}{im.numero?`, ${im.numero}`:""}
        </div>
        <div style={{ fontWeight:800, fontSize:16, color:T.navy, marginTop:8 }}>{fmtR$(im.preco_venda)}</div>
        <div style={{ fontSize:10, color:T.g400, marginTop:4 }}>
          {im.corretor}{im.creci_corretor?` · CRECI ${im.creci_corretor}`:""}{im.data_captacao?` · ${fmtData(im.data_captacao)}`:""}
        </div>
      </div>
      <div style={{ display:"flex", borderTop:`1px solid ${T.g100}` }}>
        {[
          { l:"👁 Ver",    fn:onView,   flex:1,     bg:T.g50,           color:T.navy },
          { l:"✏️ Editar", fn:onEdit,   flex:1,     bg:`${T.navy}0E`,   color:T.navy },
          { l:"🗑",        fn:onDelete, flex:"0 0 44px", bg:`${T.red}0E`, color:T.red },
        ].map((b,i)=>(
          <button key={i} onClick={b.fn} style={{
            flex:b.flex, padding:"10px 0", border:"none", background:b.bg,
            color:b.color, cursor:"pointer", fontSize:12, fontWeight:700,
            borderRight:i<2?`1px solid ${T.g100}`:"none"
          }}>{b.l}</button>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   VITRINE PÚBLICA
═══════════════════════════════════════════════════════ */
function Vitrine({ imoveis, onBack }) {
  const [busca,   setBusca]   = useState("");
  const [tipo,    setTipo]    = useState("Todos");
  const [status,  setStatus]  = useState("disponivel");
  const [faixaMin,setFaixaMin]= useState("");
  const [faixaMax,setFaixaMax]= useState("");
  const [detalhe, setDetalhe] = useState(null);
  const [ordem,   setOrdem]   = useState("recente");

  const publicos = imoveis.filter(im => im.status !== "suspenso");

  const filtrados = publicos.filter(im=>{
    const txt = busca.toLowerCase();
    const mB = !busca||[im.ficha,im.bairro,im.cidade,im.endereco,im.tipo].some(v=>v?.toLowerCase().includes(txt));
    const mT = tipo==="Todos"||im.tipo===tipo;
    const mS = !status||im.status===status;
    const p  = Number(im.preco_venda)||0;
    const mMin = !faixaMin||p>=(Number(faixaMin)*1000);
    const mMax = !faixaMax||p<=(Number(faixaMax)*1000);
    return mB&&mT&&mS&&mMin&&mMax;
  }).sort((a,b)=>{
    if(ordem==="menor") return (Number(a.preco_venda)||0)-(Number(b.preco_venda)||0);
    if(ordem==="maior") return (Number(b.preco_venda)||0)-(Number(a.preco_venda)||0);
    return b.id-a.id;
  });

  const destaques = filtrados.filter(i=>i.destaque==="Sim");
  const demais    = filtrados.filter(i=>i.destaque!=="Sim");

  const selInp = { padding:"9px 12px", borderRadius:9, border:`1.5px solid ${T.g200}`, fontSize:13, color:T.charcoal, background:T.white, cursor:"pointer", fontFamily:"inherit", outline:"none" };

  return (
    <div style={{ minHeight:"100vh", background:T.paper, fontFamily:"'Inter',system-ui,sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet"/>

      {/* NAV */}
      <nav style={{
        background:`linear-gradient(135deg,${T.navy},${T.navyMid})`,
        padding:"0 32px", position:"sticky", top:0, zIndex:200,
        boxShadow:`0 4px 24px ${T.navy}44`
      }}>
        <div style={{ maxWidth:1280, margin:"0 auto", height:64, display:"flex", alignItems:"center", gap:16 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <LogoCasaNova size={42}/>
            <div>
              <div style={{ color:T.white, fontFamily:"'Playfair Display',Georgia,serif", fontWeight:800, fontSize:16 }}>Imobiliária Casa Nova</div>
              <div style={{ color:T.goldLight, fontSize:10, fontWeight:600 }}>CRECI-MG • Do sonho às escrituras.</div>
            </div>
          </div>
          <div style={{ flex:1 }}/>
          <button onClick={onBack} style={{
            background:"rgba(255,255,255,.12)", color:T.white, border:"1px solid rgba(255,255,255,.25)",
            borderRadius:9, padding:"8px 18px", cursor:"pointer", fontSize:12, fontWeight:700
          }}>🔒 Área do Corretor</button>
        </div>
      </nav>

      {/* HERO */}
      <div style={{
        background:`linear-gradient(160deg,${T.navy} 0%,${T.navyMid} 60%,${T.navyLight} 100%)`,
        padding:"64px 32px 80px", textAlign:"center", position:"relative", overflow:"hidden"
      }}>
        {/* decorativo MG */}
        <svg viewBox="0 0 400 300" style={{ position:"absolute", right:"-60px", top:"-40px", width:360, opacity:.06, pointerEvents:"none" }}>
          <path fill={T.white} d="M200,30 L320,90 L380,200 L300,270 L200,250 L100,270 L20,200 L80,90 Z"/>
          <text x="160" y="170" fill={T.white} fontSize="80" fontWeight="900" opacity=".4">MG</text>
        </svg>
        <div style={{ position:"relative", zIndex:1 }}>
          <div style={{ fontSize:12, fontWeight:700, color:T.goldLight, letterSpacing:3, textTransform:"uppercase", marginBottom:12 }}>CRECI-MG • Imobiliária Casa Nova</div>
          <h1 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:"clamp(28px,5vw,52px)", color:T.white, margin:"0 0 12px", fontWeight:800, lineHeight:1.15 }}>
            Do sonho às escrituras.<br/><span style={{fontSize:"clamp(18px,3vw,28px)", fontWeight:400, opacity:.85}}>Encontre seu imóvel ideal em Minas Gerais</span>
          </h1>
          <p style={{ color:T.goldLight, fontSize:16, margin:"0 0 36px", fontWeight:400 }}>
            {publicos.length} {publicos.length===1?"imóvel disponível":"imóveis disponíveis"} • Casas, Apartamentos, Terrenos e Fazendas
          </p>
          {/* BARRA DE BUSCA HERO */}
          <div style={{ display:"flex", maxWidth:720, margin:"0 auto", gap:0, background:T.white, borderRadius:14, overflow:"hidden", boxShadow:`0 8px 32px rgba(0,0,0,.25)` }}>
            <input placeholder="🔍  Buscar por bairro, cidade ou tipo..." value={busca} onChange={e=>setBusca(e.target.value)}
              style={{ flex:1, padding:"16px 20px", border:"none", fontSize:14, outline:"none", fontFamily:"inherit", color:T.charcoal }}/>
            <select value={tipo} onChange={e=>setTipo(e.target.value)}
              style={{ padding:"0 16px", border:"none", borderLeft:`1px solid ${T.g100}`, fontSize:13, color:T.charcoal, cursor:"pointer", background:T.white, fontFamily:"inherit", outline:"none" }}>
              <option>Todos</option>
              {["Casa","Apartamento","Terreno","Fazenda"].map(t=><option key={t}>{t}</option>)}
            </select>
            <button style={{
              background:`linear-gradient(135deg,${T.gold},#D4B44E)`,
              color:T.navy, border:"none", padding:"0 28px",
              fontSize:13, fontWeight:800, cursor:"pointer"
            }}>Buscar</button>
          </div>
        </div>
      </div>

      {/* FILTROS SECUNDÁRIOS */}
      <div style={{ background:T.white, borderBottom:`1px solid ${T.g100}`, padding:"14px 32px" }}>
        <div style={{ maxWidth:1280, margin:"0 auto", display:"flex", gap:12, flexWrap:"wrap", alignItems:"center" }}>
          <select value={status} onChange={e=>setStatus(e.target.value)} style={selInp}>
            <option value="">Qualquer status</option>
            {Object.entries(STATUS).filter(([k])=>k!=="suspenso").map(([k,v])=><option key={k} value={k}>{v.label}</option>)}
          </select>
          <div style={{ display:"flex", alignItems:"center", gap:6 }}>
            <input type="number" placeholder="Preço mín. (mil)" value={faixaMin} onChange={e=>setFaixaMin(e.target.value)}
              style={{...selInp, width:150}} />
            <span style={{color:T.g400,fontSize:13}}>até</span>
            <input type="number" placeholder="Preço máx. (mil)" value={faixaMax} onChange={e=>setFaixaMax(e.target.value)}
              style={{...selInp, width:160}} />
          </div>
          <select value={ordem} onChange={e=>setOrdem(e.target.value)} style={selInp}>
            <option value="recente">Mais recentes</option>
            <option value="menor">Menor preço</option>
            <option value="maior">Maior preço</option>
          </select>
          <span style={{ fontSize:12, color:T.g400, marginLeft:"auto" }}>
            {filtrados.length} resultado{filtrados.length!==1?"s":""}
          </span>
        </div>
      </div>

      {/* CONTEÚDO */}
      <div style={{ maxWidth:1280, margin:"0 auto", padding:"40px 24px" }}>
        {/* DESTAQUES */}
        {destaques.length>0&&(
          <div style={{ marginBottom:48 }}>
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:20 }}>
              <div style={{ width:4, height:28, background:`linear-gradient(to bottom,${T.gold},${T.goldLight})`, borderRadius:2 }}/>
              <h2 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:22, color:T.charcoal, margin:0, fontWeight:800 }}>⭐ Imóveis em Destaque</h2>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:20 }}>
              {destaques.map(im=><CardVitrine key={im.id} im={im} onClick={()=>setDetalhe(im)}/>)}
            </div>
          </div>
        )}

        {/* TODOS */}
        {demais.length>0&&(
          <div>
            {destaques.length>0&&(
              <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:20 }}>
                <div style={{ width:4, height:28, background:`linear-gradient(to bottom,${T.navy},${T.navyLight})`, borderRadius:2 }}/>
                <h2 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:22, color:T.charcoal, margin:0, fontWeight:800 }}>Todos os Imóveis</h2>
              </div>
            )}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:20 }}>
              {demais.map(im=><CardVitrine key={im.id} im={im} onClick={()=>setDetalhe(im)}/>)}
            </div>
          </div>
        )}

        {filtrados.length===0&&(
          <div style={{ textAlign:"center", padding:"80px 20px" }}>
            <div style={{ fontSize:60, marginBottom:16 }}>🏡</div>
            <h2 style={{ fontFamily:"'Playfair Display',Georgia,serif", color:T.charcoal, marginBottom:8 }}>Nenhum imóvel encontrado</h2>
            <p style={{ color:T.g400, fontSize:14 }}>Tente ajustar os filtros ou a busca</p>
          </div>
        )}
      </div>

      {/* RODAPÉ */}
      <footer style={{ background:T.charcoal, color:T.g400, padding:"32px", textAlign:"center", fontSize:12, marginTop:40 }}>
        <LogoCasaNova size={36}/>
        <div style={{ fontFamily:"'Playfair Display',Georgia,serif", color:T.white, fontSize:18, margin:"8px 0 4px" }}>Imobiliária Casa Nova</div>
        <div style={{ color:T.goldLight, fontStyle:"italic", fontSize:13, marginBottom:8 }}>Do sonho às escrituras.</div>
        <div>CRECI-MG • Conselho Regional de Corretores de Imóveis de Minas Gerais</div>
        <div style={{ marginTop:6 }}>Lei 6.530/78 • Decreto 81.871/78 • www.crecimg.gov.br</div>
      </footer>

      {detalhe&&<DetalheImovel im={detalhe} onClose={()=>setDetalhe(null)}/>}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   PAINEL ADMIN
═══════════════════════════════════════════════════════ */
function PainelAdmin({ imoveis, onAdd, onEdit, onDelete, onGoVitrine }) {
  const [busca,      setBusca]      = useState("");
  const [filtroTipo, setFiltroTipo] = useState("Todos");
  const [filtroSt,   setFiltroSt]   = useState("Todos");
  const [viewModal,  setViewModal]  = useState(null);

  const filtrados = imoveis.filter(im=>{
    const txt = busca.toLowerCase();
    const mB = !busca||[im.ficha,im.proprietario,im.endereco,im.bairro,im.cidade,im.corretor].some(v=>v?.toLowerCase().includes(txt));
    const mT = filtroTipo==="Todos"||im.tipo===filtroTipo;
    const mS = filtroSt==="Todos"||im.status===filtroSt;
    return mB&&mT&&mS;
  });

  const total    = imoveis.length;
  const disp     = imoveis.filter(i=>i.status==="disponivel").length;
  const vendidos = imoveis.filter(i=>i.status==="vendido").length;
  const negoc    = imoveis.filter(i=>i.status==="negociacao").length;
  const vgv      = imoveis.reduce((s,i)=>s+(Number(i.preco_venda)||0),0);

  const selInp = { padding:"9px 12px", borderRadius:9, border:`1.5px solid ${T.g200}`, fontSize:13, color:T.charcoal, background:T.white, cursor:"pointer", fontFamily:"inherit", outline:"none" };

  return (
    <div style={{ minHeight:"100vh", background:T.g50, fontFamily:"'Inter',system-ui,sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet"/>

      {/* TOPBAR */}
      <div style={{
        background:`linear-gradient(135deg,${T.navy},${T.navyMid})`,
        padding:"0 28px", position:"sticky", top:0, zIndex:200,
        boxShadow:`0 4px 20px ${T.navy}44`
      }}>
        <div style={{ maxWidth:1320, margin:"0 auto", height:62, display:"flex", alignItems:"center", gap:14 }}>
          <LogoCasaNova size={38}/>
          <div>
            <div style={{ color:T.white, fontFamily:"'Playfair Display',Georgia,serif", fontWeight:800, fontSize:15 }}>Casa Nova · Painel</div>
            <div style={{ color:T.goldLight, fontSize:10, fontWeight:600 }}>CRECI-MG • Gestão de Fichas</div>
          </div>
          <div style={{ flex:1 }}/>
          <button onClick={onGoVitrine} style={{
            background:"rgba(255,255,255,.12)", color:T.white, border:"1px solid rgba(255,255,255,.25)",
            borderRadius:9, padding:"8px 18px", cursor:"pointer", fontSize:12, fontWeight:700
          }}>🌐 Ver Vitrine</button>
          <button onClick={onAdd} style={{
            background:`linear-gradient(135deg,${T.gold},#D4B44E)`,
            color:T.navy, border:"none", borderRadius:9,
            padding:"9px 20px", cursor:"pointer", fontWeight:800, fontSize:13
          }}>+ Nova Ficha</button>
        </div>
      </div>

      <div style={{ maxWidth:1320, margin:"0 auto", padding:"24px 20px" }}>
        {/* STATS */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:14, marginBottom:24 }}>
          {[
            { l:"Total de Fichas",   v:total,          icon:"📋", color:T.navy },
            { l:"Disponíveis",       v:disp,           icon:"✅", color:T.green },
            { l:"Em Negociação",     v:negoc,          icon:"🤝", color:T.amber },
            { l:"Vendidos",          v:vendidos,       icon:"🏆", color:T.red },
            { l:"VGV Total",         v:fmtR$(vgv),     icon:"💰", color:T.gold, sm:true },
          ].map((s,i)=>(
            <div key={i} style={{ background:T.white, borderRadius:13, padding:"16px 18px", border:`1px solid ${T.g100}`, boxShadow:"0 1px 6px rgba(0,0,0,.05)" }}>
              <div style={{ fontSize:20 }}>{s.icon}</div>
              <div style={{ fontWeight:800, fontSize:s.sm?15:26, color:s.color, marginTop:4 }}>{s.v}</div>
              <div style={{ fontSize:11, color:T.g400, fontWeight:600, marginTop:2 }}>{s.l}</div>
            </div>
          ))}
        </div>

        {/* FILTROS */}
        <div style={{ background:T.white, borderRadius:13, padding:"14px 18px", border:`1px solid ${T.g100}`, marginBottom:20, display:"flex", gap:12, flexWrap:"wrap", alignItems:"center" }}>
          <input placeholder="🔍  Buscar ficha, proprietário, endereço, corretor..."
            value={busca} onChange={e=>setBusca(e.target.value)}
            style={{ flex:"1 1 280px", padding:"9px 14px", borderRadius:9, border:`1.5px solid ${T.g200}`, fontSize:13, color:T.charcoal, outline:"none", background:T.g50, fontFamily:"inherit" }}/>
          <select value={filtroTipo} onChange={e=>setFiltroTipo(e.target.value)} style={selInp}>
            <option>Todos</option>
            {["Casa","Apartamento","Terreno","Fazenda"].map(t=><option key={t}>{t}</option>)}
          </select>
          <select value={filtroSt} onChange={e=>setFiltroSt(e.target.value)} style={selInp}>
            <option value="Todos">Todos os Status</option>
            {Object.entries(STATUS).map(([k,v])=><option key={k} value={k}>{v.label}</option>)}
          </select>
          <span style={{ fontSize:12, color:T.g400, whiteSpace:"nowrap" }}>{filtrados.length} resultado{filtrados.length!==1?"s":""}</span>
        </div>

        {/* GRID */}
        {filtrados.length===0?(
          <div style={{ textAlign:"center", padding:"80px 20px", background:T.white, borderRadius:16, border:`1px solid ${T.g100}` }}>
            <div style={{ fontSize:56, marginBottom:16 }}>🏡</div>
            <h2 style={{ fontFamily:"'Playfair Display',Georgia,serif", color:T.charcoal, marginBottom:8 }}>
              {imoveis.length===0?"Nenhuma ficha cadastrada":"Nenhum resultado"}
            </h2>
            <p style={{ color:T.g400, fontSize:14, marginBottom:24 }}>
              {imoveis.length===0?"Cadastre a primeira ficha de imóvel":"Tente outros filtros"}
            </p>
            {imoveis.length===0&&(
              <button onClick={onAdd} style={{
                background:`linear-gradient(135deg,${T.navy},${T.navyMid})`,
                color:T.white, border:"none", borderRadius:10, padding:"12px 28px",
                cursor:"pointer", fontWeight:800, fontSize:14
              }}>+ Cadastrar Primeiro Imóvel</button>
            )}
          </div>
        ):(
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:18 }}>
            {filtrados.map(im=>(
              <CardAdmin key={im.id} im={im}
                onView={()=>setViewModal(im)}
                onEdit={()=>onEdit(im)}
                onDelete={()=>onDelete(im.id)}/>
            ))}
          </div>
        )}
      </div>

      {viewModal&&(
        <DetalheImovel im={viewModal} onClose={()=>setViewModal(null)}/>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   APP ROOT
═══════════════════════════════════════════════════════ */
export default function App() {
  const [imoveis,   setImoveis]   = useState([]);
  const [view,      setView]      = useState("vitrine"); // "vitrine" | "admin"
  const [modal,     setModal]     = useState(null);      // "novo" | "editar"
  const [selected,  setSelected]  = useState(null);
  const [loading,   setLoading]   = useState(true);
  const [toast,     setToast]     = useState(null);

  useEffect(()=>{
    loadDB().then(d=>{ setImoveis(d); setLoading(false); });
  },[]);

  const showToast = (msg,type="ok") => { setToast({msg,type}); };

  const handleSave = async (im) => {
    const next = imoveis.find(x=>x.id===im.id)
      ? imoveis.map(x=>x.id===im.id?im:x)
      : [im,...imoveis];
    setImoveis(next);
    await saveDB(next);
    setModal(null); setSelected(null);
    showToast(modal==="editar"?"Ficha atualizada!":"Ficha cadastrada com sucesso!");
  };

  const handleDelete = async (id) => {
    if(!confirm("Excluir esta ficha permanentemente?")) return;
    const next = imoveis.filter(x=>x.id!==id);
    setImoveis(next);
    await saveDB(next);
    showToast("Ficha excluída.","error");
  };

  if(loading) return (
    <div style={{ minHeight:"100vh", background:T.navy, display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ textAlign:"center", color:T.white }}>
        <LogoCasaNova size={64}/>
        <div style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:24, fontWeight:800, marginBottom:4, color:T.white }}>Imobiliária Casa Nova</div>
        <div style={{ color:T.goldLight, fontSize:13, fontStyle:"italic" }}>Do sonho às escrituras.</div>
        <div style={{ color:T.g400, fontSize:12, marginTop:8 }}>Carregando...</div>
      </div>
    </div>
  );

  return (
    <>
      {view==="vitrine"?(
        <Vitrine imoveis={imoveis} onBack={()=>setView("admin")}/>
      ):(
        <PainelAdmin
          imoveis={imoveis}
          onAdd={()=>{ setSelected(null); setModal("novo"); }}
          onEdit={im=>{ setSelected(im); setModal("editar"); }}
          onDelete={handleDelete}
          onGoVitrine={()=>setView("vitrine")}
        />
      )}

      {(modal==="novo"||modal==="editar")&&(
        <Modal
          title={modal==="novo"?"➕ Nova Ficha de Imóvel":`✏️ Editar Ficha #${selected?.ficha}`}
          onClose={()=>{ setModal(null); setSelected(null); }}
          wide
        >
          <FormImovel
            initial={modal==="editar"?selected:null}
            onSave={handleSave}
            onCancel={()=>{ setModal(null); setSelected(null); }}
          />
        </Modal>
      )}

      {toast&&<Toast msg={toast.msg} type={toast.type} onDone={()=>setToast(null)}/>}

      <style>{`
        *{box-sizing:border-box;}
        select,input,textarea,button{font-family:inherit;}
        input:focus,select:focus,textarea:focus{border-color:${T.navyMid}!important;box-shadow:0 0 0 3px ${T.navyMid}22;}
        ::-webkit-scrollbar{width:6px;height:6px;}
        ::-webkit-scrollbar-track{background:#f1f5f9;}
        ::-webkit-scrollbar-thumb{background:#CBD5E1;border-radius:3px;}
        @keyframes toastIn{from{transform:translateY(20px);opacity:0}to{transform:translateY(0);opacity:1}}
      `}</style>
    </>
  );
}
