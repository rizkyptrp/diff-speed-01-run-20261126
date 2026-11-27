const K=0,D=1,I=2;
function S(t){const p=t.split("\n"),e=t.length>0&&t.charCodeAt(t.length-1)===10;return{p:p,n:t.length===0?0:e?p.length-1:p.length,e:e}}
export function run(u){
if(u===null||typeof u!=="object"||typeof u.old!=="string"||typeof u.new!=="string")throw new TypeError("makefun-diff: the input is { old, new }, two strings");
const A=S(u.old),B=S(u.new),P=A.p,Q=B.p,n=A.n,m=B.n,M=new Map();
let T=0;
const a=new Int32Array(n);
for(let i=0;i<n;i++){const s=P[i];let d=M.get(s);if(d===void 0){d=T++;M.set(s,d)}a[i]=d}
const b=new Int32Array(m);
for(let j=0;j<m;j++){const s=Q[j];let d=M.get(s);if(d===void 0){d=T++;M.set(s,d)}b[j]=d}
const g=n>0&&!A.e,h=m>0&&!B.e;
if(g&&h){if(P[n-1]===Q[m-1]){const d=T++;a[n-1]=d;b[m-1]=d}else{a[n-1]=T++;b[m-1]=T++}}else if(g)a[n-1]=T++;else if(h)b[m-1]=T++;
let p=0;while(p<n&&p<m&&a[p]===b[p])p++;
let s=0;while(s<n-p&&s<m-p&&a[n-1-s]===b[m-1-s])s++;
const N=n-p-s,W=m-p-s;
const A2=new Int32Array(N+1);A2.set(a.subarray(p,n-s));A2[N]=-1;
const B2=new Int32Array(W+1);B2.set(b.subarray(p,m-s));B2[W]=-2;
const o=new Uint8Array(N+W);
let t=N+W,D2=0,k2=0;
if(N>0||W>0){
const V=[];
let x=0,y=0;while(A2[x]===B2[y]){x++;y++}
const v0=new Int32Array(1);v0[0]=x;V.push(v0);
let f=x>=N&&y>=W;
for(let d=1;!f;d++){
const q=V[d-1],c=new Int32Array(2*d+1);
{const v=q[0];let r=-2;if(v!==-1&&v+d-1<W)r=v;
if(r!==-2){x=r;y=x+d;while(A2[x]===B2[y]){x++;y++}c[0]=x;if(x>=N&&y>=W){D2=d;k2=-d;f=true}}else c[0]=-1}
for(let k=-d+2,j=2;k<=d-2&&!f;k+=2,j+=2){
let r=-2;const z=q[j-2];if(z!==-1&&z<N)r=z+1;
let e2=-2;const w=q[j];if(w!==-1&&w-k-1<W)e2=w;
if(r===-2&&e2===-2){c[j]=-1;continue}
x=r>=e2?r:e2;y=x-k;while(A2[x]===B2[y]){x++;y++}c[j]=x;
if(x>=N&&y>=W){D2=d;k2=k;f=true}
}
if(!f){const v=q[2*d-2];let r=-2;if(v!==-1&&v<N)r=v+1;
if(r!==-2){x=r;y=x-d;while(A2[x]===B2[y]){x++;y++}c[2*d]=x;if(x>=N&&y>=W){D2=d;k2=d;f=true}}else c[2*d]=-1}
V.push(c)
}
let d=D2,k=k2;x=N;y=W;
while(d>0){
const q=V[d-1];let r=-2,e2=-2;
if(k-1>=-(d-1)){const v=q[k+d-2];if(v!==-1&&v<N)r=v+1}
if(k+1<=d-1){const v=q[k+d];if(v!==-1&&v-k-1<W)e2=v}
const z=r>=e2;let X,Y,Z,J;
if(z){X=r;Y=r-k;Z=r-1;J=Z-(k-1)}else{X=e2;Y=e2-k;Z=e2;J=Z-(k+1)}
while(x>X){x--;y--;o[--t]=K}
if(z){x--;o[--t]=D}else{y--;o[--t]=I}
x=Z;y=J;k=z?k-1:k+1;d--
}
while(x>0){x--;y--;o[--t]=K}
}
const R=[];
if(p>0)R.push([K,p]);
for(let i=t;i<N+W;){const k=o[i];let j=i+1;while(j<N+W&&o[j]===k)j++;R.push([k,j-i]);i=j}
if(s>0)R.push([K,s]);
const C=[];
let O=0,E=0,F=0,G=0;
for(const[k,c]of R){
if(k===K){O+=c;E+=c;continue}
let z=C[C.length-1];
if(z===void 0||z.o+z.d!==O||z.p+z.i!==E){z={o:O,p:E,d:0,i:0};C.push(z)}
if(k===D){z.d+=c;O+=c;F+=c}else{z.i+=c;E+=c;G+=c}
}
const H=[];
for(const c of C){const h=H[H.length-1],q=h!==void 0?h[h.length-1]:void 0;
if(q!==void 0&&c.o-(q.o+q.d)<=6)h.push(c);else H.push([c])}
const U=[`makefun-diff/1 old=${n} new=${m} hunks=${H.length} deleted=${F} inserted=${G}\n`];
const lA=(v,i)=>{U.push(v,P[i],i<n-1||A.e?"\n":"\n%\n")};
const lB=(v,j)=>{U.push(v,Q[j],j<m-1||B.e?"\n":"\n%\n")};
for(const h of H){
const f=h[0],l=h[h.length-1],O2=Math.max(0,f.o-3),E2=f.p-(f.o-O2),a2=Math.min(3,n-(l.o+l.d)),O3=l.o+l.d+a2,E3=l.p+l.i+a2;
U.push(`@ ${O2+1} ${O3-O2} ${E2+1} ${E3-E2}\n`);
let t2=O2;
for(const c of h){
for(;t2<c.o;t2++)lA("=",t2);
for(let i=0;i<c.d;i++)lA("-",c.o+i);
for(let i=0;i<c.i;i++)lB("+",c.p+i);
t2=c.o+c.d
}
for(;t2<O3;t2++)lA("=",t2)
}
return U.join("")
}
