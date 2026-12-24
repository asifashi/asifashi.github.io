import { useId, type ReactNode } from 'react'

const inks: Record<string, string> = {
  pos: '#ff793d', sync: '#42e4b8', market: '#ff803f',
  hub: '#af91ff', fly: '#77aeff', salla: '#64f2cb',
  wh: '#4cd3bd', hr: '#ff894c',
}

// Reusable 24-unit line icons for the miniature app screens.
const paths = {
  cube: 'M12 2 2 7v10l10 5 10-5V7L12 2ZM2 7l10 5 10-5m-10 5v10M7 4.5l10 5',
  check: 'm5 12 5 5 9-10',
  bag: 'M4 7h16l1 15H3ZM8 10V6a4 4 0 0 1 8 0v4',
  phones: 'M3 13v-2a9 9 0 0 1 18 0v2M3 12h4v8H5q-2 0-2-2ZM21 12h-4v8h2q2 0 2-2Z',
  watch: 'M5 9q0-4 4-4h6q4 0 4 4v6q0 4-4 4H9q-4 0-4-4ZM8 5l1-4h6l1 4M8 19l1 4h6l1-4M12 9v3l2 1',
  charge: 'M5 4h14v8a7 7 0 0 1-14 0ZM8 1v3m8-3v3m-4 15v4m1-16-3 4h4l-3 4',
  card: 'M2 5h20v14H2ZM2 10h20M6 15h4',
  arrows: 'M3 10a9 9 0 0 1 15.8-4L21 9m0-6v6h-6m6 5a9 9 0 0 1-15.8 4L3 15m0 6v-6h6',
  layers: 'm2 7 10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5',
  grid: 'M3 3h7v7H3Zm11 0h7v7h-7ZM3 14h7v7H3Zm11 0h7v7h-7Z',
  users: 'M4 21v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2m-2-14a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM17 4a4 4 0 0 1 0 7m2 4q3 1 3 6',
  gift: 'M4 11v10h16V11M2 7h20v4H2Zm10 14V7c-10 0-6-10-2-4l2 4c10 0 6-10 2-4l-2 4',
  star: 'M12 1 15 8l7 1-5 5 1 8-6-4-6 4 1-8-5-5 7-1Z',
  bolt: 'M14 2 4 14h7l-1 8 10-12h-7Z',
  ticket: 'M2 5h20v4a3 3 0 0 0 0 6v4H2v-4a3 3 0 0 0 0-6ZM9 6v2m0 3v2m0 3v2',
}

function Glyph({ name, x, y, size = 20 }: { name: keyof typeof paths; x: number; y: number; size?: number }) {
  return <path d={paths[name]} transform={`translate(${x} ${y}) scale(${size / 24})`} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
}

const surface = '#191b21'
const edge = '#ffffff21'
const muted = '#a3a6b2'
type Paint = { fill: string; rim: string; glow: string; glass: string }

function WindowFrame({ title, icon, paint, children }: {
  title: string; icon: keyof typeof paths; paint: Paint; children: ReactNode
}) {
  return <g>
    <rect x="57" y="42" width="486" height="264" rx="19" fill="#000" opacity=".42" />
    <rect x="59" y="33" width="482" height="262" rx="16" fill={paint.fill} stroke={paint.rim} strokeWidth="1.4" />
    <Glyph name={icon} x={80} y={48} size={22} />
    <text x="112" y="65" fontSize="16" fontWeight="650">{title}</text>
    <path d="M60 85H540" stroke={edge} />
    {children}
  </g>
}

