import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronLeft, ChevronRight, Heart, ArrowUpRight, BedDouble, Bath, DoorOpen } from "lucide-react";
import { rooms, rs, facilities, notices } from "./data";
import { Img, Page } from "./ui";

const per = r => r.type === "Double" ? " / month per person" : " / month";

export function RoomShowcase({ list = rooms, onSelect, selectedRoom }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState("right");
  const [fav, setFav] = useState(() => { try { return JSON.parse(localStorage.getItem("kunj-fav")) || []; } catch { return []; } });
  useEffect(() => { if (!selectedRoom) return; const next = list.findIndex(r => r.id === selectedRoom); if (next >= 0) setIndex(next); }, [selectedRoom, list]);
  const room = list[index] || list[0];
  const move = d => { setDirection(d > 0 ? "right" : "left"); setIndex(i => (i + d + list.length) % list.length); };
  const toggle = id => { const n = fav.includes(id) ? fav.filter(x => x !== id) : [...fav, id]; setFav(n); try { localStorage.setItem("kunj-fav", JSON.stringify(n)); } catch {} };
  if (!room) return <p>No rooms match these filters. Try another selection.</p>;
  return <div className="room-explorer">
    <div className="room-track" aria-label="Choose a room">
      <div className="track-line" />
      {list.map((r, i) => <button key={r.id} className={`track-stop ${i === index ? "selected" : ""}`} onClick={() => { setDirection(i >= index ? "right" : "left"); setIndex(i); onSelect?.(r); }} aria-label={`Show ${r.name}`} aria-current={i === index ? "step" : undefined}><span>{String(i + 1).padStart(2,"0")}</span></button>)}
    </div>
    <div className={`room-feature ${direction === "right" ? "slide-from-right" : "slide-from-left"}`} key={room.id}>
      <div className="room-feature-image"><Img src={`rooms/${room.id}.jpg`} alt={room.name}/><span className="room-index">ROOM {String(rooms.findIndex(x => x.id === room.id) + 1).padStart(2,"0")} / 07</span><div className="room-mini-gallery"><div><Img src={`rooms/${room.id}-bath.jpg`} alt={`${room.name} attached bathroom`}/><span>Attached bathroom</span></div><div><Img src={`rooms/${room.id}-balcony.jpg`} alt={`${room.name} private balcony view`}/><span>Private balcony view</span></div></div></div>
      <div className="room-feature-copy">
        <p className="eyebrow">{room.floor} FLOOR · {room.type.toUpperCase()} SHARING</p>
        <h2>{room.name}</h2>
        <p className="room-lead">{room.type === "Single" ? "A little more privacy, with your own personal space to settle into." : "A shared room planned for two residents, with the essentials each person needs."}</p>
        <div className="room-facts"><span><BedDouble size={18}/> {room.type === "Single" ? "Single occupancy" : "Two residents"}</span><span><Bath size={18}/> Attached bathroom</span><span><DoorOpen size={18}/> Private balcony</span></div>
        <div className="room-price"><strong>{rs(room.rent)}</strong><span>{per(room)}</span></div>
        <p className="availability"><i className={room.available ? "available-dot" : "occupied-dot"}/>{room.available ? "Available (demo status)" : "Currently occupied (demo status)"}</p>
        <div className="row room-actions"><Link className="btn" to={`/tour?room=${room.id}`}>Explore this room <ArrowUpRight size={16}/></Link><button className="icon-btn" aria-label="Save room" aria-pressed={fav.includes(room.id)} onClick={() => toggle(room.id)}><Heart color="var(--accent)" fill={fav.includes(room.id) ? "var(--accent)" : "none"}/></button></div>
      </div>
    </div>
    <div className="showcase-controls"><span>{String(index + 1).padStart(2,"0")} <i>/</i> {String(list.length).padStart(2,"0")} rooms</span><div className="row"><button className="round-arrow" aria-label="Previous room" onClick={() => move(-1)}><ChevronLeft/></button><button className="round-arrow" aria-label="Next room" onClick={() => move(1)}><ChevronRight/></button></div></div>
  </div>;
}

