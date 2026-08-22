const PAGES=[
  {title:"SMP",description:"Survival, building, and the SMP community.",href:"https://lowframe-smp.sweet-ibis-9839.chatgpt.site",kind:"smp"},
  {title:"ANARCHY",description:"No claims, no resets, and a permanent world.",href:"https://lowframe-anarchy.sweet-ibis-9839.chatgpt.site",kind:"anarchy"},
  {title:"ARENA PVP",description:"Fights, arena events, and PvP updates.",href:"https://lowframe-arena-pvp.sweet-ibis-9839.chatgpt.site",kind:"arena"},
  {title:"NEWS",description:"Announcements from across LowFrame.",href:"https://lowframe-news.sweet-ibis-9839.chatgpt.site",kind:"news"},
];
export default function Home(){return <main><div className="topbar"><span>LOWFRAME NETWORK</span><span>play.mc-lowframe.org</span></div><section className="selector"><div className="brand"><span>LF</span><strong>LOWFRAME</strong></div><h1>Welcome to the LowFrame Website.</h1><p>Choose which page you would like to go to.</p><div className="pages">{PAGES.map(page=><a className={`page-card ${page.kind}`} href={page.href} key={page.title}><span>{page.title}</span><p>{page.description}</p><b>OPEN PAGE →</b></a>)}</div></section><footer>Copyright 2026 LowFrameMC. All Rights Reserved.</footer></main>}
