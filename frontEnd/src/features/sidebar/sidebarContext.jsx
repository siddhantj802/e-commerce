import {createContext , useContext} from 'react'

const sidebarContext = createContext()

const  sidebarProvide = ({children})=> {
    return(
    <sidebarContext.Provider>
        {children}
    </sidebarContext.Provider>
    )
}

export default sidebar = () => useContext(sidebarProvide)