import fs from'node:fs';
const[EV,ED,ER,EN,EA,EU,EC]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const isE=v=>v&&typeof v=='object'&&'e' in v,fin=x=>isFinite(x)?x:EU;
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const num=v=>typeof v=='number'||typeof v=='boolean'||v===null?+v:isE(v)?v:(m=NR.exec(v))?+m[1]/(m[2]?100:1):EV;
const txt=v=>typeof v=='string'?v:v===null?'':isE(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+Number(v.toPrecision(15));
const bln=v=>typeof v=='boolean'?v:isE(v)?v:v===null?false:typeof v=='number'?!!v:/^true$/i.test(v)?true:/^false$/i.test(v)?false:EV;
const rz=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ord=(a,b)=>{let x=rz(a),y=rz(b);if(a===null)a=[0,'',false][y],x=y;if(b===null)b=[0,'',false][x],y=x;if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const EO=-2209161600000;
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]+\$?\d+(?::\$?[A-Z]+\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
let T,I,RF,m;
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const op=v=>T[I]&&T[I][5]==v;
const lv=(nx,ops)=>()=>{let a=nx();while(T[I]?.[5]&&ops.includes(T[I][5][0]))a=[5,T[I++][5],a,nx()];return a};
function prim(){const t=T[I++];if(t[1]!==undefined)return[0,+t[1]];if(t[2]!==undefined)return[0,t[2].slice(1,-1).replaceAll('""','"')];if(t[3]!==undefined){const q=t[3].replaceAll('$','').split(':'),a=cc(q[0]),b=cc(q[1]||q[0]);const g=[1,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1]),q.length>1];RF.push(g);return g}if(t[4]!==undefined){const w=t[4].toUpperCase(),A=[];if(!op('('))return[0,({TRUE:true,FALSE:false})[w]??EN];for(I++;!op(')');op(',')&&I++)A.push(cmp());I++;return[4,w,A]}const e=cmp();I++;return e}
const pu=()=>{let s=0;for(;op('-')||op('+');)s^=T[I++][5]=='-';let a=prim();for(;op('%');I++)a=[3,a];return s?[2,a]:a};
const cmp=lv(lv(lv(lv(lv(pu,'^'),'*/'),'+-'),'&'),'=<>');
const fmt=v=>isE(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':JSON.stringify(v);
const sheet=t=>{
  const at=[],F=[];
  for(const[,r,s]of t.matchAll(/([A-Z]+\d+)\t([^\n]*)/g)){const[c,rr]=cc(r),f=s[0]=='=';const a=f?(T=[...s.slice(1).matchAll(TR)],I=0,RF=[],cmp()):null;const x=[c,rr,f,a,f?undefined:s[0]=="'"?s.slice(1):({TRUE:true,FALSE:false})[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s),f?RF:null,r];at[rr*32+c]=x;if(f)F.push(x)}
  for(const x of F)x[8]=F.filter(g=>x[5].some(q=>g[0]>=q[1]&&g[0]<=q[3]&&g[1]>=q[2]&&g[1]<=q[4]));
  for(const f of F){const st=new Set(f[8]);for(const x of st){if(x===f){f[7]=1;break}for(const g of x[8])st.add(g)}}
  const val=(c,r)=>{const x=at[r*32+c];return!x?null:!x[2]?x[4]:x[7]?EC:x[4]??(x[4]=ev(x[3]))};
  const cellsOf=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(val(c,r));return o};
  const ea=(A,f)=>{for(const a of A){const q=a[0]==1?a:null;for(const v of q?cellsOf(q):[ev(a)])f(v,q)}};
  const look=(v,L,t)=>{let f=-1,k=0;for(const x of L){if(x!==null&&!isE(x)&&rz(x)===rz(v)){const o=ord(x,v);if(t==0){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}k++}return f};
  const ia=(A,i)=>{const v=num(ev(A[i]));return isE(v)?v:Math.trunc(v)};
  const ag=(A,f)=>{const o=[];let e;ea(A,(v,q)=>{if(e)return;const x=q?v:num(v);if(isE(x))e=x;else if(typeof x=='number')o.push(x)});return e||f(o,o.reduce((s,v)=>s+v,0))};
  const vr=A=>{const v=ev(A[0]),q=A[1][0]==1?A[1]:null;return isE(v)?v:v===null?EA:!q?EV:[v,q]};
  function side(A,l){const t=txt(ev(A[0])),n=A.length==2?ia(A,1):1,e=e2(t,n);if(e)return e;if(n<0)return EV;return l?t.slice(0,n):t.slice(t.length-n)}
  function part(A,k){const n=ia(A,0);if(isE(n))return n;if(n<61||n>2958465)return EU;const d=new Date(EO+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
  const e2=(a,b)=>isE(a)?a:isE(b)?b:0;
  const FC={IF:'23',VLOOKUP:'34',INDEX:'23',MATCH:'23',LEFT:'12',RIGHT:'12',LEN:'11',DATE:'33',YEAR:'11',MONTH:'11',DAY:'11'};
  const FN={SUM:A=>ag(A,(x,s)=>fin(s)),AVERAGE:A=>ag(A,(x,s)=>x.length?fin(s/x.length):ED),MIN:A=>ag(A,x=>x.length?Math.min(...x):0),MAX:A=>ag(A,x=>x.length?Math.max(...x):0),COUNT:A=>{let n=0;ea(A,(v,q)=>{if(q?typeof v=='number':v!==null&&!isE(num(v)))n++});return n},IF:(A,c=bln(ev(A[0])))=>isE(c)?c:c?ev(A[1]):A.length==3?ev(A[2]):false,VLOOKUP:(A,x=vr(A),col=ia(A,2),ap=A.length==4?bln(ev(A[3])):true)=>{const e=e2(e2(x,col),ap);if(e)return e;const v=x[0],q=x[1];if(col<1)return EV;if(col>q[3]-q[1]+1)return ER;const k=look(v,cellsOf([1,q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?EA:val(q[1]+col-1,q[2]+k)},INDEX:(A,q=A[0][0]==1?A[0]:null,row=ia(A,1),col=A.length==3?ia(A,2):1)=>{if(!q)return EV;const e=e2(row,col);if(e)return e;if(A.length<3&&q[2]==q[4]&&q[3]>q[1]){col=row;row=1}if(row<1||col<1)return EV;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return ER;return val(q[1]+col-1,q[2]+row-1)},MATCH:(A,x=vr(A),t=A.length==3?ia(A,2):1)=>{const e=e2(x,t);if(e)return e;const v=x[0],q=x[1];t=Math.sign(t);if(q[2]!=q[4]&&q[1]!=q[3])return EA;const k=look(v,cellsOf(q),t);return k<0?EA:k+1},CONCAT:A=>{let s='',e;ea(A,v=>{if(e)return;const t=txt(v);if(isE(t))e=t;else s+=t});return e||s},LEFT:A=>side(A,1),RIGHT:A=>side(A,0),LEN:A=>{const t=txt(ev(A[0]));return isE(t)?t:t.length},DATE:(A,y=ia(A,0),m=ia(A,1),d=ia(A,2))=>{const e=e2(e2(y,m),d);if(e)return e;if(y<1900||y>9999)return EU;const s=(Date.UTC(y,m-1,d)-EO)/864e5;return s>=61&&s<=2958465?s:EU},YEAR:A=>part(A,0),MONTH:A=>part(A,1),DAY:A=>part(A,2)};
  const ev=n=>{const[k,o,p,q]=n;if(k==0)return o;if(k==1)return n[5]?EV:val(o,p);if(k<4){const x=num(ev(o));return isE(x)?x:k==2?-x||0:x/100}if(k==4){const c=FC[o];if(c&&(p.length<+c[0]||p.length>+c[1]))return EV;return FN[o]?.(p)??EN}const x=ev(p),y=ev(q),e=e2(x,y);if(e)return e;if(o=='&')return txt(x)+txt(y);if('=<>'.includes(o[0])){const c=ord(x,y);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}const X=num(x),Y=num(y),E=e2(X,Y);if(E)return E;return o=='+'?fin(X+Y):o=='-'?fin(X-Y):o=='*'?fin(X*Y):o=='/'?Y==0?ED:fin(X/Y):X==0&&Y==0?EU:X==0&&Y<0?ED:fin(X**Y)}
  return F.map(x=>x[6]+'\t'+fmt(val(x[0],x[1])??0)+'\n').join('');
}
const{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OU='/output'}=process.env;
for(const id of fs.readdirSync(IN)){const d=OU+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',sheet(fs.readFileSync(IN+'/'+id+'/workbook.txt','utf8')))}
