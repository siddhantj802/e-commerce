import React, { useEffect,useState,useContext } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import shopIcon from '../assets/shopping-bag.svg'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {ShoppingCart,CircleUserRound,Search, LogOut} from 'lucide-react'
import './NavBar.css'
import useDebounce from '../hooks/useDebounce'
import { productDataContext } from '../features/dataFetching/productDataContext'
import { AuthContext } from '../features/Auth/AuthContext'

function NavBar() {
    const items = useSelector(state => state.cart.items);
    
    //const totalPrice = items.cart.reduce((a,b)=> a+b.price,0)
    const [searchTerm , setSearchTerm] = useState('')
    const debouncedValue = useDebounce(searchTerm , 100)
    const {updateSearch,searchParams} = useContext(productDataContext)
    const {logout,user} = useContext(AuthContext)
    const navigate = useNavigate()
    useEffect(()=>{
      if(debouncedValue){
        updateSearch(debouncedValue || '')
      }else{
        updateSearch('')
        }
    },[debouncedValue])
    const handleSearch = (e) => {
      setSearchTerm(e.target.value)
    }

  return (
    <>
    <nav>
    <div className='fixed top-0 left-0 w-full bg-(--header-bg) text-(--text-primary) h-[10vh] flex p-5 justify-between items-center z-50'>
        <div className="flex items-center font-extrabold italic w-[30%]">
            <img src={shopIcon} alt="bag-icon" onClick={()=>navigate('/')}/>
            <h3>MYB</h3>
        </div>

        {/* <h3>Items Added: {items.cart.length}</h3> */}
        {/* <h3> Total price:Rs{Math.round(totalPrice, 2)}</h3> */}
<div className="flex justify-end w-[70%] mr-5">
  <InputGroup className="max-w-60 text-(--text-primary)  mr-5">
    <InputGroupInput 
    className="text-(--text-primary) placeholder:text-(--text-primary)" 
    placeholder="Search..." 
    value={searchParams}
    onChange={handleSearch}
    />
      <InputGroupAddon>
          <Search className="text-(--text-primary)"/>
    </InputGroupAddon>
  </InputGroup>
    <ShoppingCart size={32} className='text-(--text-primary)' />
  <div className="relative mr-6.25">

    {
      items[0]?.products.length > 0 && (
        <sup className="absolute -top-2 -right-2 bg-[#6A5ACD] text-(--text-primary) rounded-full w-5 h-5 flex items-center justify-center text-xs">
          {items[0].products.length === 0 ? 0 : items[0].products.length}
        </sup>
      )
    }
  </div>
  {
      user != null ?<LogOut size={32} className='text-(--text-primary)' onClick={logout}/> :
      <CircleUserRound size={32} className='text-(--text-primary)' onClick={()=>navigate('/login')}/>
  }
  </div>
  </div>
    </nav>
    <Outlet/>
    </>
  )
}

export default NavBar