function Till({ paint }: { paint: Paint }) {
  return <WindowFrame title="Point of sale" icon="bag" paint={paint}>
    <g stroke={muted} strokeWidth="2">
      {[0, 4, 11, 14, 21, 26, 32, 38, 44, 47, 54].map(n =>
        <path key={n} d={`M${466+n} 51v16`} strokeWidth={n % 3 ? 1.5 : 3} />)}
    </g>
    <text x="81" y="113" fill={muted}>Current order</text>
    {(['phones','watch','charge'] as const).map((name, i) =>
      <g key={name} transform={`translate(80 ${128 + i * 50})`}>
        <rect width="38" height="38" rx="9" fill="#ffffff09" stroke={edge} />
        <Glyph name={name} x={9} y={9} />
        <text x="52" y="24">{['Headphones', 'Smartwatch', 'Charger'][i]}</text>
        <path d="M206 18h10m14 0h10m-5-5v10" stroke={muted} strokeWidth="1.6" strokeLinecap="round" />
      </g>)}
    <rect x="342" y="102" width="181" height="176" rx="12" fill="#111215" stroke={edge}/>
    <text x="358" y="128" fontSize="15" fontWeight="600">Payment</text>
    <Glyph name="card" x={485} y={112}/>
    {['Card','Cash','Split payment'].map((method,i) =>
      <g key={method} transform={`translate(356 ${140+i*28})`}>
        <circle cx="7" cy="8" r="6.25" stroke={i===0?'currentColor':muted} fill="none"/>
        {!i && <circle cx="7" cy="8" r="3.5" fill="currentColor"/>}
        <text x="24" y="13" fill={i===0?'white':muted}>{method}</text>
      </g>)}
    <rect x="354" y="229" width="157" height="37" rx="8" fill="currentColor"/>
    <text x="432" y="253" textAnchor="middle" fill="#17100d" fontWeight="700">Checkout</text>
  </WindowFrame>
}

function Dashboard({ paint }: { paint: Paint }) {
  return <WindowFrame title="Business Hub" icon="layers" paint={paint}>
    <rect x="420" y="44" width="102" height="30" rx="8" fill="#111218" stroke={edge} />
    <rect x="472" y="47" width="47" height="24" rx="6" fill="#56477e"/>
    <text x="433" y="64" fill={muted} fontSize="12">LTR</text><text x="484" y="64" fontSize="12">RTL</text>
    <path d="M122 85v210" stroke={edge}/>
    {(['grid','bag','cube','users'] as const).map((name, i) =>
      <g key={name} color={i===0?'inherit':muted} transform={`translate(75 ${104+i*44})`}>
        {!i && <rect width="34" height="34" rx="7" fill="currentColor" opacity=".14" />}
        <Glyph name={name} x={8} y={8} size={18}/>
      </g>)}
    <rect x="141" y="104" width="380" height="170" rx="11" fill="#14151a" stroke={edge}/>
    <text x="159" y="132" fontWeight="600">Sales overview</text>
    {[0,1,2,3].map(i=><path key={i} d={`M159 ${156+i*32}h344`} stroke={edge} strokeDasharray="3 4"/>)}
    {[37,65,42,56,30,76,61,85,53,72,92,104].map((h,i)=>
      <g key={i}>
        <rect x={164+i*29} y={252-h} width="16" height={h} rx="4" fill={paint.glass} opacity={i===11?1:.8} />
        <path d={`M${167+i*29} ${253-h}h10`} stroke="#dcd3ff" strokeWidth="1.5" />
      </g>)}
  </WindowFrame>
}

function Pipeline({ paint }: { paint: Paint }) {
  return <WindowFrame title="Flywheel CRM" icon="users" paint={paint}>
    <rect x="427" y="45" width="95" height="29" rx="7" fill="currentColor"/>
    <text x="474" y="64" textAnchor="middle" fontSize="13" fill="#0b1c37" fontWeight="650">+ New lead</text>
    {['New leads','Follow-up','Won'].map((name,i)=>
      <g key={name} transform={`translate(${77+152*i} 111)`} color={['#74b4ff','#b995ff','#54d4b0'][i]}>
        <circle cx="6" cy="0" r="4.5" fill="currentColor" />
        <text x="19" y="5" fontWeight="600">{name}</text>
        {[0,1].map(j=>
          <g key={j} transform={`translate(0 ${20+j*76})`}>
            <rect width="140" height="65" rx="9" stroke={edge} fill="#22252e"/>
            <circle cx="23" cy="23" r="13" fill="currentColor" opacity=".14"/>
            <Glyph name="users" x={16} y={16} size={14}/>
            <rect x="45" y="16" width={68-((i+j)%3)*10} height="5" rx="2.5" fill="#c1c9db"/>
            <rect x="45" y="27" width={40+((i+j)%3)*11} height="4" rx="2" fill="#676f82"/>
            <rect x="12" y="47" width={30+((i+j)%3)*12} height="6" rx="3" fill="currentColor" opacity=".62"/>
            <path d="M113 50h14" stroke={muted} strokeWidth="3" strokeLinecap="round" strokeDasharray=".1 6"/>
          </g>)}
      </g>)}
  </WindowFrame>
}

