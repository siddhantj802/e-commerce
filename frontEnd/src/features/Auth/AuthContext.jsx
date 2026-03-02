import { createContext, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import {fetchCartData} from '../../redux/features/cartSlice'
export const AuthContext = createContext()

export const AuthProvider = ({children})=>{
    const[user , setUser] = useState(null)
    const dispatch = useDispatch()
    useEffect(()=>{
        const savedToken = localStorage.getItem('token')
        const savedUser = localStorage.getItem('user')
        if(savedToken && savedUser){
            setUser(JSON.parse(savedUser))
        }},[])
    const login = async(username , password)=>{
        const response = await fetch('https://dummyjson.com/auth/login',{
        method:'POST',
        headers: { 'Content-Type': 'application/json' },
        body:JSON.stringify({username,password})
    })
        
    const data = await response.json()
    
    if(response.ok){
        localStorage.setItem('token',data.accessToken)
        localStorage.setItem('user',JSON.stringify(data))
        setUser(data)
        //console.log(data)
        dispatch(fetchCartData(data.id));
        return {success:true}
    }else{return {success: false, error: data.message}
    } }
    const logout =()=>{
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        setUser(null)
    }
    return(
        <AuthContext.Provider value={{user,login,logout}}>
            {children}
        </AuthContext.Provider>
    )
}