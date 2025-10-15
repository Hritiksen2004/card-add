import React,{useState, useEffect} from 'react'
import { Product } from './components/product';
import './App.css';

const Home = () => {
    const [products, setProducts] = useState([])
    const [cart, setCart] = useState([])

    const getProducts = async() => {
        const res = await fetch("https://dummyjson.com/products")
        const data = await res.json()
        setProducts(data?.products)
    }

    useEffect(()=> {
        getProducts()
    },[])

    const addToCart = (product) => {
        setCart((previous) => [...previous, product])
    }

    return (
        <div className='home-container'>
            {/* Left side: Products */}
            <div className='products-container'>
                <h2>Products</h2>
                <div className='products'>
                    {
                        products.length && products.map((product) => (
                            <Product product={product} key={product.id} addToCart={(product) => addToCart(product)}/>
                        ))
                    }  
                </div>
            </div>

            {/* Right side: Cart */}
            <div className='cart-container'>
                <h2>Cart</h2>
                {
                    cart.length === 0 
                    ? <p>Cart is empty</p>
                    : cart.map((item, index) => (
                        <div key={index} className='cart-item'>
                            <p>{item.title}</p>
                            <p>${item.price}</p>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Home
