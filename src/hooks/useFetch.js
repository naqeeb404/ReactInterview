import { useEffect, useState } from "react"


const useFetch = (url) => {

    const [apiData, setApiData] = useState(null)
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(()=>{

        fetch(url)
        .then(
            (res)=>{
                if(!res.ok){
                    throw new Error("Network Error")
                }
                return res.json();
            }
        )
        .then((data)=>{
            setApiData(data)
        })
        .catch((err)=>setError(err))
        .finally(()=>setLoading(false))



    },[url])



  return (
    [apiData, loading, error]
  )
}

export default useFetch
