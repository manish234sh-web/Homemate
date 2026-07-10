const Hero = () => {
  return (
    <div className="relative bg-surface p-12 rounded-2xl shadow-sm border border-secondary/10 mt-8 mx-4">
      <h1 className="text-5xl font-extrabold text-textDark mb-6">
        Modern Living, <span className="text-primary">Simplified.</span>
      </h1>
      <p className="text-lg text-textLight max-w-2xl mb-8">
        Discover the perfect balance of form and function. HomeMate brings 
        the calm, organized beauty of Japandi design directly to your smart home.
      </p>
      <button className="bg-textDark text-white px-6 py-3 rounded-lg hover:bg-secondary transition-all">
        Explore Shop
      </button>
    </div>
  );
};

export default Hero;