function Sync({ paint }: { paint: Paint }) {
  return <>
    {[-1,0,1].map(i=>{
      const d = `M162 ${165+i*33} h36 q14 0 22 ${i*11} l20 ${i*19} q8 ${i*11} 22 ${i*11} h76 q14 0 22 ${-i*11} l20 ${-i*19} q8 ${-i*11} 22 ${-i*11} h36`
      return <g key={i} stroke="currentColor" fill="none">
        <path d={d} opacity=".33" />
        <path d={d} strokeWidth="3" strokeLinecap="round" strokeDasharray="12 105" strokeDashoffset={i*50} className="art-sync" style={{animationDelay:`${(i-1)*.6}s`}}/>
      </g>
    })}
    {[-1,1].map(n=>
      <g key={n} transform={`translate(${300+n*182} 165) rotate(${n*5})`}>
        <rect x="-55" y="-66" width="110" height="142" rx="14" fill={surface} stroke={edge} transform="rotate(9)" />
        <path d="M-42-74h63l35 35v99q0 14-14 14h-84q-14 0-14-14V-60q0-14 14-14Z" fill={paint.fill} stroke={paint.rim} strokeWidth="1.4"/>
        <path d="M21-74v24q0 11 11 11h24" fill="#2d4044" stroke={edge}/>
        <Glyph name="layers" x={-37} y={-53} size={28}/>
        <path d="M-34-4h68m-68 17h53m-53 17h40" stroke={muted} opacity=".7" strokeWidth="5" strokeLinecap="round" />
        {n>0 && <g><circle cx="43" cy="57" r="23" fill="currentColor" stroke="#101e1e" strokeWidth="4"/><g color="#10241d"><Glyph name="check" x={30} y={44} size={26}/></g></g>}
      </g>)}
    <circle cx="300" cy="165" r="53" fill="#0d221fd9" stroke="#78f7d31f"/>
    <circle cx="300" cy="165" r="42" fill={paint.fill} stroke="currentColor"/>
    <Glyph name="arrows" x={279} y={144} size={42}/>
  </>
}

function Channels({ paint }: { paint: Paint }) {
  return <>
    {['amazon','noon','Trendyol','Salla'].map((label,i)=>{
      const dx=(i-1.5)*127
      const y=i===0||i===3?108:85
      const d=`M${300+dx} ${y+12} V163 Q${300+dx} 186 ${300+dx*.82} 186 H${300+dx*.25} Q300 186 300 216`
      return <g key={label}>
        <path d={d} fill="none" stroke="#b9633c" />
        <path d={d} fill="none" stroke="#ffa975" strokeDasharray="10 132" strokeDashoffset={i*41} strokeWidth="3" strokeLinecap="round" className="art-order" style={{animationDelay:`${-i*.5}s`}}/>
        <g transform={`translate(${300+dx} ${y}) rotate(${dx/13})`}>
          <rect x="-57" y="-36" width="114" height="84" rx="16" fill="#070707" opacity=".55"/>
          <rect x="-57" y="-42" width="114" height="84" rx="16" fill={['#202a38','#ffef32','#292522','#a6f4e6'][i]} stroke="#ffffff41" strokeWidth="1.5"/>
          <text textAnchor="middle" y={i?7:1} fill={['white','#242315','#ff883b','#034c4a'][i]} fontSize={i===2?21:24} fontWeight="700" letterSpacing="-1">{label}</text>
          {!i && <path d="M-29 7Q-2 20 29 5m-8 1 9-2-3 8" stroke="#ff9e2b" strokeWidth="2.6" fill="none" strokeLinecap="round"/>}
        </g>
      </g>
    })}
    <rect x="242" y="196" width="116" height="110" rx="31" fill="currentColor" opacity=".085"/>
    <rect x="254" y="205" width="92" height="92" rx="23" fill={paint.glass} stroke="#ffc299" strokeWidth="1.5"/>
    <g color="white"><Glyph name="cube" x={276} y={227} size={48}/></g>
  </>
}

