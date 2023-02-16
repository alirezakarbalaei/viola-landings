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
    setAuthenticated(null)
    setOpenPopper(false)
    router.push('/')
   }

    useEffect(() => {

        (
            async function(){
                try{
                    const res = await axios.get('http://sample.localhost/api/panel/profile')
                    await setUserAuth({
                        nationalCodeVerify: res.data.userInformations.nationalcode_verify,
                        authenticated: res.data.success,
                        authLvl: res.data.userInformations.customers,
                        userAddress: res.data.userAddress,
                        userBanks: res.data.userBanks,
                        userInformation: res.data.userInformations
                     })
                }
                catch(err){
               console.log("error inside useAuth: ", err)
                }finally{
                    setLoading(false)
                }
            }
        )()

    },[userAuth])

    return {openPopper,
         setOpenPopper,
         logOut,
             error,
              loading,
            }
}

export default useAuth;