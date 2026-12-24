import React from 'react';
const paths={
 star:<><path d="m12 1.5 2.4 7.8L22.5 12l-8.1 2.7-2.4 7.8-2.4-7.8L1.5 12l8.1-2.7Z"/><path d="m4 4 3 3m10 10 3 3m0-16-3 3M7 17l-3 3"/></>,
 tree:<><path d="m12 3 5 7h-3l5 6H5l5-6H7Z"/><path d="M12 16v5"/></>,
 spark:<><path d="m9 5 1.8 5.2L16 12l-5.2 1.8L9 19l-1.8-5.2L2 12l5.2-1.8Z"/><path d="m18 2 1 3 3 1-3 1-1 3-1-3-3-1 3-1Z"/></>,
 firework:<path d="M12 2v5m0 4h.01M5.6 4.6l3.6 3.6M2 11h5m10 0h5m-3.6-6.4-3.6 3.6M5.6 17.4l3.6-3.6m5.6 0 3.6 3.6M12 15v7"/>,
 sliders:<><path d="M4 6h6m4 0h6M4 12h2m4 0h10M4 18h9m4 0h3"/><circle cx="12" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="15" cy="18" r="2"/></>,
 album:<><rect x="3" y="5" width="17" height="15" rx="2"/><circle cx="8" cy="10" r="1.4"/><path d="m4 17 4-3 3 2 4-5 5 6M7 2h14"/></>,
 gift:<><path d="M4 11v9h16v-9M3 7h18v4H3zM12 7v13"/><path d="M12 7H8.9A2.4 2.4 0 1 1 11 3.5L12 7Zm0 0h3.1A2.4 2.4 0 1 0 13 3.5L12 7Z"/></>,
 full:<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>,
 hand:<><path d="M7 12V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v6-4a1.5 1.5 0 0 1 3 0v7c0 4.2-2.5 7.5-6.5 7.5-2.3 0-4.2-1.1-5.8-3.4L3 13c-1-1.6 1-3.2 2.2-2L7 13"/></>,
 sound:<><path d="M3 10h4l5-4v12l-5-4H3Zm12-2a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/></>,
 mute:<><path d="M3 10h4l5-4v12l-5-4H3Zm13-1 5 6m0-6-5 6"/></>,
 play:<path d="m8 5 11 7-11 7z" fill="currentColor" stroke="none"/>,
 pause:<><path d="M8 5v14m8-14v14" strokeWidth="3"/></>,
 next:<><path d="m6 6 9 6-9 6Z" fill="currentColor" stroke="none"/><path d="M18 6v12"/></>,
 close:<path d="m6 6 12 12M18 6 6 18"/>,minus:<path d="M5 12h14"/>,plus:<path d="M5 12h14M12 5v14"/>,
 link:<><path d="m9 15 6-6m-4-2 2-2a4 4 0 0 1 6 6l-2 2m-4 4-2 2a4 4 0 0 1-6-6l2-2"/></>,
 mouse:<><rect x="6" y="2" width="12" height="19" rx="6"/><path d="M12 3v6"/></>,
 orbit:<><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-27 12 12)"/><circle cx="12" cy="12" r="4.8"/></>,
 zoom:<><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5M7 10h6m-3-3v6"/></>,
 upload:<><path d="M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5"/></>,
 camera:<><rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10 6-3v10l-6-3"/></>,
 headphones:<><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="12" width="4" height="8" rx="2"/><rect x="17" y="12" width="4" height="8" rx="2"/></>,
 eye:<><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="2.8"/></>,
};
export function Icon({name,size=18,...p}){return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>{paths[name]}</svg>}

