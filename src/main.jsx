import { StrictMode} from 'react'
// import React from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
//jsx
// const myElement=[<h1>I love you</h1>,<p>reza</p>]
// createRoot(document.getElementById('root')).render(myElement)
//without jsx
// const myElement=React.createElement('h1',{}, 'I do not use JSX!')
// createRoot(document.getElementById('root')).render(myElement)