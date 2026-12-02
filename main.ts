import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=c=>({e:c});
const isE=v=>v!==null&&typeof v==='object'&&typeof v.e==='string';
const[DV,VL,RF,NM,NA,NU,CI]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ');
const TK=/(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<[>=]?|>=|[-+*/^&=<>%(),])/g;
function parse(s){const ts=[...s.matchAll(TK)];let i=0;const op=v=>ts[i]?.[5]===v;
const bin=(nx,os)=>()=>{let a=nx();while(ts[i]?.[5]&&os.includes(ts[i][5]))a=[3,ts[i++][5],a,nx()];return a;};
const prim=()=>{const t=ts[i++];
if(t[1])return[0,+t[1]];
if(t[2])return[0,t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q]=t[3].replaceAll('$','').split(':').map(x=>[x.charCodeAt()-64,+x.slice(1)]);return q?[2,Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]:[1,p[0],p[1]];}
if(t[4]){const w=t[4].toUpperCase();if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return[6,w,a];}return w==='TRUE'?[0,true]:w==='FALSE'?[0,false]:[7,w];}
const e=cmp();return i++,e;};
const un=()=>op('+')?(i++,un()):op('-')?[4,ts[i++][5],un()]:prim();
const pct=()=>{let a=un();while(op('%'))(i++,a=[5,a]);return a;};
const cmp=bin(bin(bin(bin(bin(pct,'^'),'*/'),'+-'),'&'),'<><=>==');
return cmp();}
const NT = /^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tN=v=>typeof v==='number'?v:v===null?0:isE(v)?v:typeof v==='boolean'?v?1:0:(m=>m===null?E(VL):m[2]==='%'?+m[1]/100:+m[1])(NT.exec(v));
const tT=v=>typeof v==='string'?v:v===null?'':isE(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):Number(v.toPrecision(15))+'';
const tB=v=>typeof v==='boolean'?v:isE(v)?v:v===null?false:typeof v==='number'?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:E(VL))(v.toUpperCase());
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const dn=(v,o)=>v===null?(typeof o==='number'?0:typeof o==='string'?'':false):v;
function ord(a,b){a=dn(a,b);b=dn(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;const p=x===1?a.toLowerCase():Number(a),q=x===1?b.toLowerCase():Number(b);return p<q?-1:p>q?1:0;}
const fin = x => Number.isFinite(x) ? x : E(NU);
function wb(text){const C=new Map(),oF=[];
for(const ln of text.split('\n')){if(!ln)continue;const t=ln.indexOf('\t'),ref=ln.slice(0,t),s=ln.slice(t+1),c=ref.charCodeAt()-64,r=+ref.slice(1),k=r*32+c;if(s[0]==='='){C.set(k,{a:parse(s.slice(1))});oF.push([ref,c,r]);}else C.set(k,{v:s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s});}
const st=[],tnt=new Set();
const cv=(c,r)=>{const k=r*32+c,x=C.get(k);if(!x)return null;if(!x.a)return x.v;if(st.includes(k)){for(let j=st.indexOf(k);j<st.length;j++)tnt.add(st[j]);return E(CI);}if(x.v===undefined){st.push(k);const v=ev(x.a);st.pop();x.v=tnt.delete(k)?E(CI):v===null?0:v;}return x.v;};
const rect=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null;
const cells=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o;};
const nums=a=>{const o=[];for(const g of a){const q=rect(g);for(const w of q?cells(q):[ev(g)]){const v=q?w:tN(w);if(isE(v))return v;if(typeof v==='number')o.push(v);}}return o;};
const look=(v,l,t)=>{const rv=rk(v);let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rv)continue;const o=ord(x,v);if(t===0?o===0:t===1?o<=0:o>=0){if(t===0)return k;f=k;}else if(t!==0)break;}return f;};
const W=g=>(v=>isE(v)?v:Math.trunc(v))(tN(ev(g)));
const agg=(a,m)=>{const x=nums(a);if(isE(x))return x;if(m>1)return x.length?Math[m===2?'min':'max'](...x):0;let s=0;for(const y of x)s+=y;return m===0?fin(s):x.length?fin(s/x.length):E(DV);};
const side=(a,l)=>{const t=tT(ev(a[0]));if(isE(t))return t;const n=a.length===2?W(a[1]):1;if(isE(n))return n;if(n<0)return E(VL);return l?t.slice(0,n):n===0?'':t.slice(-n);};
const part=(a,k)=>{let n=tN(ev(a[0]));if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E(NU);const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const FN={SUM:a=>agg(a,0),AVERAGE:a=>agg(a,1),MIN:a=>agg(a,2),MAX:a=>agg(a,3),COUNT:a=>{let n=0;for(const g of a){const q=rect(g);for(const v of q?cells(q):[ev(g)])if(typeof v==='number'||(!q&&(typeof v==='boolean'||(typeof v==='string'&&!isE(tN(v))))))n++;}return n;},IF:a=>{const c=tB(ev(a[0]));return isE(c)?c:c?ev(a[1]):a.length===3?ev(a[2]):false;},VLOOKUP:a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return E(NA);const q=rect(a[1]);if(!q)return E(VL);const col=W(a[2]);if(isE(col))return col;const ap=a.length===4?tB(ev(a[3])):true;if(isE(ap))return ap;if(col<1)return E(VL);if(col>q[3]-q[1]+1)return E(RF);const k=look(v,cells([2,q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?E(NA):cv(q[1]+col-1,q[2]+k);},INDEX:a=>{const q=rect(a[0]);if(!q)return E(VL);let row=W(a[1]);if(isE(row))return row;let col=1;if(a.length===3){col=W(a[2]);if(isE(col))return col;}else if(q[2]===q[4]&&q[3]>q[1]){col=row;row=1;}if(row<1||col<1)return E(VL);if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return E(RF);return cv(q[1]+col-1,q[2]+row-1);},MATCH:a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return E(NA);const q=rect(a[1]);if(!q)return E(VL);let t=1;if(a.length===3){t=W(a[2]);if(isE(t))return t;t=Math.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return E(NA);const k=look(v,cells(q),t);return k<0?E(NA):k+1;},CONCAT:a=>{let s='';for(const g of a){const q=rect(g);for(const v of q?cells(q):[ev(g)]){const t=tT(v);if(isE(t))return t;s+=t;}}return s;},LEFT:a=>side(a,1),RIGHT:a=>side(a,0),LEN:a=>{const t=tT(ev(a[0]));return isE(t)?t:t.length;},DATE:a=>{const p=a.map(W);if(p.some(isE))return p.find(isE);if(p[0]<1900||p[0]>9999)return E(NU);const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s<61||s>2958465?E(NU):s;},YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){switch(n[0]){case 0:return n[1];case 1:return cv(n[1],n[2]);case 2:return E(VL);case 7:return E(NM);case 4:{const x=tN(ev(n[2]));return isE(x)?x:x===0?0:-x;}case 5:{const x=tN(ev(n[1]));return isE(x)?x:x/100;}case 6:return FN[n[1]]?FN[n[1]](n[2]):E(NM);default:{const op=n[1],a=ev(n[2]),b=ev(n[3]);if(op==='&'){const s=tT(a),t=tT(b);return isE(s)?s:isE(t)?t:s+t;}if(op[0]==='<'||op[0]==='>'||op[0]==='='){if(isE(a))return a;if(isE(b))return b;const o=ord(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0;}const x=tN(a),y=tN(b);return isE(x)?x:isE(y)?y:op==='+'?fin(x+y):op==='-'?fin(x-y):op==='*'?fin(x*y):op==='/'?(y===0?E(DV):fin(x/y)):x===0&&y===0?E(NU):x===0&&y<0?E(DV):(p=>Number.isNaN(p)?E(NU):fin(p))(Math.pow(x,y));}}}
return oF.map(([ref,c,r])=>ref+'\t'+(v=>isE(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v+'')(cv(c,r))+'\n').join('');}
for(const id of readdirSync(I)){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt')+''));}
