import { useEffect, useState } from 'react';
import axios from 'axios';

const useAuth = () => {
    const [authenticated, setAuthenticated] = useState(null)
    const [userInformation, setUserInformation] = useState(null)
    const [userAddress, setUserAddress] = useState(null)
    const [userBanks, setUserBanks] = useState(null)
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(null)
    const [authLvl, setAuthLvl] = useState(null)

    useEffect(() => {

        (
            async function(){
                try{
                    const res = await axios.get('http://sample.localhost/api/panel/profile')
                    console.log('this is auth response: ', res)
                    setAuthenticated(res.data.success)
                     setUserInformation(res.data.userInformations)
                     setUserBanks(res.data.userBanks)
                     setUserAddress(res.data.userAddress)
                     setAuthLvl(res.data.userInformations.customers)
                }
                catch(err){
                    setError(err)
                }finally{
                    setLoading(false)
                }
            }
        )()

    },[])

    return {authenticated,userInformation, userBanks, userAddress, authLvl, error, loading}
}

export default useAuth;