function Wheel({ paint }: { paint: Paint }) {
  return <g transform="translate(300 169)">
    {[160,206,255].map((r,i)=><circle key={r} r={r} fill="none" stroke="currentColor" opacity={.19-i*.055} strokeDasharray={i===1?'2 7':undefined}/>)}
    <circle cy="9" r="133" fill="#020f10"/>
    <circle r="132" fill={paint.fill} stroke={paint.rim} strokeWidth="2"/>
    <circle r="118" fill="#103633" stroke="#ffffff36"/>
    {Array.from({length:8},(_,i)=>
      <g key={i} transform={`rotate(${45*i})`}>
        {!(i%2) && <path d="M0 0-45.16-109.02A118 118 0 0 1 45.16-109.02Z" fill={paint.glass}/>}
        <circle cy="-125" r="2.2" fill="#9ef4e2"/>
        <g color={i%2?'#8ef7dd':'#073627'}>
          <Glyph name={(['ticket','star','gift','bolt'] as const)[i%4]} x={-13} y={-93} size={26}/>
        </g>
      </g>)}
    <circle r="38" fill="#0c2021" stroke="currentColor" strokeWidth="2"/>
    <Glyph name="bag" x={-16} y={-17} size={32}/>
    <path d="M-14-137Q-16-143-10-143H10Q16-143 14-137L0-104Z" fill="white" stroke="#ffffff" strokeLinejoin="round"/>
  </g>
}

function Warehouse({ paint }: { paint: Paint }) {
  return <WindowFrame title="Warehouse Hub" icon="cube" paint={paint}>
    <text x="520" y="64" textAnchor="end" fill={muted}>Client portal</text>
    <rect x="79" y="104" width="202" height="171" rx="12" fill="#111316" stroke={edge}/>
    <path d="m180 137 88 44-88 44-88-44Z" fill={paint.glow} stroke="currentColor" strokeOpacity=".35" strokeDasharray="3 4"/>
    {[[152,167],[208,167],[180,133]].map(([x,y]) =>
      <g key={x} transform={`translate(${x} ${y})`} stroke="currentColor" strokeLinejoin="round">
        <path d="M0-13 25 0v29L0 42l-25-13V0Z" fill={surface}/>
        <path d="M0-13 25 0 0 13-25 0Z" fill={paint.glass}/>
        <path d="M0 13v29l-25-13V0Z" fill="currentColor" fillOpacity=".22"/>
        <path d="m-13-6 25 13v8" stroke="#cefdf5" strokeWidth="3" fill="none" opacity=".8"/>
      </g>)}
    <text x="180" y="255" textAnchor="middle" fontWeight="600">Carton ledger</text>
    {['Inbound request', 'Outbound request', 'Monthly invoices'].map((label,i) =>
      <g key={label} transform={`translate(297 ${104+i*61})`}>
        <rect width="224" height="49" rx="10" fill="#ffffff07" stroke={edge}/>
        {i===2 ? <Glyph name="card" x={15} y={14}/> :
          <path d="M16 25h18m-7-7 7 7-7 7" transform={i ? 'rotate(180 25 25)' : undefined} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>}
        <text x="49" y="30" fontWeight="550">{label}</text>
        <path d="m201 20 5 5-5 5" stroke={muted} fill="none" strokeWidth="1.6"/>
      </g>)}
  </WindowFrame>
}

