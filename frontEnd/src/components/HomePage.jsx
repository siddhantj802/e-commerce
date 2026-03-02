//Mistakes
// 1. Was destructing and iterating an object and not an array.
// 2. Using {} inside array which symbolizes arrow function and not returning anything
// then switched to () whcih explicitly returns the result
import React,{useState,useEffect, useRef,useContext} from 'react'
import {Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle,} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {Button} from '@/components/ui/button'
import {Skeleton} from '@/components/ui/skeleton'
import { useNavigate } from "react-router";
import { useDispatch } from 'react-redux'
import { addItem } from '../redux/features/cartSlice'
import HomePageSidebar from './HomePageSidebar'
import {SidebarProvider} from '@/components/ui/sidebar'
import '../styles/HomePage.css'
import { productDataContext } from '../features/dataFetching/productDataContext';
import { AuthContext } from '../features/Auth/AuthContext';
function HomePage() {
  let navigate = useNavigate()
  const dispatch = useDispatch()
  const {products} = useContext(productDataContext)
  const {user} = useContext(AuthContext)
  const handleClick = (item)=>{
    if(!user){
      navigate('/login')
      alert("Login First")
      return
    }
    dispatch(addItem(item))
  }
    return (
    <>
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <HomePageSidebar onCategoryChange onCategoryFilter />
      <main className="flex-1 pt-[10vh] mt-5">
    <div className= "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">    
    { products?.map((item , index) => (
    <Card key={item.id} className="relative mx-auto w-[75%] max-w-sm pt-1 mb-3">
      <div className="absolute inset-0 z-30 aspect-video bg-black/35" />

      <img
        src={item.images}
        alt="Product img"
        loading="lazy"
        className="relative z-20 aspect-video w-full object-cover brightness-60 grayscale dark:brightness-40"
      />
      <CardHeader>
         <Skeleton className="h-4 w-2/3" />
        <CardAction>
          <Badge variant="secondary">{item.rating}</Badge>
          <Badge variant="secondary">{item.price}</Badge>
          <Badge variant="secondary">{item.id}</Badge>
        </CardAction>
        <CardTitle className="line-clamp-1">{item.title}</CardTitle>
    </CardHeader>
        <CardDescription className="p-2 line-clamp-3">{item.description}</CardDescription>
      <CardFooter>
        <Button className="w-full" onClick={()=> handleClick(item)}>Add to Cart</Button>
      </CardFooter>
    </Card>   
    ))}
    </div>
    </main>
    </div>
    

    </SidebarProvider>
    </>
  )
}

export default HomePage