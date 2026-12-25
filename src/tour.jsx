import { Component, Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF, Html } from "@react-three/drei";
import { Vector3 } from "three";
import { rooms } from "./data";
import { RoomShowcase } from "./pages";
import { Img, Page } from "./ui";

// Box: position, size, colour
const B = ({ p, s, c }) => <mesh position={p} castShadow receiveShadow><boxGeometry args={s}/><meshStandardMaterial color={c}/></mesh>;
// One-sided wall: see-through from outside, solid from inside
const Wall = ({ p, w, r = 0, h = 2.4, c = "#ece3d2" }) => <mesh position={p} rotation={[0,r,0]} receiveShadow><planeGeometry args={[w,h]}/><meshStandardMaterial color={c}/></mesh>;
const wood = "#a9784f", green = "#315D4B";

function Set_({ x }) { return <group position={[x,0,0]}>
  <B p={[0,.25,-.9]} s={[1.1,.3,2.1]} c={wood}/><B p={[0,.5,-.9]} s={[1,.2,2]} c="#fbf8f0"/><B p={[0,.63,-1.65]} s={[.7,.12,.4]} c="#fff"/><B p={[0,.62,-.45]} s={[1.02,.06,1.1]} c={green}/><B p={[0,.6,-1.97]} s={[1.1,.9,.08]} c={wood}/>
  <B p={[.7,.9,-1.98]} s={[.18,.12,.03]} c="#fff"/>
  <B p={[0,.75,1.55]} s={[1,.07,.6]} c={wood}/>{[-.44,.44].map(a => <B key={a} p={[a,.37,1.55]} s={[.07,.74,.55]} c={wood}/>)}
  <B p={[0,.45,1.05]} s={[.45,.07,.45]} c="#C77B61"/><B p={[0,.75,.85]} s={[.45,.55,.06]} c="#C77B61"/><B p={[0,.22,1.05]} s={[.08,.45,.08]} c="#444"/>
  <B p={[.15,.95,1.65]} s={[.08,.35,.08]} c="#e8c66a"/>
</group>; }

function Room({ double }) {
  const w = double ? 5 : 3.6, l = -w/2, r = w/2;
  return <group>
    <B p={[0,-.06,0]} s={[w,.1,4.2]} c="#d8c3a0"/>
    <Wall p={[0,1.2,2.1]} w={w} r={Math.PI}/>
    <Wall p={[l,1.2,0]} w={4.2} r={Math.PI/2}/><Wall p={[r,1.2,0]} w={4.2} r={-Math.PI/2}/>
    {/* back wall with balcony doorway */}
    <Wall p={[l+(w-1.1)/4,1.2,-2.1]} w={(w-1.1)/2}/><Wall p={[r-(w-1.1)/4,1.2,-2.1]} w={(w-1.1)/2}/>
    {double ? [-1.7,1.7].map(x => <Set_ key={x} x={x}/>) : <Set_ x={-1.05}/>}
    {(double ? [-.45,.45] : [1.45]).map(x => <group key={x}><B p={[x,1,1.8]} s={[.7,2,.55]} c="#8d6242"/><B p={[x,1,1.51]} s={[.02,1.8,.02]} c="#eee"/></group>)}
    <B p={[r-.02,1.25,.2]} s={[.03,1.2,.55]} c="#b9d8e0"/>
    <B p={[0,2.3,-2.05]} s={[1.2,.06,.06]} c="#fff6c9"/>
    {/* balcony */}
    <B p={[0,-.06,-2.8]} s={[2.2,.1,1.4]} c="#b7a58b"/><B p={[0,.95,-3.48]} s={[2.2,.07,.07]} c="#333"/>
    {Array.from({length:12},(_,i) => <B key={i} p={[-1.08+i*.196,.48,-3.48]} s={[.03,.95,.03]} c="#333"/>)}
    <B p={[.8,.2,-3.1]} s={[.3,.4,.3]} c="#C77B61"/><B p={[.8,.55,-3.1]} s={[.4,.35,.4]} c="#5f8a55"/>
    {/* attached bathroom */}
    <group position={[r+.95,0,0]}>
      <B p={[0,-.06,0]} s={[1.9,.1,2.6]} c="#c7d6d2"/>
      <B p={[0,.6,-1.3]} s={[1.9,1.2,.08]} c="#dfe9e6"/><B p={[0,.6,1.3]} s={[1.9,1.2,.08]} c="#dfe9e6"/><B p={[.95,.6,0]} s={[.08,1.2,2.6]} c="#dfe9e6"/>
      <B p={[.55,.22,-.85]} s={[.4,.44,.55]} c="#fff"/><B p={[.55,.6,-1.12]} s={[.45,.4,.18]} c="#fff"/>
      <B p={[.65,.8,.2]} s={[.45,.14,.55]} c="#fff"/><B p={[.9,1.4,.2]} s={[.03,.6,.45]} c="#b9d8e0"/>
      <B p={[-.45,1.35,-1.15]} s={[.5,.65,.22]} c="#f4f4f4"/><B p={[-.45,1.1,1.1]} s={[.06,.06,.3]} c="#777"/>
    </group>
  </group>;
}

