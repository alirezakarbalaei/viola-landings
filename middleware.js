import { NextResponse } from "next/server";
import axios from 'axios'
export default function middleware(req) {
    // const authStatus = async () => {
    //     const res = await fetch('http://sample.localhost/api/panel/profile',{method:'get'})
    //     const result = await res.json()
    //     console.log('this is from middleware: ', result)
    // }
    // authStatus()
    let verify = req.cookies.get('ViolaToken');
    // console.log('viola Token:' , verify)
    let url = req.url;
    // set to !verify after edit
    if(!verify && url.includes('/userpanel') ) {
        return NextResponse.redirect('http://sample.localhost/auth');
    }
    

    if(verify && url === 'http://sample.localhost/' ) {
        return NextResponse.redirect('http://sample.localhost/auth');
}
}