function People({ paint }: { paint: Paint }) {
  return <WindowFrame title="Frappe HR" icon="users" paint={paint}>
    <text x="520" y="64" textAnchor="end" fill={muted}>Saudi Arabia</text>
    <text x="80" y="118" fill={muted}>Employee services</text>
    {(['users', 'card', 'layers'] as const).map((icon,i) =>
      <g key={icon} transform={`translate(80 ${133+i*51})`}>
        <rect width="36" height="36" rx="9" fill="currentColor" fillOpacity=".1" stroke={edge}/>
        <Glyph name={icon} x={8} y={8}/>
        <text x="51" y="23" fontWeight="550">{['GOSI', 'WPS salary files', 'Leave requests'][i]}</text>
        <path d="m211 13 5 5-5 5" stroke={muted} fill="none" strokeWidth="1.6"/>
      </g>)}
    <rect x="321" y="104" width="200" height="171" rx="12" fill="#111215" stroke={edge}/>
    <g transform="translate(421 168)">
      <circle r="58" fill={paint.glow}/>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2.6">
        <path d="M-23-27Q0-46 23-27M-33 5c3-39 59-43 65-7M-32 15c6-7 4-19 13-26 14-12 38-9 43 12l3 13"/>
        <path d="M-24 24c13-15 3-30 21-32 22-3 15 18 23 31M-16 30C3 13-15 2 0 0c11 0 2 18 12 30M-7 34Q-1 27 0 17M3 35l-2-6"/>
        <path d="M-42-24v-10q0-6 6-6h10m52 0h10q6 0 6 6v10M-42 24v10q0 6 6 6h10m52 0h10q6 0 6-6V24" opacity=".6"/>
      </g>
    </g>
    <text x="421" y="243" textAnchor="middle" fontWeight="600">Attendance</text>
    <text x="421" y="261" textAnchor="middle" fill={muted} fontSize="12">ZKTeco</text>
  </WindowFrame>
}

export function ProjectArt({ id }: { id: string }) {
  const prefix = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const url = (key: string) => `url(#${prefix}-${key})`
  const paint = { fill: url('panel'), rim: url('edge'), glass: url('glass'), glow: url('glow') }
  const Art = { pos: Till, hub: Dashboard, fly: Pipeline, sync: Sync, market: Channels, salla: Wheel, wh: Warehouse, hr: People }[id]
  if (!Art) return null
  return <svg aria-hidden="true" viewBox="0 0 600 330" width="100%" style={{display:'block', color:inks[id]}} fill="#f4f6fb" fontSize="14" fontFamily="inherit">
    {(id==='market' || id==='sync') && <style>{`
      @media(prefers-reduced-motion:no-preference) {
        @keyframes art-flow {from {stroke-dashoffset:0} to {stroke-dashoffset:-117}}
        @keyframes art-billing {from {stroke-dashoffset:0} to {stroke-dashoffset:-142}}
        .art-sync {animation:art-flow 2s linear infinite}
        .art-order {animation:art-billing 2.5s linear infinite}
      }
    `}</style>}
    <defs>
      <radialGradient id={prefix+'-glow'} cx=".5" cy=".45" r=".64">
        <stop stopColor="currentColor" stopOpacity=".32"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/>
      </radialGradient>
      <pattern id={prefix+'-dots'} width="16" height="16" patternUnits="userSpaceOnUse">
        <circle cx="8" cy="8" r=".9" fill="#ffffff22"/>
      </pattern>
      <linearGradient id={prefix+'-panel'} x2=".2" y2="1">
        <stop stopColor="#292c34"/><stop offset=".5" stopColor={surface}/><stop offset="1" stopColor="#111215"/>
      </linearGradient>
      <linearGradient id={prefix+'-edge'} x2=".4" y2="1">
        <stop stopColor="#ffffff" stopOpacity=".39"/><stop offset=".45" stopColor="#ffffff" stopOpacity=".14"/><stop offset="1" stopColor="currentColor" stopOpacity=".38"/>
      </linearGradient>
      <linearGradient id={prefix+'-glass'} x2=".25" y2="1">
        <stop stopColor="currentColor"/><stop offset="1" stopColor="currentColor" stopOpacity=".44"/>
      </linearGradient>
    </defs>
    <rect width="600" height="330" fill="#101013"/>
    <rect width="600" height="330" fill={paint.glow}/>
    <rect width="600" height="330" fill={url('dots')}/>
    <Art paint={paint}/>
  </svg>
}
