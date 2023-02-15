import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';
import AuthContext from '../context/AuthContext';

const useAuth = () => {
    const {userAuth, setUserAuth} = useContext(AuthContext)
    const router = useRouter()
    const [openPopper, setOpenPopper] = useState(false)
    const [authenticated, setAuthenticated] = useState(false)
    const [userInformation, setUserInformation] = useState(null)
    const [userAddress, setUserAddress] = useState(null)
    const [userBanks, setUserBanks] = useState(null)
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(false)
    const [authLvl, setAuthLvl] = useState(null)
    const [nationalCodeVerify, setNationalCodeVerify] = useState(null)

   const logOut = async() => {
    axios.post('http://sample.localhost/api/auth/logout')
    setAuthenticated(null)
    setOpenPopper(false)
    router.push('/')
   }
   const fetchAccountPopper = async () => {
    try{
        setLoading(true)
                    const res = await axios.get('http://sample.localhost/api/panel/profile')
                    setAuthenticated(res.data.success)
                }
                catch(err){
                    setError(err)
                }finally{
                    setLoading(false)
                }
   }

    useEffect(() => {

        (
            async function(){
                try{
                    const res = await axios.get('http://sample.localhost/api/panel/profile')
                    setAuthenticated(res.data.success)
                     setUserInformation(res.data.userInformations)
                     setUserBanks(res.data.userBanks)
                     setUserAddress(res.data.userAddress)
                     setAuthLvl(res.data.userInformations.customers)
                     setNationalCodeVerify(res.data.userInformations.nationalcode_verify)
                     setUserAuth({
                        nationalCodeVerify: nationalCodeVerify,
                        authenticated: authenticated,
                        authLvl: authLvl
                     })
                }
                catch(err){
               
                }finally{
                    setLoading(false)
                }
            }
        )()

    },[openPopper,loading,authenticated,authLvl,userAuth])

    return {openPopper,
         setOpenPopper,
         logOut,
         authenticated,
         userInformation,
          userBanks,
           userAddress,
            authLvl,
             error,
              loading,
              fetchAccountPopper,
              nationalCodeVerify
            }
}

export default useAuth;