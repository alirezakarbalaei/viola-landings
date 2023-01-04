import { useState, useEffect } from 'react';
import axios from 'axios';

// axios.defaults.baseURL = "https://violapayment.com/api"
axios.defaults.baseURL = "http://localhost:8000/api"

export const useAxios = (axiosParams) => {
    const [ response, setResponse] = useState(undefined)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(true)

    const fetchData = async () => {
      try{
        const result = await axios.request(params)
        setResponse(result.data)
      }
      catch(err) {
        setError(err)
      } finally {
        setLoading(false)
      }

    useEffect(() => {
        fetchData(axiosParams)
    },[])

    // custom hook returns value
    return { response, error, loading }
}

}