import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'   //라이브러리
import { Provider } from 'react-redux'
import store from './store.jsx'

createRoot(document.getElementById('root')).render(
    <Provider store={store}>
    <BrowserRouter future={{ v7_startTransition: true }}>
    <App />
    </BrowserRouter>
    </Provider>  
)
