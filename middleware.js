import { NextResponse } from "next/server";
import axios from 'axios'
export default function middleware(req) {
    let verify = req.cookies.get('ViolaToken');
    let url = req.url;
    // set to !verify after edit
    if(!verify && url.includes('/userpanel') ) {
        return NextResponse.redirect('http://sample.localhost/auth');
    }
    

    if(verify && url === 'http://sample.localhost/' ) {
        return NextResponse.redirect('http://sample.localhost/auth');
}
}