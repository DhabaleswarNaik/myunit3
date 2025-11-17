import React from "react";
import { Link } from "react-router-dom";
export default function Product() {
    return (
        <>
        <h1>Product Page</h1>
        <p>Welcome to the Product Page! Explore our range of products. </p>
        <div style={{ padding: '20px', lineHeight: '2' }}>
        <Link to='/products/1/watch' style={{ color: '#100d0dff', textDecoration: 'none' }}>Products Details 1</Link><br/>
        <Link to='/products/2/phone' style={{ color: '#121010ff', textDecoration: 'none' }}>Products Details 2</Link><br/>
        <Link to='/products/3/headphone' style={{ color: '#181313ff', textDecoration: 'none' }}>Products Details 3</Link>
        </div>
        </>
    );
    }