import { NextResponse } from "next/server";
import axios from 'axios'
export default function middleware(req) {
    let verify = req.cookies.get('ViolaToken');
    let url = req.url;
    // set to !verify after edit
    if(!verify && url.includes('/userpanel') ) {
        return NextResponse.redirect(process.env.REACT_APP_AUTH);
    }
    

    if(verify && url === process.env.REACT_APP_ROOT ) {
        return NextResponse.redirect(process.env.REACT_APP_AUTH);
}
}