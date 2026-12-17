const {readdirSync,readFileSync,writeFileSync}=require('node:fs');
function countDir(b){
  let nd=0,sd=0,i=0;const n=b.length;
  while(i<n){
    if(b[i]===10){nd++;sd++;i++;continue;}
    let prev=b[i];i++;
    if(i>=n){nd++;break;}
    if(b[i]===10){nd++;i++;continue;}
    const c=b[i];
    if(c<prev){
      prev=c;i++;
      while(i<n&&b[i]!==10&&b[i]<prev){prev=b[i];i++;}
      if(i>=n){sd++;break;}
      if(b[i]===10){sd++;i++;continue;}
    }else{
      prev=c;i++;
      while(i<n&&b[i]!==10&&b[i]>=prev){prev=b[i];i++;}
      if(i>=n){nd++;break;}
      if(b[i]===10){nd++;i++;continue;}
    }
    while(i<n&&b[i]!==10)i++;
    if(i<n)i++;
  }
  return nd+' '+sd;
}
function countSkip(b){
  let nd=0,sd=0,start=0,view=null;const n=b.length,off=b.byteOffset;
  while(start<n){
    let end=b.indexOf(10,start);if(end<0)end=n;
    const len=end-start;
    if(len===0){nd++;sd++;}
    else if(len===1){nd++;}
    else{
      const desc=b[start+1]<b[start];
      let ok=1,i=start+1,prev=b[start];
      if(len>=64){
        if(!view)view=new Uint32Array(b.buffer,0,(off+n)>>2);
        while(i<end&&((off+i)&3)){const c=b[i];if(desc?c>=prev:c<prev){ok=0;break;}prev=c;i++;}
        if(ok&&i>start+1&&i<end){const c=b[i];if(desc?c>=prev:c<prev)ok=0;}
        while(ok&&i+8<=end){
          const w=view[(off+i)>>2]|0;
          const bb=((w>>>8)|(b[i+4]<<24))|0;
          const loGt=(((w&0x7f7f7f7f)|0x80808080)-((bb&0x7f7f7f7f)+0x01010101))&0x80808080;
          const gt=((w&~bb&0x80808080)|(~(w^bb)&loGt))&0x80808080;
          if(desc?(gt!==(0x80808080|0)):(gt!==0)){ok=0;break;}
          i+=4;
        }
        if(ok){prev=b[i-1];for(;i<end;i++){const c=b[i];if(desc?c>=prev:c<prev){ok=0;break;}prev=c;}}
      }else{
        for(;i<end;i++){const c=b[i];if(desc?c>=prev:c<prev){ok=0;break;}prev=c;}
      }
      if(desc)sd+=ok;else nd+=ok;
    }
    start=end+1;
  }
  return nd+' '+sd;
}
function count(b){
  const n=b.length;
  if(n<16384)return countDir(b);
  let lf=0;
  const w=4096,mid=(n>>1)-2048,tail=n-w;
  for(let i=0;i<w;i++)if(b[i]===10)lf++;
  if(lf<=307)for(let i=mid;i<mid+w;i++)if(b[i]===10)lf++;
  if(lf<=307)for(let i=tail;i<n;i++)if(b[i]===10)lf++;
  return lf<=307?countSkip(b):countDir(b);
}
const idir=process.env.MAKEFUN_INPUT_DIR||'/input';
const odir=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const name=readdirSync(idir)[0];
writeFileSync(odir+'/'+name.slice(0,-2)+'out',count(readFileSync(idir+'/'+name)));
