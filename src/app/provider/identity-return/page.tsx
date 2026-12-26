import type {Metadata} from 'next';
import {safeMobileReturnUrl} from '@/lib/mobile-return-url';
import {IdentityReturnHandoff} from './handoff';

export const metadata:Metadata={title:'Return to JiTap',robots:{index:false,follow:false}};
export const dynamic='force-dynamic';

// Didit sends mobile app sessions here after the check. The page hands the
// provider back to the app; the app then re-checks the real Didit status.
export default async function IdentityReturnPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
 const params=await searchParams;
 const target=safeMobileReturnUrl(typeof params.return==='string'?params.return:null);
 return <IdentityReturnHandoff target={target}/>;
}
