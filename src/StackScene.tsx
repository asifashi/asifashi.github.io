import { useRef, type PointerEvent } from 'react'

const circuits = [
  'M345 212 196 137H102L12 92', 'M411 183 297 126V70L148 -5',
  'M346 275 164 184H77L-6 142', 'M258 316 159 266H48L-10 237',
  'M307 349 150 428H89L-15 480', 'M327 381 188 451V493L43 566',
  'M367 411 253 468V530L104 605', 'M362 459 309 486V571L229 611',
  'M443 174 604 93H705L810 41', 'M508 200 609 150H731L815 108',
  'M583 225 673 180H788L920 114', 'M481 297 660 207H766L928 126',
  'M541 338 682 409H813L946 476', 'M489 344 678 439H769L877 493',
  'M517 418 602 461V495L828 608', 'M429 445 538 500V543L674 611',
]

export function StackScene() {
  const scene = useRef<HTMLDivElement>(null)
  function move(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const bounds = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - bounds.left) / bounds.width - .5
    const y = (e.clientY - bounds.top) / bounds.height - .5
    e.currentTarget.style.setProperty('--dx', String(x))
    e.currentTarget.style.setProperty('--dy', String(y))
  }
  return <div ref={scene} className="scene" onPointerMove={move}
    onPointerLeave={() => scene.current?.removeAttribute('style')}>
    <div className="field" />
    <svg viewBox="0 0 800 600" className="circuits" fill="none" aria-hidden="true">
      <defs>
        <pattern id="iso" width="116" height="58" patternUnits="userSpaceOnUse">
          <path d="m0 0 116 58M116 0 0 58" stroke="currentColor" strokeOpacity=".095" strokeWidth=".8" />
        </pattern>
      </defs>
      <rect x="-120" y="-100" width="1200" height="800" fill="url(#iso)" />
      {circuits.map((d,i) => <g key={d}>
        <path d={d} stroke="currentColor" strokeWidth="1" strokeOpacity={i%3 === 1 ? '.21' : '.13'} />
        <path d={d} pathLength="120" className="packet" style={{ animationDelay: -i * 1.37 + 's', animationDuration: 4 + i % 5 + 's' }} />
      </g>)}
      {[[196,137],[164,184],[159,266],[150,428],[188,493],[253,530],[604,93],[673,180],[731,150],[682,409],[602,495],[769,439],[538,543]].map(([x,y],i) =>
        <circle key={i} cx={x} cy={y} r={i%3 === 0 ? 2.8 : 2} className={'node n'+i%3} />)}
      {[[226,78],[680,302],[97,340],[699,516],[361,566],[545,55]].map(([x,y],i) =>
        <path key={i} d={`M${x-5} ${y}h10m-5 -5v10`} stroke="currentColor" opacity=".42" />)}
    </svg>
    <a className="stack-wrap" href="#architecture" aria-label="Explore the software architecture">
      <svg className="clip" width="0" height="0" aria-hidden="true">
        <defs><clipPath id="silhouette" clipPathUnits="objectBoundingBox">
          <path transform="scale(.00079745)" d="M132 347Q131 319 173 297 L548 124Q618 94 692 124L1061 299Q1109 319 1109 350V430Q1109 462 1074 478L1006 511L1075 544Q1109 559 1109 587V665Q1109 688 1075 707L1013 737L1070 763Q1109 781 1109 811V893Q1109 924 1076 943L704 1140Q625 1181 547 1140L165 943Q131 926 131 894V803Q131 779 168 760L225 734L165 705Q131 688 131 660V584Q131 560 168 542L233 510L163 477Q131 461 131 430Z"/>
        </clipPath></defs>
      </svg>
      <img src="/visuals/stack.webp" srcSet="/visuals/stack-small.webp 640w, /visuals/stack.webp 1254w"
        sizes="(max-width: 760px) 37vw, (max-width: 1400px) 21vw, 280px"
        alt="" width="1254" height="1254" fetchPriority="high" draggable="false" />
    </a>
  </div>
}
