import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const err=c=>{throw{e:c}},fin=x=>Number.isFinite(x)?x:err(U);
const Y='#VALUE!',U='#NUM!',D='#DIV/0!',A='#N/A',H='#REF!',G='#NAME?',EP=Date.UTC(1899,11,30);
const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let RF=[],V=0;
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)],nz=(a,b)=>a<b?[a,b]:[b,a];
function tok(s){const t=[];let m;R.lastIndex=0;while(m=R.exec(s)){if(m[1])t.push(['l',+m[1]]);else if(m[2])t.push(['l',m[2].slice(1,-1).replaceAll('""','"')]);else if(m[3]){const p=m[3].replaceAll('$','').split(':').map(cc),a=p[0],b=p[1]||a,q=[...nz(a[0],b[0]),...nz(a[1],b[1])];RF.push(q);t.push(['R',...q])}else if(m[4])t.push(['w',m[4].toUpperCase()]);else t.push(['o',m[5]])}return t}
function parse(s){RF=[];const t=tok(s);let i=0;const op=v=>t[i]?.[0]=='o'&&t[i][1]==v,OPS=['=<><><=>=','&','+-','*/','^'];
const ex=k=>{let a;if(k>4){if(op('-')|op('+'))a=['u',t[i++][1],ex(5)];else a=prim();while(op('%'))a=['p',a],i++}else{a=ex(k+1);while(t[i]?.[0]=='o'&&OPS[k].includes(t[i][1]))a=['b',t[i++][1],a,ex(k+1)]}return a};
const prim=()=>{const x=t[i++];if(x[0]=='l'||x[0]=='R')return x;if(x[0]=='w'){if(op('(')){i++;const a=[];while(!op(')')){a.push(ex(0));if(op(','))i++;else break}i++;return['f',x[1],a]}if(x[1]=='TRUE'||x[1]=='FALSE')return['l',x[1]=='TRUE'];return['n',x[1]]}const e2=ex(0);return i++,e2};
return ex(0)}
function wb(text){const at={},ord=[];
for(const l of text.split('\n')){if(!l)continue;const[ref,s]=l.split('\t'),[c,r]=cc(ref),x={c,r};if(s[0]=='='){x.a=parse(s.slice(1));x.q=RF;ord.push(ref)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;at[r*32+c]=x}
const Fs=Object.values(at).filter(x=>x.a);
for(const f of Fs)f.d=Fs.filter(g=>f.q.some(q=>g.c>=q[0]&&g.c<=q[1]&&g.r>=q[2]&&g.r<=q[3]))
for(const f of Fs){f.g=++V;const st=[...f.d];while(st.length){const w=st.pop();if(w===f){f.o=1;break}if(w.g===V)continue;w.g=V;for(const u of w.d)st.push(u)}}
const get=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.a)return x.v;if(x.o)err('#CIRC!');if(x.v===undefined)x.v=ev(x.a)??0;return x.v};
const gv=(c,r)=>{try{return get(c,r)}catch(e){return e}};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;let m,u;
const num=v=>typeof v=='number'?v:v===null?0:typeof v=='boolean'?+v:(m=NT.exec(v))?(m[2]?+m[1]/100:+m[1]):err(Y);
const txt=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):String(+v.toPrecision(15));
const bl=v=>typeof v=='boolean'?v:v===null?false:typeof v=='number'?v!==0:(u=v.toUpperCase())=='TRUE'?true:u=='FALSE'?false:err(Y);
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=w=>[0,'',false][rk(w)];
const ord2=(a,b)=>{if(a===null)a=z(b);if(b===null)b=z(a);const x=rk(a),y=rk(b);if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return x!==y?x<y?-1:1:a<b?-1:a>b?1:0};
const rc=n=>n[0]=='R'?n.slice(1):null;
const all=(q,s)=>{const o=[];for(let r=q[2];r<=q[3];r++)for(let c=q[0];c<=q[1];c++)o.push(s?gv(c,r):get(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of all(q))if(typeof v=='number')o.push(v)}else o.push(num(ev(n)))}return o};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||typeof x=='object'||rk(x)!=rk(v))continue;const o=ord2(x,v);if(t===0){if(o===0)return k}else if(t*o<=0)f=k;else break}return f};
const ck=(a,l,h)=>a.length>=l&&a.length<=h,sum=x=>x.reduce((s,y)=>s+y,0),ia=a=>Math.trunc(num(ev(a)));
const side=(a,l)=>{if(!ck(a,1,2))err(Y);const t=txt(ev(a[0])),n=a.length==2?ia(a[1]):1;if(n<0)err(Y);return l?t.slice(0,n):t.slice(t.length-n)};
const part=(a,k)=>{if(a.length!=1)err(Y);const n=ia(a[0]);if(n<61||n>2958465)err(U);const t=new Date(EP+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const FN={
SUM:a=>fin(sum(nums(a))),
AVERAGE:a=>{const x=nums(a);return x.length?fin(sum(x)/x.length):err(D)},
MIN:a=>{const x=nums(a);return x.length?Math.min(...x):0},
MAX:a=>{const x=nums(a);return x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of all(q,1))if(typeof v=='number')n++}else{let v=null;try{v=ev(x)}catch(e){}if(typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&NT.test(v)))n++}}return n},
IF:a=>{if(!ck(a,2,3))err(Y);return bl(ev(a[0]))?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(!ck(a,3,4))err(Y);const v=ev(a[0]);if(v===null)err(A);const q=rc(a[1]);if(!q)err(Y);const c=ia(a[2]),p=a.length==4?bl(ev(a[3])):true;if(c<1)err(Y);if(c>q[1]-q[0]+1)err(H);const k=look(v,all([q[0],q[0],q[2],q[3]],1),p?1:0);if(k<0)err(A);return get(q[0]+c-1,q[2]+k)},
INDEX:a=>{if(!ck(a,2,3))err(Y);const q=rc(a[0]);if(!q)err(Y);let r=ia(a[1]),c=1;if(a.length==3)c=ia(a[2]);else if(q[2]==q[3]&&q[1]>q[0]){c=r;r=1}if(r<1||c<1)err(Y);if(r>q[3]-q[2]+1||c>q[1]-q[0]+1)err(H);return get(q[0]+c-1,q[2]+r-1)},
MATCH:a=>{if(!ck(a,2,3))err(Y);const v=ev(a[0]);if(v===null)err(A);const q=rc(a[1]);if(!q)err(Y);let t=1;if(a.length==3)t=Math.sign(ia(a[2]));if(q[2]!=q[3]&&q[0]!=q[1])err(A);const k=look(v,all(q,1),t);return k<0?err(A):k+1},
CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?all(q):[ev(n)])s+=txt(v)}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(a.length!=1)err(Y);return txt(ev(a[0])).length},
DATE:a=>{if(a.length!=3)err(Y);const[y,m,d]=a.map(ia);const s=(Date.UTC(y,m-1,d)-EP)/864e5;if(s<61||s>2958465)err(U);return s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){switch(n[0]){case'l':return n[1];case'R':return n[1]==n[2]&&n[3]==n[4]?get(n[1],n[3]):err(Y);case'n':return err(G);case'u':{const v=ev(n[2]);if(n[1]=='+')return v;return -num(v)||0}case'p':return num(ev(n[1]))/100;case'f':{const f=FN[n[1]];return f?f(n[2]):err(G)}case'b':return bin(n[1],ev(n[2]),ev(n[3]))}}
function bin(op,a,b){if(op=='&')return txt(a)+txt(b);if('<>='.includes(op[0])){const o=ord2(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}const x=num(a),y=num(b),z={'+':x+y,'-':x-y,'*':x*y}[op];if(z!==undefined)return fin(z);if(op=='/')return y==0?err(D):fin(x/y);if(x==0&&y<=0)err(y==0?U:D);const p=x**y;return p!==p?err(U):fin(p)}
const fmt=v=>v===null?'0':v.e||(typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v||0));
return ord.map(ref=>{let v;try{v=get(...cc(ref))}catch(e){v=e}return ref+'\t'+fmt(v)+'\n'}).join('');
}
for(const id of fs.readdirSync(I)){const o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