export function Stays() {
  const [type, setType] = useState("All"), [floor, setFloor] = useState("All"), [max, setMax] = useState(10000), [open, setOpen] = useState(false);
  const list = rooms.filter(r => (type === "All" || r.type === type) && (floor === "All" || r.floor === floor) && r.rent <= max && (!open || r.available));
  return <Page title="Find your room" text="Take your time, move through the rooms and find the space that feels right. Seven rooms. Two floors. A closer look at every option.">
    <section className="wrap room-page-intro"><p className="eyebrow">YOUR SPACE AT KUNJ</p><h2>Every room has its own little story.</h2><p>Choose a room type or floor to narrow the view. Follow the line to move from one room to the next, then open its details or step inside with the 3D tour.</p>
      <div className="row room-filters">{[["All","All rooms"],["Single","Single sharing"],["Double","Double sharing"]].map(([v,l]) => <button key={v} className={`filter-pill ${type === v ? "active" : ""}`} onClick={() => setType(v)}>{l}</button>)}
        <select className="auto" aria-label="Floor" value={floor} onChange={e => setFloor(e.target.value)}><option value="All">All floors</option><option>Ground</option><option>First</option></select>
        <select className="auto" aria-label="Budget" value={max} onChange={e => setMax(+e.target.value)}><option value={10000}>Any budget</option><option value={6500}>Up to ₹6,500</option><option value={8000}>Up to ₹8,000</option></select>
        <label className="availability-filter"><input type="checkbox" checked={open} onChange={e => setOpen(e.target.checked)}/> Available only</label></div>
      <RoomShowcase key={type+floor+max+open} list={list}/>
    </section>
    <section className="band"><div className="wrap two"><div><p className="eyebrow">A CLOSER LOOK</p><h2>See the room before you decide.</h2><p>Photos help you get a feel for the space. The interactive 3D tour lets you rotate the room, zoom in and look around the bed, table, wardrobe, attached bathroom and balcony.</p><Link className="btn" to="/tour">Enter the 3D room tour</Link></div><Img src="hero/tour.jpg" alt="Kunj room tour preview"/></div></section>
  </Page>;
}

export function Detail() {
  const r = rooms.find(x => x.id === useParams().id);
  if (!r) return <Page title="Room not found" text="Choose a room from the room showcase."/>;
  return <Page title={r.name} text={`${r.floor} floor · ${r.type === "Single" ? "Single occupancy" : "Double sharing"}`}><section className="wrap">
    <div className="two detail-hero"><Img src={`rooms/${r.id}.jpg`} alt={r.name}/><div><p className="eyebrow">YOUR ROOM AT KUNJ</p><h2>{rs(r.rent)}<small>{per(r)} (sample)</small></h2><p>{r.available ? "Available" : "Occupied"} (demo status) · Sample size: {r.size}.</p><p>Every Kunj room includes a bed and mattress, table and chair, wardrobe, mirror, attached bathroom with geyser, and a private balcony.</p><div className="row"><Link className="btn" to={`/tour?room=${r.id}`}>Explore in 3D</Link><Link className="btn alt" to={`/book?room=${r.id}`}>Send booking enquiry</Link></div></div></div>
    <div className="detail-gallery">{[["bath","Attached bathroom","A private washroom with geyser."],["balcony","Private balcony","A separate balcony for this room only."]].map(([k,h,t]) => <article key={k}><Img src={`rooms/${r.id}-${k}.jpg`} alt={h}/><h3>{h}</h3><p>{t}</p></article>)}</div>
    <div className="two detail-info"><div><p className="eyebrow">ROOM FEATURES</p><h2>Thoughtful everyday essentials</h2><ul className="list">{facilities.map(f => <li key={f}>{f}</li>)}</ul></div><div className="detail-note"><h3>Good to know</h3><p>Electric kettle, hair straightener and hair dryer are allowed. Blowers are not allowed. Room furnishings are standard and cannot be customised.</p><p>Prices, room sizes and availability shown here are sample details for this demo website.</p></div></div>
  </section></Page>;
}

