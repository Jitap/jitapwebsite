'use client';
import {useEffect} from 'react';

export function IdentityReturnHandoff({target}:{target:string|null}){
 useEffect(()=>{if(target)window.location.replace(target)},[target]);
 return <main style={{minHeight:'60vh',display:'flex',flexDirection:'column',alignItems:'center',
  justifyContent:'center',gap:12,padding:24,textAlign:'center',fontFamily:'system-ui, sans-serif'}}>
  <h1 style={{fontSize:22,margin:0}}>Thanks, your identity check is done</h1>
  <p style={{margin:0,color:'#555'}}>Return to the JiTap app to see your verification status. You can close this page.</p>
  {target?<a href={target} style={{color:'#00a651',fontWeight:700}}>Open the JiTap app</a>:null}
 </main>;
}
