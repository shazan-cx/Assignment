import { useState } from 'react';
import FilterBar from './components/FilterBar';
import ProductList from './components/ProductList';
import './index.css';

const initialProducts = [
  { id: 1, name: "Laptop", category: "Electronics", price: 60000 },
  { id: 2, name: "Headphones", category: "Electronics", price: 2000 },
  { id: 3, name: "T-shirt", category: "Clothing", price: 800 },
  { id: 4, name: "Shoes", category: "Clothing", price: 2500 },
  { id: 5, name: "Coffee Mug", category: "Home", price: 300 }
];

const categories = ["All", "Electronics", "Clothing", "Home"];

function App() {
  const [products] = useState(initialProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Filtering Logic
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app-container">
      <header className="header">
        <h1>Discover Premium Products</h1>
        <p>Find the best electronics, clothing, and home essentials.</p>
      </header>
      
      <main>
        <FilterBar 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm} 
          selectedCategory={selectedCategory} 
          setSelectedCategory={setSelectedCategory}
          categories={categories}
        />
        
        <ProductList products={filteredProducts} />
      </main>
    </div>
  );
}

export default App;
