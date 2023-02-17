import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';
import AuthContext from '../context/AuthContext';


const useAuth = () => {
    const {userAuth, setUserAuth} = useContext(AuthContext)
    const router = useRouter()
    const [openPopper, setOpenPopper] = useState(false)
    const [error, setErrpr] = useState(null)
    const [loading, setLoading] = useState(false)

   const logOut = async() => {
    axios.post('http://sample.localhost/api/auth/logout')
    setUserAuth({...userAuth,authenticated:null})
    setOpenPopper(false)
    router.push('/')
   }

    useEffect(() => {

        (
            async function(){
                try{
                    const res = await axios.get('http://sample.localhost/api/panel/profile',{
                        withCredentials: true,    // IMPORTANT!!!
                      })
                    console.log('tru userAuth res: ',res)
                     setUserAuth({
                        nationalCodeVerify: res.data.userInformations.nationalcode_verify || null,
                        authenticated: res.data.success || null,
                        authLvl: res.data.userInformations.customers || null,
                        userAddress: res.data.userAddress || null,
                        userBanks: res.data.userBanks || null,
                        userInformation: res.data.userInformations || null
                     })
                }
                catch(err){
               console.log("error inside useAuth: ", err)
                }finally{
                    setLoading(false)
                }
            }
        )()

    },[])

    return {openPopper,
         setOpenPopper,
         logOut,
             error,
              loading,
            }
}

export default useAuth;