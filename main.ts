const {readdirSync,readFileSync,writeFileSync,mkdirSync}=require('node:fs');
function countCur(b){
  let nd=0,sd=0,len=0,prev=0,inc=1,dec=1;
  const n=b.length;
  for(let i=0;i<n;i++){
    const c=b[i];
    if(c===10){
      nd+=inc;
      if(len!==1)sd+=dec;
      len=0;inc=1;dec=1;
    }else{
      if(len){
        if(c<prev)inc=0;
        if(c>=prev)dec=0;
      }
      prev=c;len++;
    }
  }
  if(len){nd+=inc;if(len!==1)sd+=dec;}
  return nd+' '+sd;
}
function countSkip(b){
  let nd=0,sd=0,start=0;const n=b.length;
  while(start<n){
    let end=b.indexOf(10,start);if(end<0)end=n;
    const len=end-start;
    if(len===0){nd++;sd++;}
    else if(len===1){nd++;}
    else{
      let prev=b[start],c=b[start+1],ok=1;
      if(c<prev){prev=c;for(let i=start+2;i<end;i++){c=b[i];if(c>=prev){ok=0;break;}prev=c;}sd+=ok;}
      else{prev=c;for(let i=start+2;i<end;i++){c=b[i];if(c<prev){ok=0;break;}prev=c;}nd+=ok;}
    }
    start=end+1;
  }
  return nd+' '+sd;
}
function count(b){
  const n=b.length;
  if(n<16384)return countCur(b);
  let lf=0;
  const w=4096,mid=(n>>1)-2048,tail=n-w;
  for(let i=0;i<w;i++)if(b[i]===10)lf++;
  for(let i=mid;i<mid+w;i++)if(b[i]===10)lf++;
  for(let i=tail;i<n;i++)if(b[i]===10)lf++;
  return (12288/(lf+1)>24)?countSkip(b):countCur(b);
}
const idir=process.env.MAKEFUN_INPUT_DIR||'/input';
const odir=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const name=readdirSync(idir)[0];
const ans=count(readFileSync(idir+'/'+name));
try{writeFileSync(odir+'/'+name.slice(0,-2)+'out',ans);}
catch(e){mkdirSync(odir,{recursive:true});writeFileSync(odir+'/'+name.slice(0,-2)+'out',ans);}
