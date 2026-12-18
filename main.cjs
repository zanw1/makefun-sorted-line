const fs=require('node:fs');
function D(b){let nd=0,sd=0,i=0,c;const n=b.length;
while(i<n){if(b[i]===10){nd++;sd++;i++;continue}
let p=b[i++];if(i>=n){nd++;break}c=b[i];
if(c===10){nd++;i++;continue}
if(c<p){p=c;i++;while(i<n&&(c=b[i])!==10&&c<p){p=c;i++}
if(i>=n){sd++;break}if(b[i]===10){sd++;i++;continue}}
else{p=c;i++;if(p>10){while(i<n&&(c=b[i])>=p){p=c;i++}}
else while(i<n&&(c=b[i])!==10&&c>=p){p=c;i++}
if(i>=n){nd++;break}if(b[i]===10){nd++;i++;continue}}
while(i<n&&b[i]!==10)i++;if(i<n)i++}
return nd+' '+sd}
let V=null;
function W(b,i,e,d){const o=b.byteOffset;let p=b[i-1];
if(!V||V.buffer!==b.buffer)V=new Uint32Array(b.buffer,0,(o+b.length)>>2);
while(i<e&&((o+i)&3)){const c=b[i];if(d?c>=p:c<p)return 0;p=c;i++}
if(i<e){const c=b[i];if(d?c>=p:c<p)return 0}
while(i+8<=e){const w=V[(o+i)>>2]|0,bb=((w>>>8)|(b[i+4]<<24))|0;
const lo=(((w&0x7f7f7f7f)|0x80808080)-((bb&0x7f7f7f7f)+0x01010101))&0x80808080;
const gt=((w&~bb&0x80808080)|(~(w^bb)&lo))&0x80808080;
if(d?gt!==(0x80808080|0):gt!==0)return 0;i+=4}
p=b[i-1];for(;i<e;i++){const c=b[i];if(d?c>=p:c<p)return 0;p=c}
return 1}
function S(b){let nd=0,sd=0,s=0;const n=b.length;
while(s<n){let e=b.indexOf(10,s);if(e<0)e=n;const L=e-s;
if(L<2){nd++;if(L<1)sd++}
else{const d=b[s+1]<b[s];let ok=1,i=s+1,p=b[s];
const g=L>=64?s+9:e;
for(;i<g;i++){const c=b[i];if(d?c>=p:c<p){ok=0;break}p=c}
if(ok&&L>=64)ok=W(b,i,e,d);
if(d)sd+=ok;else nd+=ok}
s=e+1}
return nd+' '+sd}
// Route only near-line-free inputs to the sparse SWAR path; the dense
// direction-locked pass wins everywhere else on Node 22 cold starts.
function C(b){const n=b.length;if(n<16384)return D(b);
let lf=0;const w=1024,m=(n>>1)-512,t=n-w;
for(let i=0;i<w;i++)if(b[i]===10)lf++;
if(lf<=2)for(let i=m;i<m+w;i++)if(b[i]===10)lf++;
if(lf<=2)for(let i=t;i<n;i++)if(b[i]===10)lf++;
return lf<=2?S(b):D(b)}
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const nm=fs.readdirSync(I)[0];
fs.writeFileSync(O+'/'+nm.slice(0,-2)+'out',C(fs.readFileSync(I+'/'+nm)));
process.exit(0);
