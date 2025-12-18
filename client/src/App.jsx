import { useState } from 'react'
import {BrowserRouter as Router, Routes, Route, Link, BrowserRouter} from 'react-router-dom'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Products from './Products';
import CreateProduct from './CreateProduct';
import UpdateProduct from './UpdateProduct';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/create" element={<CreateProduct />} />
        <Route path="/update/:id" element={<UpdateProduct />} />
        
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
