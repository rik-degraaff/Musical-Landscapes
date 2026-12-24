import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {TRIAL_SCENES} from '../utils/editions';
import {activeEvents} from '../data/events';
import {SCENES} from '../scenes/Scene';
import './events.css';

function useEvents(){
  const [events,setEvents]=useState(()=>activeEvents());
  useEffect(()=>{
    const refresh=()=>setEvents(activeEvents());
    const timer=setInterval(refresh,60000);
    document.addEventListener('visibilitychange',refresh);
    return ()=>{
      clearInterval(timer);
      document.removeEventListener('visibilitychange',refresh);
    };
  },[]);
  return events;
}

const dateLabel=new Intl.DateTimeFormat(undefined,{month:'short',day:'numeric',timeZone:'UTC'});
export function EventNotice({trial}){
  const events=useEvents();
  const guide=useRef(null);
  if(!events.length)return null;
  return <div className="event-notice">
    Happening now · {events.map(event=>event.name).join(' + ')}{' '}
    <a href="#event-guide" onClick={e=>{e.preventDefault();guide.current.showModal();}}>Learn more</a>
    <dialog id="event-guide" ref={guide} aria-label="Current celebrations">
      <form method="dialog"><button>Close</button></form>
      {events.map(({name,about,start,end,objects})=><section key={name}>
        <h2>{name}</h2>
        FarmJam event · {dateLabel.format(start)} – {dateLabel.format(end)}
        <p>{about}</p>
        Tap these objects to discover a surprise.
        <ul>{objects.map(([id,label])=><li key={id}>
          {id.startsWith('jungle-')?'Jungle':id.startsWith('arctic-')?'Arctic':'Farm'} · {SCENES.find(scene=>scene.id===id).name} — {label}{trial&&!TRIAL_SCENES.includes(id)&&' (full game)'}
        </li>)}</ul>
      </section>)}
      {trial&&<p>The trial includes Sunny Farm and Sleepy Night.</p>}
      Dates can vary by community.
    </dialog>
  </div>;
}

// Choose an open spot after the resident, visitor and instrument targets mount.
function place(button){
  const bounds=button.parentElement.getBoundingClientRect();
  const obstacles=[...document.querySelectorAll('.top-bar button, .landscape-world button')]
    .filter(el=>!el.matches('.event-toy') || (el.compareDocumentPosition(button)&Node.DOCUMENT_POSITION_FOLLOWING))
    .map(el=>el.getBoundingClientRect());
  const side=button.offsetWidth;
  let best=Infinity;
  for(let y=bounds.height*.78-side/2;y>=4;y-=8){
    for(let x=6;x<=bounds.width-side-6;x+=8){
      const left=bounds.left+x,top=bounds.top+y;
      const overlap=obstacles.reduce((sum,b)=>sum+
        Math.max(0,Math.min(left+side+4,b.right)-Math.max(left-4,b.left))*
        Math.max(0,Math.min(top+side+4,b.bottom)-Math.max(top-4,b.top)),0);
      const score=overlap+Math.abs(x+side/2-bounds.width*.32)/bounds.width+(bounds.height-y)/bounds.height;
      if(score<best){
        best=score;
        button.style.left=x+'px';
        button.style.top=y+'px';
      }
    }
  }
}

function Toy({object,audio,size}){
  const [count,setCount]=useState(0);
  const ref=useRef(null);
  const [id,label,icon,surprise]=object;
  useLayoutEffect(()=>place(ref.current),[size,object]);
  function tap(e){
    e.stopPropagation();
    setCount(value=>value+1);
    audio.playSceneSound(id.startsWith('arctic')?'iceChimes':id.startsWith('jungle')?'bambooChimes':'bell');
  }
  return <button type="button" ref={ref} className="event-toy" aria-label={label} onClick={tap}>
    <span aria-hidden="true" key={count} className={count?'celebrate':''}>
      {icon==='dreidel'?<svg viewBox="0 0 60 60"><path fill="#558ed9" stroke="#25354a" strokeWidth="2.5" strokeLinejoin="round" d="M26 15V4h8v11h16v28L30 57 10 43V15Z"/><text x="30" y="37" fill="white" fontSize="24" textAnchor="middle">{'נגהש'[count%4]}</text></svg>:
       icon==='paper'?<svg viewBox="0 0 60 60">{['#da5460','#008878','#ac59bd'].map((color,i)=><g key={color} transform={`translate(${i*20} ${count%2?6:14})`}><rect width="19" height="30" rx="4" fill={color}/><path fill="white" d="M9 5l6 10-6 10-6-10Z"/></g>)}</svg>:
       count%2?surprise:icon}
    </span>
  </button>;
}

export function EventObjects({scene,audio,size}){
  return useEvents().flatMap(event=>event.objects.filter(([id])=>id===scene)
    .map(object=><Toy key={event.name+scene} object={object} audio={audio} size={size}/>));
}
