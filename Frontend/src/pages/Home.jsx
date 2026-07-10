import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';

const Home = () => {
  // Mock data to test our grid layout
  const featuredProducts = [
    { id: 1, title: 'Smart WiFi Plug (16A)', price: '899', category: 'Automation' },
    { id: 2, title: 'Warm White LED Strip (5m)', price: '1299', category: 'Lighting' },
    { id: 3, title: 'Universal IR Blaster Hub', price: '1499', category: 'Controllers' },
    { id: 4, title: 'Minimalist Desk Lamp', price: '2199', category: 'Decor' },
  ];

  return (
    <div className="max-w-7xl mx-auto pb-20">
      <Hero />
      
      {/* Featured Products Section */}
      <div className="mt-16 px-4">
        <h2 className="text-3xl font-bold text-textDark mb-8">Featured Essentials</h2>
        
        {/* CSS Grid for responsive layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard 
              key={product.id}
              title={product.title}
              price={product.price}
              category={product.category}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;