export function Home() {
  const Split = ({ img, h, t, to, cta, cls = "" }) => <section className={cls}><div className="wrap two"><Img src={img} alt={h}/><div><p className="eyebrow">THE KUNJ EXPERIENCE</p><h2>{h}</h2><p>{t}</p><div className="row"><Link className="btn" to={to}>{cta}</Link></div></div></div></section>;
  return <main>
    <section className="wrap two hero-home enter"><div><p className="eyebrow">A PLACE THAT FEELS LIKE HOME</p><h1>Find your space.<br/><em>Feel at home.</em></h1><p>Discover comfortable rooms, thoughtful everyday facilities and a living experience designed around your needs. A calm, welcoming place to make your own routine.</p><div className="row"><Link className="btn" to="/tour">Explore the rooms</Link><Link className="btn alt" to="/tour">Take a 3D room tour</Link></div><div className="hero-meta"><span>07 rooms</span><span>02 floors</span><span>Monthly stays</span></div></div><Img src="hero/hero.jpg" alt="A warm Kunj bedroom"/></section>
    <section className="wrap home-story"><p className="eyebrow">WELCOME TO KUNJ</p><h2>A quieter kind of comfort.</h2><p className="story-copy">Kunj is a PG and co-living home for students and working professionals. With seven rooms across two floors, it brings together the essentials of everyday living: a comfortable private space, a separate dining area, optional food and kitchen plans, and a room tour you can explore before making an enquiry.</p><div className="story-points"><div><strong>01</strong><h3>Make it your routine</h3><p>Choose a monthly stay that suits your plans, starting from one month.</p></div><div><strong>02</strong><h3>Choose what you need</h3><p>Food is a separate subscription, so its duration can be different from your room stay.</p></div><div><strong>03</strong><h3>Look around first</h3><p>Explore the room in 3D and get a better sense of its layout.</p></div></div></section>
    <section className="band"><div className="wrap"><p className="eyebrow">ROOMS AT KUNJ</p><h2>Find a space that fits your way of living.</h2><div className="two room-type-panels"><article><Img src="rooms/single-01.jpg" alt="Single sharing room"/><h3>Single sharing</h3><p>Four single rooms for residents who prefer their own room and personal space.</p><Link to="/tour" className="text-link">Explore rooms <ArrowUpRight size={16}/></Link></article><article><Img src="rooms/double-01.jpg" alt="Double sharing room"/><h3>Double sharing</h3><p>Three double-sharing rooms, designed for two residents with standard furniture.</p><Link to="/tour" className="text-link">Explore rooms <ArrowUpRight size={16}/></Link></article></div></div></section>
    <Split cls="" img="hero/tour.jpg" h="Walk around before you decide." t="Rotate the room, zoom in and explore different views of the bed, table, wardrobe, bathroom and balcony with the interactive 3D tour." to="/tour" cta="Open the 3D room tour"/>
    <Split cls="beige" img="food/dining.jpg" h="Four meals, on your terms." t="Breakfast, lunch, evening snacks and dinner in a separate mess area. Choose vegetarian or non-vegetarian food and subscribe for only the months you need." to="/amenities#food" cta="Explore food and kitchen"/>
    <Split cls="band" img="amenities/room.jpg" h="The essentials, thoughtfully covered." t="Every room has a bed and mattress, table and chair, wardrobe, mirror, attached bathroom with geyser, charging sockets and a private balcony." to="/amenities" cta="Browse amenities"/>
    <Split img="hero/nearby.jpg" h="Get to know the neighbourhood." t="Find illustrative listings for grocery stores, restaurants, pharmacies, clinics, hospitals, transport and other essentials around Kunj." to="/location" cta="Explore the location"/>
    <section className="wrap home-notices"><div className="section-heading"><div><p className="eyebrow">WHAT'S HAPPENING</p><h2>Notice board</h2><p>Updates, reminders and useful information for residents.</p></div><Link className="text-link" to="/notices">View all notices <ArrowUpRight size={16}/></Link></div><div className="board">{notices.slice(0,3).map(n => <article className="note" key={n[2]}><span className="note-pin" aria-hidden="true"/><small>{n[0]} · {n[1]}</small><h3>{n[2]}</h3><p>{n[3]}</p></article>)}</div></section>
    <section className="contact-strip"><div className="wrap two"><div><p className="eyebrow">START YOUR KUNJ STORY</p><h2>Have a question or want to know more?</h2></div><div><p>Reach out to us for room enquiries, food plans or anything else you would like to know about the property.</p><Link className="btn" to="/contact">Get in touch</Link></div></div></section>
  </main>;
}
