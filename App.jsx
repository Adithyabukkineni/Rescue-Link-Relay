import React, { useEffect, useMemo, useState } from "react";
import "./style.css";

const seed = [{
  id: "RL-2027-0042",
  createdAt: new Date().toISOString(),
  location: "NH 544 — fictional demo segment, Coimbatore district",
  incidentType: "Two-wheeler collision",
  victims: 2,
  hazards: "Traffic obstruction; low visibility",
  reporter: "Demo caller",
  ambulance: "Ambulance A-04 (simulated)",
  status: "Reported",
  hospital: "Demo District Hospital",
  hospitalStatus: "Not yet acknowledged",
  notes: "Fictional scenario. No real patient data.",
  events: [{ label: "Incident created", detail: "Control room demo user", at: new Date().toISOString() }]
}];

const stamp = () => new Date().toISOString();
const fmt = (value) => new Date(value).toLocaleString();
const stages = ["Reported", "Assigned", "En route", "On scene", "Transport started", "At hospital", "Handover complete"];

export default function App() {
  const [incidents, setIncidents] = useState(() => {
    try { return JSON.parse(localStorage.getItem("rescuelink-incidents")) || seed; }
    catch { return seed; }
  });
  const [selectedId, setSelectedId] = useState(incidents[0]?.id || seed[0].id);
  const [view, setView] = useState("Control Room");
  const [form, setForm] = useState({ location: "", incidentType: "Road traffic collision", victims: "1", hazards: "", reporter: "Demo reporter" });
  const [hospitalReady, setHospitalReady] = useState(false);
  const [handover, setHandover] = useState({ location: true, victimCount: true, sceneNotes: false, responderObservations: false, hospitalAcknowledgement: false });

  useEffect(() => localStorage.setItem("rescuelink-incidents", JSON.stringify(incidents)), [incidents]);
  const selected = incidents.find(x => x.id === selectedId) || incidents[0];
  const update = (patch, eventLabel, detail) => {
    if (!selected) return;
    setIncidents(items => items.map(item => item.id !== selected.id ? item : ({
      ...item, ...patch,
      events: [...(item.events || []), { label: eventLabel, detail, at: stamp() }]
    })));
  };
  const createIncident = (e) => {
    e.preventDefault();
    const id = `RL-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random()*9000))}`;
    const item = {
      id, createdAt: stamp(), ...form, victims: Number(form.victims),
      ambulance: "Not assigned", status: "Reported", hospital: "Demo District Hospital",
      hospitalStatus: "Not yet acknowledged",
      notes: "Fictional demonstration record. Do not enter real patient information.",
      events: [{ label: "Incident created", detail: form.reporter || "Demo reporter", at: stamp() }]
    };
    setIncidents(items => [item, ...items]); setSelectedId(id);
    setForm({ location: "", incidentType: "Road traffic collision", victims: "1", hazards: "", reporter: "Demo reporter" });
    setView("Control Room");
  };
  const advance = (next) => update({ status: next }, `Status updated: ${next}`, "Ambulance team demo account");
  const acknowledgeHospital = () => update({
    hospitalStatus: hospitalReady ? "Ready to receive (demo)" : "Acknowledged — readiness pending"
  }, "Hospital acknowledged incoming case", hospitalReady ? "Readiness marked ready by demo hospital user" : "Receipt acknowledged by demo hospital user");
  const completeHandover = () => {
    const all = Object.values(handover).every(Boolean);
    if (!all) return;
    update({ status: "Handover complete" }, "Handover marked complete", "All demo checklist fields acknowledged");
  };
  const progress = Math.max(0, stages.indexOf(selected?.status || "Reported"));
  const counts = useMemo(() => ({
    total: incidents.length,
    active: incidents.filter(x => x.status !== "Handover complete").length,
    handed: incidents.filter(x => x.status === "Handover complete").length
  }), [incidents]);

  if (!selected) return <main className="shell"><h1>RescueLink Relay</h1><p>No incident record.</p></main>;

  return <main className="shell">
    <header className="topbar">
      <div className="brand"><div className="brandmark">R</div><div><strong>RescueLink <span>Relay</span></strong><small>Emergency response handover workspace</small></div></div>
      <div className="demo-label"><i/> SIMULATED DEMO ENVIRONMENT</div>
    </header>
    <section className="hero">
      <div><p className="eyebrow">CONNECTED EMERGENCY RESPONSE</p><h1>One incident. <em>One shared record.</em></h1>
      <p className="sub">Carry critical incident information from report to ambulance to receiving hospital.</p></div>
      <div className="stats">
        <div><b>{counts.total}</b><span>Incidents</span></div><div><b>{counts.active}</b><span>Active</span></div><div><b>{counts.handed}</b><span>Handovers complete</span></div>
      </div>
    </section>
    <nav className="tabs">{["Control Room","Ambulance Team","Receiving Hospital","Handover Record"].map(v =>
      <button key={v} className={view===v?"active":""} onClick={()=>setView(v)}>{v}</button>)}</nav>
    <section className="layout">
      <aside className="panel incident-list">
        <div className="panel-head"><div><p className="eyebrow">INCIDENT QUEUE</p><h2>Active records</h2></div><span className="count">{incidents.length}</span></div>
        {incidents.map(item=><button key={item.id} className={`incident ${selectedId===item.id?"chosen":""}`} onClick={()=>setSelectedId(item.id)}>
          <div className="incident-row"><b>{item.id}</b><span className="pill">{item.status}</span></div><strong>{item.incidentType}</strong><small>{item.location}</small>
        </button>)}
      </aside>
      <div className="maincol">
        {view==="Control Room" && <div className="panel">
          <div className="panel-head"><div><p className="eyebrow">CONTROL ROOM</p><h2>Create an incident record</h2></div><span className="tag">STEP 01 · REPORT</span></div>
          <form className="formgrid" onSubmit={createIncident}>
            <label>Accident location<input required placeholder="Road / landmark / town" value={form.location} onChange={e=>setForm({...form,location:e.target.value})}/></label>
            <label>Incident type<select value={form.incidentType} onChange={e=>setForm({...form,incidentType:e.target.value})}><option>Road traffic collision</option><option>Two-wheeler collision</option><option>Pedestrian incident</option><option>Multi-vehicle collision</option><option>Vehicle rollover</option></select></label>
            <label>Reported victim count<input type="number" min="1" max="30" value={form.victims} onChange={e=>setForm({...form,victims:e.target.value})}/></label>
            <label>Reporter label<input value={form.reporter} onChange={e=>setForm({...form,reporter:e.target.value})}/></label>
            <label className="wide">Scene hazards / observations<textarea placeholder="e.g. traffic obstruction, fire risk, poor visibility" value={form.hazards} onChange={e=>setForm({...form,hazards:e.target.value})}/></label>
            <button className="primary wide" type="submit">Create incident record <span>→</span></button>
          </form>
          <div className="notice">Prototype only: this form does not contact 112, 108, police or an ambulance service.</div>
        </div>}
        {view==="Ambulance Team" && <div className="panel">
          <div className="panel-head"><div><p className="eyebrow">FIELD RESPONSE</p><h2>Ambulance team workspace</h2></div><span className="tag">STEP 02 · RESPOND</span></div>
          <div className="casebox"><span className="eyebrow">SELECTED INCIDENT</span><h3>{selected.id}</h3><p>{selected.location}</p><div className="casefacts"><span><b>{selected.victims}</b> reported victim(s)</span><span><b>{selected.ambulance}</b></span></div></div>
          <div className="buttonrow"><button onClick={()=>update({ambulance:"Ambulance A-04 (simulated)",status:"Assigned"},"Ambulance assigned","Demo control room")}>Acknowledge assignment</button><button onClick={()=>advance("En route")}>En route</button><button onClick={()=>advance("On scene")}>Arrived at scene</button><button onClick={()=>advance("Transport started")}>Transport started</button></div>
          <label className="stack">Responder observations<textarea placeholder="Enter factual observations for handover. Do not enter diagnosis." onBlur={e=>{if(e.target.value.trim()) update({responderNotes:e.target.value},"Responder observations added","Ambulance team demo account");}}/></label>
          <div className="notice">GPS movement and ambulance availability are simulated. Status changes are manually triggered.</div>
        </div>}
        {view==="Receiving Hospital" && <div className="panel">
          <div className="panel-head"><div><p className="eyebrow">RECEIVING FACILITY</p><h2>Incoming case notification</h2></div><span className="tag">STEP 03 · PREPARE</span></div>
          <div className="casebox"><span className="eyebrow">INCOMING INCIDENT</span><h3>{selected.id}</h3><p>{selected.location}</p><div className="casefacts"><span><b>{selected.victims}</b> reported victim(s)</span><span><b>{selected.incidentType}</b></span></div><p><b>Scene information:</b> {selected.hazards || "No scene observations supplied."}</p><p><b>Responder notes:</b> {selected.responderNotes || "Not yet supplied."}</p></div>
          <label className="checkline"><input type="checkbox" checked={hospitalReady} onChange={e=>setHospitalReady(e.target.checked)}/> Mark receiving facility as ready (demo)</label>
          <button className="primary" onClick={acknowledgeHospital}>Acknowledge incoming case</button>
          <p className="statusline">Hospital status: <b>{selected.hospitalStatus}</b></p>
          <div className="notice">This is a notification workflow demo, not a live hospital integration or bed-availability check.</div>
        </div>}
        {view==="Handover Record" && <div className="panel">
          <div className="panel-head"><div><p className="eyebrow">DIGITAL EMERGENCY PASSPORT</p><h2>Handover completeness</h2></div><span className="tag">STEP 04 · VERIFY</span></div>
          <div className="passport"><div><span className="eyebrow">INCIDENT ID</span><h2>{selected.id}</h2><p>{selected.location}</p></div><div className="sharecode"><span>DEMO SHARE CODE</span><b>{selected.id}</b><small>Not a live QR link</small></div></div>
          <p className="subtle">Prototype share code: <b>{selected.id}</b>. A production version would use a time-limited, authenticated QR link.</p>
          <div className="checklist">{[
            ["location","Location recorded"],["victimCount","Reported victim count recorded"],["sceneNotes","Scene observations recorded"],["responderObservations","Responder observations recorded"],["hospitalAcknowledgement","Receiving hospital acknowledged"]
          ].map(([key,label])=><label key={key} className="checkline"><input type="checkbox" checked={handover[key]} onChange={e=>setHandover({...handover,[key]:e.target.checked})}/>{label}</label>)}</div>
          <button className="primary" disabled={!Object.values(handover).every(Boolean)} onClick={completeHandover}>Mark handover complete</button>
          <div className="notice">A completeness check confirms fields are present; it does not validate clinical accuracy or replace a clinician-to-clinician handover.</div>
        </div>}
        <div className="panel timeline">
          <div className="panel-head"><div><p className="eyebrow">AUDIT TRAIL</p><h2>Incident timeline</h2></div><span className="pill">{selected.status}</span></div>
          <div className="progress"><div style={{width:`${(progress+1)/stages.length*100}%`}}/></div>
          <div className="events">{[...(selected.events||[])].slice().reverse().map((event,i)=><div className="event" key={i}><i/><div><b>{event.label}</b><p>{event.detail}</p><small>{fmt(event.at)}</small></div></div>)}</div>
        </div>
      </div>
    </section>
    <footer>RescueLink Relay · Hackathon prototype · Fictional sample data · Not connected to emergency services</footer>
  </main>;
}
