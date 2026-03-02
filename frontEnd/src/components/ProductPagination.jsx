import React,{useState,useEffect, useRef, useContext} from 'react'

import { Field, FieldLabel } from "@/components/ui/field"
import { Select, SelectContent, SelectGroup, SelectItem,SelectTrigger,SelectValue,} from "@/components/ui/select"
import { Pagination, PaginationContent, PaginationItem, PaginationNext, PaginationPrevious,} from "@/components/ui/pagination"
import { productDataContext } from '../features/dataFetching/productDataContext'

function ProductPagination() {
        const pageRef = useRef(0)
        const {limit,skip,setSkip,setLimit,products,totalItems} = useContext(productDataContext)
        
        useEffect(()=>{
            pageRef.current = Math.floor(skip/limit)
        },[limit,skip])
    
        const handleLimitChange = (newLimit)=>{
            let currentPage = pageRef.current
            setLimit(newLimit)
            setSkip(currentPage*parseInt(newLimit))
        }
        const handleSkipDec =() => {
            if(pageRef.current > 0){
                pageRef.current -= 1
                setSkip(pageRef.current * limit)
            }
        }
        const handleSkipInc = () => {
            
            let maxpage = Math.floor(totalItems/limit)
            if(pageRef.current < maxpage){
                pageRef.current += 1
                setSkip(pageRef.current * limit)
            }
        }
  return (
    <>
    <div className="flex items-center justify-end">
      <Field orientation="horizontal" className="w-fit">
        <FieldLabel htmlFor="select-rows-per-page">Items per page</FieldLabel>
        <Select defaultValue="30" value={String(limit)} onValueChange={value => handleLimitChange(value)}>
          <SelectTrigger className="w-20" id="select-rows-per-page">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="start">
            <SelectGroup >
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="25">25</SelectItem>
              <SelectItem value="40">40</SelectItem>
              <SelectItem value="50">50</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>
      <Pagination className="mx-0 w-auto">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious onClick={handleSkipDec}/>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext onClick={handleSkipInc} />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
    </>
  )
}

export default ProductPagination