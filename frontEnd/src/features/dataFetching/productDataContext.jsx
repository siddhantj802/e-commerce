import { useContext,createContext,useState,useEffect,useCallback } from "react";
import { getData } from "../../services/productApi";

export const productDataContext = createContext()
export const ProductDataProvider = ({children}) => {
  const [products , setProducts] = useState([])
  const [limit,setLimit] = useState(30)
  const [skip , setSkip] = useState(0)
  const [searchParams , setSearchParams] = useState('')
  const [category , setCategory] = useState('')
  const [totalItems , setTotalItems] = useState(0)
  const [categoryData , setCategoryData] = useState([])
  const fetchProducts = useCallback(async ()=> {
    try{
        let endpoint = ''
        if(searchParams){
            endpoint = `search?q=${searchParams}&limit=${limit}&skip=${skip}`;
        }
        else if(category){
            endpoint = `category/${category}?limit=${limit}&skip=${skip}`;
        }else{
            endpoint = `?limit=${limit}&skip=${skip}`;
        }
        const fetchedData = await getData(endpoint)
        setProducts(fetchedData.products || [])
        setTotalItems(fetchedData.total || 0)
    }catch(e){
        console.log('Error from Fetching Context',e)
    }
  },[limit,skip,category,searchParams])
  
  useEffect(()=>{
    fetchProducts()
    },[fetchProducts])
  
  
  const fetchCategoryList = useCallback(async ()=>{
     try{
        const data = await getData('/category-list')
            setCategoryData(data)
        }catch(e){
            console.log("Error fetching Category list",e)
        }
     })
  
  useEffect(()=>{
    fetchCategoryList()
    },[])

    const updateCategory = (cat)=>{
        setCategory(cat)
        setSearchParams('')
        setSkip(0)
    }
    const updateSearch=(query)=>{
        setSearchParams(query)
        setCategory('')
        setSkip(0)
        }
    const resetFilter = ()=>{
        setLimit(30)
        setSkip(0)
        setCategory('')
        setSearchParams('')
    }
    return(
        <productDataContext.Provider value={{
            products,limit,skip,setSkip,setLimit,updateSearch,
            updateCategory,searchParams,category,resetFilter,totalItems,categoryData
        }}>
            {children}
        </productDataContext.Provider>
    )
}