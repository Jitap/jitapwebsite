// Allow-list for handing a finished Didit check back to the JiTap mobile app.
// Only the app's own scheme (jitap://) or Expo Go (exp://) links to the
// identity-return screen are accepted, so this can never be an open redirect.
export function safeMobileReturnUrl(value:unknown):string|null{
 if(typeof value!=='string'||value.length===0||value.length>500)return null;
 let url:URL;
 try{url=new URL(value)}catch{return null}
 if(url.username||url.password)return null;
 const path=(url.hostname+'/'+url.pathname).replace(/\/+$/,'');
 if(url.protocol!=='jitap:'&&url.protocol!=='exp:')return null;
 return path.endsWith('identity-return')?url.toString():null;
}
