import { BASE_URL } from "../utils/config";

const getData = async(endpoint="")=>{
    try{
        const response = await fetch(`${BASE_URL}/${endpoint}`)

        if(!response.ok){
            throw new Error('Error while fetching')
        }
        const data  = await response.json()
        return data    
    }
    catch(e){
        console.log('error',e)
        throw e
    }
} 
export {getData};


//Mistakes
// 1. wasn't returning the data but only promises.
// 2. was consoling the data and converting the data first while waiting in await.