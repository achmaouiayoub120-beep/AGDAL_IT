import { chromium } from 'playwright';
import { mkdirSync } from 'fs';
mkdirSync('/home/hatch/workspace/your_files/agdal-final-captures',{recursive:true});
const b=await chromium.launch();
const pages=['/','/solutions/babscan','/solutions/babinfra','/solutions/agdal-lab','/solutions/agdal-care','/solutions/agdal-academy'];
for(const w of [360,390,1440]){
 const ctx=await b.newContext({viewport:{width:w,height:w<500?844:900}});
 const p=await ctx.newPage();
 for(const path of pages){
  await p.goto('http://localhost:3100'+path,{waitUntil:'domcontentloaded'});
  await p.waitForTimeout(3500);
  const r=await p.evaluate(()=>{const v=document.querySelector('video');return{overflow:document.documentElement.scrollWidth-innerWidth,video:v?{src:v.getAttribute('src'),paused:v.paused,ready:v.readyState,t:+v.currentTime.toFixed(2)}:null}});
  console.log(w,path,JSON.stringify(r));
  if(w===1440&&path==='/')await p.screenshot({path:'/home/hatch/workspace/your_files/agdal-final-captures/hero-desktop.png'});
  if(w===390&&path==='/')await p.screenshot({path:'/home/hatch/workspace/your_files/agdal-final-captures/hero-mobile.png'});
  if(w===1440&&path==='/solutions/babscan')await p.screenshot({path:'/home/hatch/workspace/your_files/agdal-final-captures/service-babscan-desktop.png'});
  if(w===390&&path==='/solutions/agdal-care')await p.screenshot({path:'/home/hatch/workspace/your_files/agdal-final-captures/service-care-mobile.png'});
 }
 await ctx.close();
}
// light theme hero
const ctx=await b.newContext({viewport:{width:1440,height:900},colorScheme:'light'});
const p=await ctx.newPage();await p.goto('http://localhost:3100/',{waitUntil:'domcontentloaded'});await p.waitForTimeout(3000);
console.log('theme',await p.evaluate(()=>document.documentElement.dataset.theme||document.documentElement.className));
await p.screenshot({path:'/home/hatch/workspace/your_files/agdal-final-captures/hero-desktop-light.png'});
await b.close();
