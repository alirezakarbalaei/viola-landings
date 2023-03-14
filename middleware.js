import { NextResponse } from "next/server";
export default function middleware(req) {
    let verify = req.cookies.get('ViolaToken');
    let url = req.url;
    // set to !verify after edit
    if(!verify && url.includes('/userpanel') ) {
        return NextResponse.redirect('https://violapay.com/auth');
    }
    

    if(verify && url === 'https://violapay.com/' ) {
        return NextResponse.redirect('https://violapay.com/auth');
}
}