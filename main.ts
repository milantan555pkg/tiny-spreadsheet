import{mkdirSync as K,readdirSync as D,readFileSync as R,writeFileSync as W}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>{throw{e:c}},EE=x=>x&&typeof x=='object'&&!Array.isArray(x),TH=x=>{if(EE(x))throw x;return x};
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|([<>=]+|[-+*/^&%(),:]))/y;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)],U=Math.trunc,Z=Math.floor,NF=Number.isFinite;
const C2=['=','<>','<','>','<=','>='];
function P(s){
let t=[],m,i=0;T.lastIndex=0;
while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m);
const o=v=>t[i]?.[5]===v;
const b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5])){const z=t[i++][5];a=['b',z,a,n()]}return a};
const p=()=>{
const q=t[i];
if(q[5]==='('){i++;const a=c();i++;return a}
i++;
if(q[1])return['l',+q[1]];
if(q[2])return['l',q[2].slice(1,-1).replaceAll('""','"')];
if(q[3]){
const y=q[3].replaceAll('$','').split(':').map(A),v=y[1]||y[0];
return['g',Math.min(y[0][0],v[0]),Math.min(y[0][1],v[1]),Math.max(y[0][0],v[0]),Math.max(y[0][1],v[1])]}
if(q[4]){
const w=q[4].toUpperCase();
if(w==='TRUE')return['l',true];
if(w==='FALSE')return['l',false];
if(o('(')){
i++;const a=[];
if(!o(')'))for(;;){a.push(c());if(o(',')){i++;continue}break}
i++;
return['f',w,a]}
return['e','#NAME?']}
return['e','#VALUE!']};
const q2=()=>{let a=p();while(o('%')){i++;a=['p',a]}return a};
const u=()=>o('-')||o('+')?['u',t[i++][5],u()]:q2();
const w2=()=>{let a=u();while(o('^')){i++;a=['b','^',a,u()]}return a};
const ml=b(w2,['*','/']),ad=b(ml,['+','-']),ct=b(ad,['&']),c=b(ct,C2);
return c()}
const N=v=>{
if(typeof v=='number')return v;
if(typeof v=='boolean')return v?1:0;
if(v===undefined)return 0;
if(EE(v))return v;
if(Array.isArray(v))E('#VALUE!');
if(typeof v=='string'){
const m=/^([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?)(%)?$/.exec(v.trim());
if(!m)E('#VALUE!');
const n=+m[1];return m[2]?n/100:n}
E('#VALUE!')};
const S=v=>{
if(typeof v=='string')return v;
if(v===undefined)return'';
if(typeof v=='boolean')return v?'TRUE':'FALSE';
if(typeof v=='number')return String(Number(v.toPrecision(15)));
if(EE(v))return v;
E('#VALUE!')};
const B=v=>{
if(typeof v=='boolean')return v;
if(typeof v=='number')return v!==0;
if(v===undefined)return false;
if(EE(v))return v;
if(typeof v=='string'){
const u=v.toUpperCase();
if(u==='TRUE')return true;
if(u==='FALSE')return false}
E('#VALUE!')};
const Y=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const C=(a,b)=>{
if(a===undefined&&b===undefined)return 0;
if(a===undefined)a=typeof b=='number'?0:typeof b=='string'?'':false;
if(b===undefined)b=typeof a=='number'?0:typeof a=='string'?'':false;
const x=Y(a),y=Y(b);
if(x!==y)return x-y;
if(x===1){a=a.toLowerCase();b=b.toLowerCase()}
return a<b?-1:a>b?1:0};
for(const id of D(I)){
const ls=R(I+'/'+id+'/workbook.txt','utf8').split('\n').filter(l=>l),M=new Map(),L=[];
for(const l of ls){
const[f,h]=l.split('\t'),a=A(f),k=a[0]+','+a[1];
let n;
if(h[0]==='='){n={f:P(h.slice(1))};L.push([f,n,k])}
else if(h[0]==="'")n={v:h.slice(1)};
else if(h==='TRUE'||h==='FALSE')n={v:h==='TRUE'};
else if(/^-?\d+(\.\d+)?$/.test(h))n={v:+h};
else n={v:h};
M.set(k,n)}
const R2=(n,o)=>{
if(!Array.isArray(n))return;
if(n[0]==='g'){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(c+','+r)}
else for(const x of n)R2(x,o)};
const j=new Map(),Q=new Set();
for(const[,n,k]of L){const o=[];R2(n.f,o);j.set(k,o)}
const reach=(k,t,s)=>{
for(const x of j.get(t)||[]){
if(x===k)return true;
if(s.has(x))continue;
s.add(x);
if(reach(k,x,s))return true}
return false};
for(const[,,k]of L)if(reach(k,k,new Set()))Q.add(k);
const v=k=>{
const n=M.get(k);
if(!n)return undefined;
if('v'in n)return n.v;
if('r'in n)return n.r;
try{if(Q.has(k))E('#CIRC!');return n.r=V2(n.f)}catch(x){return n.r=x}};
const c=(a,b)=>v(a+','+b);
const g=n=>{
const o=[];
for(let r=n[2];r<=n[4];r++)for(let a=n[1];a<=n[3];a++)o.push(c(a,r));
return o};
const r2=n=>n[1]===n[3]&&n[2]===n[4]?c(n[1],n[2]):g(n);
const w3=n=>{
if(n[0]==='g'){const x=r2(n);return Array.isArray(x)?x:[x]}
return[V2(n)]};
const L2=(v,l,ty)=>{
let b=-1;
for(let i=0;i<l.length;i++){
const x=l[i];
if(x===undefined||EE(x)||Y(x)!==Y(v))continue;
const d=C(x,v);
if(d===0)return i;
if(ty===0)continue;
if(d*ty<0)b=i;else break}
return b};
const TV=a=>TH(V2(a)),TN=a=>U(TH(N(TH(V2(a))))),TS=a=>TH(S(TH(V2(a))));
const G2=a=>{
const n=[];
for(const o of a)for(const x of w3(o)){
if(o[0]==='g'){TH(x);if(typeof x=='number')n.push(x)}
else n.push(TH(N(TH(x))))}
return n};
const V2=n=>{
if(!Array.isArray(n))return n;
const k=n[0];
if(k==='l')return n[1];
if(k==='e')E(n[1]);
if(k==='g')return r2(n);
if(k==='p')return TH(N(TH(V2(n[1]))))/100;
if(k==='u'){
const x=TH(V2(n[2]));
if(n[1]==='+')return Array.isArray(x)?E('#VALUE!'):x;
const y=TH(N(x));return y===0?0:-y}
if(k==='b'){
const o=n[1],l=TH(V2(n[2])),r=TH(V2(n[3]));
if(o==='&'){const a=TH(S(l)),b=TH(S(r));return a+b}
if(C2.includes(o)){
if(Array.isArray(l)||Array.isArray(r))E('#VALUE!');
const d=C(l,r);
return o==='='?d===0:o==='<>'?d!==0:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0}
const a=TH(N(l)),b=TH(N(r));
if(o==='+')return a+b;
if(o==='-')return a-b;
if(o==='*')return a*b;
if(o==='/'){if(b===0)E('#DIV/0!');const x=a/b;if(!NF(x))E('#NUM!');return x}
if(o==='^'){
if(a===0&&b===0)E('#NUM!');
if(a===0&&b<0)E('#DIV/0!');
const x=Math.pow(a,b);
if(Number.isNaN(x)||!NF(x))E('#NUM!');
return x}}
if(k==='f'){
const f=n[1],a=n[2];
const z=(l,h)=>{if(a.length<l||a.length>h)E('#VALUE!')};
if(f==='SUM'||f==='AVERAGE'||f==='MIN'||f==='MAX'){
z(1,99);
const x=G2(a);
let s=0;for(const y of x)s+=y;
if(!NF(s))E('#NUM!');
if(f==='SUM')return s;
if(f==='AVERAGE')return x.length===0?E('#DIV/0!'):s/x.length;
if(f==='MIN'||f==='MAX')return x.length===0?0:Math[f==='MIN'?'min':'max'](...x);}
if(f==='COUNT'){
z(1,99);
let x=0;
for(const o of a){
try{for(const y of w3(o)){
if(o[0]==='g'){if(typeof y=='number')x++}
else if(typeof y=='number'||typeof y=='boolean')x++;
else if(typeof y=='string'&&typeof N(y)==='number')x++}}catch{}}
return x}
if(f==='IF'){
z(1,3);
const x=TH(B(TV(a[0])));
if(x)return V2(a[1]);
return a.length>2?V2(a[2]):false}
if(f==='VLOOKUP'){
z(2,4);
const x=TV(a[0]);
if(x===undefined)E('#N/A');
if(a[1][0]!=='g')E('#VALUE!');
const y=TN(a[2]);
const t=a.length>3?TH(B(TV(a[3]))):true;
if(y<1)E('#VALUE!');
const w=a[1];
if(y>w[3]-w[1]+1)E('#REF!');
const F2=[];
for(let r=w[2];r<=w[4];r++)F2.push(c(w[1],r));
const ix=L2(x,F2,t?1:0);
if(ix<0)E('#N/A');
return c(w[1]+y-1,w[2]+ix)}
if(f==='INDEX'){
z(2,3);
if(a[0][0]!=='g')E('#VALUE!');
const t=a[0];
let r,o2;
if(a.length===2){
const x=TN(a[1]);
if(t[2]===t[4]&&t[3]>t[1]){r=1;o2=x}
else{r=x;o2=1}}
else{r=TN(a[1]);o2=TN(a[2])}
if(r<1||o2<1)E('#VALUE!');
if(r>t[4]-t[2]+1||o2>t[3]-t[1]+1)E('#REF!');
return c(t[1]+o2-1,t[2]+r-1)}
if(f==='MATCH'){
z(2,3);
const x=TV(a[0]);
if(x===undefined)E('#N/A');
if(a[1][0]!=='g')E('#VALUE!');
let ty=1;
if(a.length>2)ty=Math.sign(TN(a[2]));
const t=a[1];
if(t[4]>t[2]&&t[3]>t[1])E('#N/A');
const ix=L2(x,g(t),ty);
return ix<0?E('#N/A'):ix+1}
if(f==='CONCAT'){
z(1,99);
let s='';
for(const o of a)for(const x of w3(o))s+=TH(S(TH(x)));
return s}
if(f==='LEFT'||f==='RIGHT'){
z(1,2);
const t=TS(a[0]);
let n=1;
if(a.length>1)n=TN(a[1]);
if(n<0)E('#VALUE!');
return f==='LEFT'?t.slice(0,n):t.slice(Math.max(0,t.length-n))}
if(f==='LEN'){
z(1,1);
return TS(a[0]).length}
if(f==='DATE'){
z(3,3);
const y=TN(a[0]),m=TN(a[1]),d=TN(a[2]);
if(y<1900||y>9999)E('#NUM!');
const s=Z(Date.UTC(y,m-1,d)/864e5)+25569;
if(s<61||s>2958465)E('#NUM!');
return s}
if(f==='YEAR'||f==='MONTH'||f==='DAY'){
z(1,1);
const s=TN(a[0]);
if(s<61||s>2958465)E('#NUM!');
const h=new Date((s-25569)*864e5);
return f==='YEAR'?h.getUTCFullYear():f==='MONTH'?h.getUTCMonth()+1:h.getUTCDate()}
E('#NAME?')}
E('#VALUE!')};
const f2=v=>{
if(v===undefined)return'0';
if(EE(v))return v.e;
if(typeof v=='number')return String(v);
if(typeof v=='boolean')return v?'TRUE':'FALSE';
return JSON.stringify(v)};
let o2='';
for(const[f,n,k]of L)o2+=f+'\t'+f2(v(k))+'\n';
K(O+'/'+id,{recursive:true});
W(O+'/'+id+'/values.txt',o2)}
