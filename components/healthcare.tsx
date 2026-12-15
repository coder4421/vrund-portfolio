import { architecture } from "@/app/healthcare-ai-ethics/content";

export function Heart() {
  return (
    <svg viewBox="0 0 500 410" aria-hidden="true" fill="none">
      <defs><linearGradient id="ink" x2="1" y2=".4"><stop stopColor="var(--accent-link)"/><stop offset="1" stopColor="var(--secondary-ink)"/></linearGradient></defs>
      <g stroke="url(#ink)">
        {Array.from({length:32},(_,i)=><path key={i} transform={`rotate(${i*.65} 250 205) translate(${i*2} ${i*2}) scale(${1-i*.009})`} d="M250 368C213 331 44 239 60 123C72 34 191 15 250 107C309 15 428 34 440 123C456 239 287 331 250 368Z"/>)}
      </g>
      <path stroke="currentColor" strokeWidth="3" d="M8 204H171L193 182L216 224L246 128L271 272L293 204H492"/>
    </svg>
  );
}

export function Workflow() {
  return (
  <div className="flow">{architecture.map(([title,body],i)=>
    <details name="pipeline" key={title} open={i===0}>
      <summary><span>0{i+1}</span>{title}</summary><p>{body}</p>
    </details>)}</div>
  );
}
