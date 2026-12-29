import {mkdirSync,copyFileSync,readFileSync,writeFileSync} from 'node:fs'
import satori from 'satori'
import {Resvg} from '@resvg/resvg-js'
const F='node_modules/@fontsource/montserrat/files/montserrat-latin-',P=[600,700,800,900]
mkdirSync('public',{recursive:true});copyFileSync('index.html','public/index.html')
for(const w of P)copyFileSync(`${F}${w}-normal.woff2`,`public/letra-${w}.woff2`)
const e=(style,...c)=>({type:'div',props:{style:{display:'flex',boxSizing:'border-box',...style},children:c}})
const caja=(t,b,c)=>e({background:b,color:c,borderRadius:8,padding:'10px 26px',fontSize:34,fontWeight:800},t)
const raya=()=>e({width:36,height:6,background:'#141C24',marginBottom:7})
const svg=await satori(e({width:1200,height:630,flexDirection:'column',justifyContent:'space-between',background:'#141C24',color:'#fff',padding:'60px 70px 44px',fontFamily:'M'},
 e({alignItems:'center'},e({flexDirection:'column',alignItems:'center',justifyContent:'center',width:64,height:64,background:'#fff',borderRadius:12,paddingTop:7},raya(),raya(),raya()),e({marginLeft:22,fontSize:38,fontWeight:800},'Taller Aire Ejemplo')),
 e({flexDirection:'column',fontSize:104,fontWeight:900,lineHeight:1.06},e({},'Reparamos tu'),e({},'minisplit en'),e({},'Querétaro')),
 e({justifyContent:'space-between'},caja('La visita, con su costo','#EBE717','#141C24'),caja('Ejemplo ficticio','#2A3744','#fff'))),
 {width:1200,height:630,fonts:[800,900].map(weight=>({name:'M',weight,data:readFileSync(`${F}${weight}-normal.woff2`)}))})
writeFileSync('public/compartir.png',new Resvg(svg).render().asPng())