const Model = ({ url }) => <primitive object={useGLTF(url).scene.clone()}/>;
class Safe extends Component { state = { bad: false }; static getDerivedStateFromError() { return { bad: true }; } render() { return this.state.bad ? this.props.fallback : this.props.children; } }

function Rig({ view, cmd, ctrl }) {
  const goal = useRef(null);
  useEffect(() => { goal.current = { p: new Vector3(...view[0]), t: new Vector3(...view[1]) }; }, [view]);
  useEffect(() => { const c = ctrl.current; if (!c || !cmd) return; goal.current = null;
    const v = c.object.position.clone().sub(c.target).applyAxisAngle(new Vector3(0,1,0), cmd.rot).multiplyScalar(cmd.zoom);
    c.object.position.copy(c.target).add(v); c.update(); }, [cmd]);
  useFrame(() => { const g = goal.current, c = ctrl.current; if (!g || !c) return;
    c.object.position.lerp(g.p,.09); c.target.lerp(g.t,.09); c.update(); if (c.object.position.distanceTo(g.p) < .03) goal.current = null; });
  return <OrbitControls ref={ctrl} onStart={() => (goal.current = null)} minDistance={1} maxDistance={13} maxPolarAngle={1.52}/>;
}

export default function Tour() {
  const [q, setQ] = useSearchParams();
  const room = rooms.find(r => r.id === q.get("room")) || rooms[0];
  const double = room.type === "Double", w = double ? 5 : 3.6;
  const views = { Overview:[[5,6,6],[.6,0,0]], "Bed and mattress":[[0,2.4,1],[double?-1.7:-1,.4,-1]], "Table and chair":[[0,2,-.4],[double?-1.7:-1,.6,1.4]], Wardrobe:[[0,1.7,-.8],[double?0:1.4,1,1.8]], Bathroom:[[w/2+.2,3.3,1.6],[w/2+1,.4,0]], Balcony:[[1.8,2.3,-5.5],[0,.5,-2.6]] };
  const [name, setName] = useState("Overview"), [view, setView] = useState(views.Overview), [cmd, setCmd] = useState(null), [glb, setGlb] = useState(null);
  const ctrl = useRef();
  const pick = n => { setName(n); setView(views[n].map(a => [...a])); };
  useEffect(() => { pick("Overview"); setGlb(null); let live = true; const url = `./models/${room.id}.glb`;
    fetch(url, { method: "HEAD" }).then(x => { if (live && x.ok && !x.headers.get("content-type")?.includes("html")) setGlb(url); }).catch(() => {});
    return () => { live = false; }; }, [room.id]);
  const fallback = <Img src={`rooms/${room.id}.jpg`} alt={`${room.name}: 3D view unavailable`}/>;
  const scene = <Room double={double}/>;
  return <Page title="Explore all seven rooms" text="Move through every room at Kunj, then step inside its interactive 3D view. Choose a room below to explore its details and photographs.">
    <section className="wrap room-page-intro">
      <p className="eyebrow">YOUR SPACE AT KUNJ</p><h2>Seven rooms. Two floors. One place to feel at home.</h2>
      <p>Follow the line to explore each room. The selected room is also loaded in the 3D viewer below.</p>
      <RoomShowcase selectedRoom={room.id} onSelect={r => setQ({ room: r.id })} />
    </section>
    <section className="wrap tour-view-section"><p className="eyebrow">STEP INSIDE</p><h2>Interactive 3D room tour</h2><p className="section-lead">Choose any room, rotate the view, zoom in and explore its furniture, bathroom and balcony.</p><section className="wrap">
    <div className="row"><select className="auto" aria-label="Room" value={room.id} onChange={e => setQ({ room: e.target.value })}>{rooms.map(r => <option key={r.id} value={r.id}>{r.floor} Floor, {r.name}</option>)}</select>
      {Object.keys(views).map(n => <button key={n} className={"btn " + (n === name ? "on" : "alt")} onClick={() => pick(n)}>{n}</button>)}</div>
    <div className="viewer"><Safe key={room.id+glb} fallback={fallback}><Canvas shadows dpr={[1,1.5]} camera={{ position:[5,6,6], fov:45 }} fallback={fallback}>
      <ambientLight intensity={1.3}/><directionalLight position={[3,7,4]} intensity={1.6} castShadow/>
      <Suspense fallback={<Html center>Loading room…</Html>}>{glb ? <Safe fallback={scene}><Model url={glb}/></Safe> : scene}</Suspense>
      <Rig view={view} cmd={cmd} ctrl={ctrl}/></Canvas></Safe></div>
    <div className="row">{[["Rotate left",-.4,1],["Rotate right",.4,1],["Zoom in",0,.82],["Zoom out",0,1.2]].map(([l,rot,zoom]) => <button key={l} className="btn alt" onClick={() => setCmd({ rot, zoom })}>{l}</button>)}</div>
    <p>An illustrative model with standard furnishing, for viewing only. Actual rooms may differ.</p>
    </section></section></Page>;
}
