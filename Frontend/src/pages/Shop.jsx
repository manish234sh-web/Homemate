import { useState } from 'react';
import ProductCard from '../components/ProductCard';

const Shop = () => {
  // Define our filter categories
  const categories = ['All', 'Automation', 'Lighting', 'Controllers', 'Decor'];
  
  // Expanded mock data
  const allProducts = [
    { 
      id: 1, 
      title: 'Heavy-Duty Smart Plug (16A)', 
      price: '899', 
      category: 'Automation',
      imageUrl: 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?auto=format&fit=crop&q=80&w=400'
    },
    { 
      id: 2, 
      title: 'Warm White LED Strip (5m)', 
      price: '1299', 
      category: 'Lighting',
      imageUrl: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&q=80&w=400'
    },
    { 
      id: 3, 
      title: 'Universal IR Blaster Hub', 
      price: '1499', 
      category: 'Controllers',
      imageUrl: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=400'
    },
    { 
      id: 4, 
      title: 'Minimalist Desk Lamp', 
      price: '2199', 
      category: 'Decor',
      imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=400'
    },
    { 
      id: 5, 
      title: 'Smart Fan Retrofit Node', 
      price: '1199', 
      category: 'Automation',
      imageUrl: 'https://images.unsplash.com/photo-1517373116369-9bdb8cdc9f62?auto=format&fit=crop&q=80&w=400'
    },
    { 
      id: 6, 
      title: 'Ambient Light Bars', 
      price: '3299', 
      category: 'Lighting',
      imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=400'
    },
    { 
      id: 7, 
      title: 'Japandi Ceramic Planter', 
      price: '850', 
      category: 'Decor',
      imageUrl: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&q=80&w=400'
    },
    { 
      id: 8, 
      title: 'Smart Relay Switch', 
      price: '1099', 
      category: 'Controllers',
      imageUrl: 'https://images.unsplash.com/photo-1557324157-550aee2c2354?auto=format&fit=crop&q=80&w=400'
    },
  ];

  // React state to track which category is currently selected
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Filter the products based on the selected category
  const filteredProducts = selectedCategory === 'All' 
    ? allProducts 
    : allProducts.filter(product => product.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Navigation for Filters */}
        <div className="w-full md:w-64 shrink-0">
          <h2 className="text-xl font-bold text-textDark mb-6">Categories</h2>
          <div className="flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-4 md:pb-0">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-3 rounded-lg text-left whitespace-nowrap transition-all duration-200 text-sm font-medium ${
                  selectedCategory === category
                    ? 'bg-textDark text-white shadow-md'
                    : 'bg-surface text-textLight hover:bg-secondary/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid Area */}
        <div className="flex-grow">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-textDark">Curated Essentials</h1>
            <p className="text-sm text-textLight">
              Showing {filteredProducts.length} items
            </p>
          </div>

          {/* Conditional Rendering: Show message if empty, otherwise show grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-surface rounded-xl border border-secondary/10">
              <p className="text-textLight text-lg">No products found in this category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id}
                  title={product.title}
                  price={product.price}
                  category={product.category}
                  imageUrl={product.imageUrl} /* Add this line! */
                 />
                 ))}
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
};

export default Shop;