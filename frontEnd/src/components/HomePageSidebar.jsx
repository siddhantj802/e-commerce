// HomePageSidebar.jsx
import React, { useState,useEffect, useContext } from 'react'
import { Sidebar, SidebarContent, SidebarGroup, SidebarHeader,SidebarFooter } from '@/components/ui/sidebar'
import {Button} from '@/components/ui/button'
import { getData } from '../services/productApi'
import { productDataContext } from '../features/dataFetching/productDataContext'

function HomePageSidebar() {

  const {updateCategory,resetFilter,categoryData} = useContext(productDataContext)
return (
    <Sidebar className=" top-[10vh] h-[calc(100vh-10vh)] border-r"> 
      <SidebarHeader className="text-(--header-dark) p-2 text-xl italic underline underline-offset-1">Filter</SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <div className="p-1 text-sm text-(--header-dark) font-medium">
            { categoryData?.map((cat,index)=>(
            <ol key={index}>
              <li key={index}>
                <button className='cursor-pointer text-md transition-all duration-200 
                hover:bg-(--header-bg) hover:scale-105 hover:text-white px-4 py-2 rounded-md'
                onClick={()=>updateCategory(cat)}
                >
                {cat}</button></li>
            </ol>
              ))}
          </div>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
              <Button onClick={resetFilter}>Reset</Button>
      </SidebarFooter>
    </Sidebar>
  )
}

export default HomePageSidebar