import React from 'react';
import { ProductDisplayProps } from '../types';

function ProductDisplay({ product, showDescription = true, showStockStatus = true, onAddToCart }: ProductDisplayProps) {
return (
<div
style={{
border: '1px solid lightgray',
borderRadius: '8px',
padding: '15px',
width: '250px',
}}
>
{product.imageUrl && (
<img
src={product.imageUrl}
alt={product.name}
style={{
width: '100%',
height: '150px',
objectFit: 'cover',
borderRadius: '5px',
marginBottom: '10px',
}}
/>
)}
<h3>{product.name}</h3>
<p>${product.price.toFixed(2)}</p>

{showDescription && <p>{product.description}</p>}

{showStockStatus && (
<p style={{ color: product.inStock ? 'green' : 'red' }}>
{product.inStock ? 'In Stock' : 'Out of Stock'}
</p>
)}

{onAddToCart && (
<button
onClick={() => onAddToCart(product.id)}
style={{
backgroundColor: '#28a745',
color: 'white',
border: 'none',
padding: '6px 10px',
borderRadius: '4px',
cursor: 'pointer',
}}
>
Add to Cart
</button>
)}
</div>
);
}

export default ProductDisplay;