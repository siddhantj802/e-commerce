import React from 'react'
import { AuthProvider } from '../features/Auth/AuthContext'
import { ProductDataProvider } from '../features/dataFetching/productDataContext.jsx'
import { store } from '../store.js'
import {Provider} from 'react-redux'

export const AppProvider = ({children}) => {
  return (
    <Provider store={store}>
      <AuthProvider>
        <ProductDataProvider>
                {children}
            </ProductDataProvider>
        </AuthProvider>
    </Provider>
  )
}

