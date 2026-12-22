// Shared Figma plugin and standalone SVG export.
const prompts=[
"Sketch three mobile screens for TaskFlow: a task dashboard, a linked expense form and purchase history. Use a simple list and one accent.",
"Put the primary value in a colored summary, group rows into cards and use consistent tabs. Keep all fields visible.",
"Show what remains of the budget, put the amount before the task, preview the balance after saving, group history by date and label the current tab with an underline."
]
function screen(v,i){
 const ink="#142943", accent=v===1?"#495395":"#184ED1", sub="#52637A",white="#FFFFFF",lime="#CDFA85",bg=v===1?white:"#F2F5FA"
 let s='<svg xmlns="http://www.w3.org/2000/svg" width="420" height="860" viewBox="0 0 420 860">'
 function box(x,y,w,h,c,r=0){s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'}
 function label(x,y,t,z=16,c=ink,b=500,a="start"){s+='<text font-family="Inter, sans-serif" font-size="'+z+'" font-weight="'+b+'" fill="'+c+'" text-anchor="'+a+'" x="'+x+'" y="'+y+'">'+t+'</text>'}
 box(0,0,420,860,bg)
 box(22,24,31,31,accent,10)
 s+='<path d="M30 39l6 6 10-12" stroke="white" stroke-width="3" fill="none"/>'
 label(62,47,"TaskFlow",21,ink,800);label(395,45,"STUDIO   /   DEC",12,sub,700,"end")
 label(22,111,["Dashboard","Add expense","History"][i],34,ink,800)
 const hero=i===1?"Print final posters":i===2?"$126.00":v===3?"$174.00":"$126.00"
 if(v>1){
 box(22,138,376,145,v===3?ink:accent,21)
 label(43,172,i===1?"LINKED TASK":i===2?"DECEMBER SPENDING":v===3?"BUDGET LEFT":"SPENT THIS MONTH",13,v===3?lime:white,700)
 label(43,218,hero,i===1?25:36,white,700)
 label(43,254,i===1?"Design studio   /   Due Dec 22":i===2?"4 purchases   /   $300 budget":"$126 spent of $300",15,white)
 if(!i&&v===3){box(235,247,140,7,"#56657D",4);box(235,247,59,7,lime,4)}
 }else label(22,161,(i===1?"Task: ":"Spent: ")+hero,18)
 function row(y,title,note,val){
 box(22,y,376,72,white,15)
 let x= v>1?40:22
 if(!i){box(x,y+23,24,24,accent,7);box(x+2,y+25,20,20,white,5);x+=36}
 label(x,y+30,title,16,ink,700);label(x,y+53,note,14,sub)
 label(380,y+39,val,15,accent,700,"end")
 if(v===1)box(22,y+71,375,1,"#D7DFEA")
 }
 let y=v===1?207:317
 if(i===0){
 label(22,y,"Open tasks",20,ink,700);label(395,y,"2 of 5 done",14,sub,600,"end")
 ;[["Buy mounting board","Design studio","Today"],["Print final posters","Design studio","Dec 22"],["Submit receipts","Client work","Dec 23"]].forEach((r,j)=>row(y+19+j*84,...r))
 if(v===3)label(22,629,"Tap a square to complete a task.",14,sub)
 }else if(i===1){
 if(v===3){s=s.split('<rect x="22" y="138"')[0];box(22,138,376,145,ink,21);label(43,173,"AMOUNT  /  USD",13,lime,700);label(43,223,"$24.00",40,white,700);label(43,258,"After saving: $150.00 left",15,white)}
 const fields=[[v===3?"Linked task":"Amount (USD)",v===3?"Print final posters":"$24.00"],["Description","Poster printing"],["Category","Supplies"],["Purchase date","Dec 21, 2026"]]
 fields.forEach((r,j)=>{let yy=y-12+j*82;box(22,yy,376,72,white,13);label(39,yy+24,r[0],13,sub,600);label(39,yy+51,r[1],17,ink,600);box(39,yy+64,340,1,"#98A9C1")})
 label(210,669,"Cancel",16,accent,700,"middle")
 }else{
 const items=[["Foam board","Build display","$32.00"],["Paper stock","Print sample cards","$18.00"],["Color proofs","Check print quality","$48.00"],["Shipping","Mail sample kit","$28.00"]]
 items.forEach((r,j)=>{if(v===3&&j%2===0){label(22,y,j===0?"DEC 20":"DEC 18",13,sub,700);y+=12}
 row(y,r[0],(v===3?"":j<2?"Dec 20  /  ":"Dec 18  /  ")+r[1],r[2]);y+=v===3&&j===1?100:80})
 }
 let by=v===1?565:700
 box(22,by,376,56,accent,15);label(210,by+35,i===1?(v===3?"Save $24.00":"Save expense"):"+  Add expense",18,white,700,"middle")
 box(0,783,420,77,white)
 ;["Dashboard","Add expense","History"].forEach((t,j)=>{let x=70+140*j;label(x,827,t,15,i===j?accent:sub,i===j?700:500,"middle");if(i===j&&v===3)box(x-35,838,70,4,accent,2)})
 return s+"</svg>"
}
const names=["dashboard","add_expense","history"]
for(let v=1;v<=3;v++)names.forEach((name,i)=>{
 const svg=screen(v,i)
 if(typeof figma!=="undefined"){
 const frame=figma.createNodeFromSvg(svg)
 frame.x=i*480;frame.y=(v-1)*930;frame.name="v"+v+" / "+name
 frame.setPluginData("prompt",prompts[v-1])
 }else require("fs").writeFileSync("/tmp/tf"+v+name+".svg",svg)
})
if(typeof figma!=="undefined")figma.closePlugin()
