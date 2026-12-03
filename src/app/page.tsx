import type {Metadata} from 'next';
import {CommunitiesHome} from '@/components/CommunitiesHome';
export const metadata:Metadata={title:'JiTap Communities — Smarter communities. Safer living.',description:'Connected residential community operations, visitor access, resident management, billing, governance and maintenance.',alternates:{canonical:'https://www.jitap.app/'},openGraph:{title:'JiTap Communities',description:'Smarter communities. Safer living. Connected people.',url:'https://www.jitap.app/'}};
export default function Home(){return <CommunitiesHome/>}
