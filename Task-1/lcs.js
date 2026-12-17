
let a=process.argv.slice(2),s=a.sort((x,y)=>x.length-y.length)[0]||'',r='';
for(let l=s.length;l&&!r;l--)
for(let i=0;i<=s.length-l;i++){
let t=s.slice(i,i+l);
if(a.every(x=>x.includes(t))){r=t;break}
}
console.log(r);
