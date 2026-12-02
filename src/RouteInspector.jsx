import React,{useEffect,useId,useRef,useState} from 'react';
import {Route,ChevronDown,ArrowRight} from 'lucide-react';
const short=s=>typeof s==='string'?s.slice(0,5)+'…'+s.slice(-4):'Unknown';
export default function RouteInspector({quote,input,output,route}){
 const [hover,Hover]=useState(false),[pinned,Pin]=useState(false),[blocked,Block]=useState(false);
 const root=useRef(null),trigger=useRef(null),id=useId();
 const visible=pinned||(hover&&!blocked);
 const close=()=>{Pin(false);Hover(false);Block(true);};
 useEffect(()=>{Pin(false);Hover(false);Block(false);},[input.id,output.id,!!quote]);
 useEffect(()=>{if(!visible)return;const outside=e=>{if(!root.current?.contains(e.target))close();};const key=e=>{if(e.key==='Escape'){close();if(root.current?.contains(document.activeElement))trigger.current?.focus();}};document.addEventListener('pointerdown',outside,true);document.addEventListener('keydown',key);return()=>{document.removeEventListener('pointerdown',outside,true);document.removeEventListener('keydown',key);};},[visible]);
 const label=m=>m===input.id?input.symbol:m===output.id?output.symbol:short(m);
 const hops=Array.isArray(quote?.routePlan)?quote.routePlan:[];
 return <div ref={root} className={'route-inspector '+(visible?'expanded':'')} onPointerEnter={e=>{if(e.pointerType==='mouse')Hover(true);}} onPointerLeave={e=>{if(e.pointerType==='mouse'){Hover(false);Block(false);}}}>
 <button ref={trigger} type="button" className="route-trigger" aria-expanded={visible} aria-controls={id} onClick={()=>{if(pinned)close();else{Block(false);Pin(true);}}}><span><Route size={15}/> Routing</span><strong><span className="route-name">{route==='—'?'Smart routing':route}</span><ChevronDown size={13}/></strong></button>
 <div id={id} className="route-expand" hidden={!visible}><div className="route-popover" role="region" aria-label="Quoted liquidity route"><div className="route-pop-head"><strong>Route inspector</strong><small>{hops.length?'Quoted route':'Waiting for quote'}</small></div>
 {hops.length?<><div className="route-summary"><span>{input.symbol}</span><ArrowRight size={14}/><span>{output.symbol}</span></div><div className="route-hops">{hops.map((h,i)=>{const s=h.swapInfo||{};return <div className="route-hop" key={i}><span className="hop-token" title={s.inputMint}>{label(s.inputMint)}</span><div className="hop-flow"><i style={{animationDelay:i*.18+'s'}}/></div><div className="hop-pool"><strong>{s.label||'Liquidity pool'}</strong><small>{h.bps!=null?h.bps/100+'% allocation':h.percent!=null?h.percent+'% allocation':'Route step'}</small></div><div className="hop-flow"><i style={{animationDelay:(i*.18+.45)+'s'}}/></div><span className="hop-token" title={s.outputMint}>{label(s.outputMint)}</span></div>})}</div><small className="route-caption">Quoted pool hops, not a transaction in progress.</small></>:<p className="route-caption">Get a quote to see the liquidity route.</p>}</div></div></div>;
}
