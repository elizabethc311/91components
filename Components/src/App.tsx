import React, { useState } from 'react';
import { AlertBox } from './components/AlertBox/AlertBox';
import { UserProfileCard } from './components/UserProfileCard/UserProfileCard';
import { ProductDisplay } from './components/ProductDisplay/ProductDisplay';

const App: React.FC = () => {
const [showAlert, setShowAlert] = useState(false);

const user = {
id: '1',
name: 'John Doe',
email: 'john@example.com',
role: 'Developer',
avatarUrl: 'https://via.placeholder.com/80'
};

const product = {
id: '1',
name: 'Wireless Headphones',
price: 99.99,
description: 'Nice beginner product example.',
imageUrl: 'https://via.placeholder.com/150',
inStock: true
};

const handleAddToCart = (productId: string) => {
setShowAlert(true);
console.log(`Product ${productId} added!`);
};

return (
<div style={{ padding: '20px' }}>
{showAlert && (
<AlertBox type="success" message="Product added to cart!" onClose={() => setShowAlert(false)} />
)}

<div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
<UserProfileCard user={user} showEmail showRole />
<ProductDisplay
product={product}
showDescription
showStockStatus
onAddToCart={handleAddToCart}
/>
</div>
</div>
);
};

export default App;
