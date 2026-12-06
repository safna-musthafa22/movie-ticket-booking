function Seat({ id, taken, selected, onToggle }){
return (
<button
className={`seat ${taken ? 'taken' : ''} ${selected ? 'selected' : ''}`}
disabled={taken}
onClick={()=>onToggle(id)}
>{id}</button>
)
}

export default function SeatSelection({ movie, seats, setSeats, dateTime, setDateTime }){
const rows = ['A','B','C','D','E'];
const cols = [1,2,3,4,5,6];


const toggleSeat = (id) => {
if(seats.includes(id)) setSeats(seats.filter(s=>s!==id));
else setSeats([...seats, id]);
}

return (
<div className="seat-selection">
<h2>{movie ? movie.title : 'Select a movie first'}</h2>


<div className="datetime">
<label>Date & Time</label>
<input type="datetime-local" value={dateTime} onChange={e=>setDateTime(e.target.value)} />
</div>


<div className="screen">SCREEN</div>


<div className="seats-grid">
{rows.map(r => (
<div className="seat-row" key={r}>
{cols.map(c => {
const id = `${r}${c}`;
const taken = Math.random() < 0.12; // random taken for demo
return (
<Seat key={id} id={id} taken={taken} selected={seats.includes(id)} onToggle={toggleSeat} />
)
})}
</div>
))}
</div>

<div className="legend">
<div><span className="legend-box available" /> Available</div>
<div><span className="legend-box selected" /> Selected</div>
<div><span className="legend-box taken" /> Taken</div>
</div>
</div>
)
}