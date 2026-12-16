import {readdirSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs';
function count(b){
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
const idir=process.env.MAKEFUN_INPUT_DIR||'/input';
const odir=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const name=readdirSync(idir)[0];
const ans=count(readFileSync(idir+'/'+name));
mkdirSync(odir,{recursive:true});
writeFileSync(odir+'/'+name.slice(0,-2)+'out',ans);
