import React, { useState, useEffect } from 'react';
import ProductCard from '../ProductCard/ProductCard';
import { productsData } from '../../data/productsData';
import { FaTh, FaThList, FaSort, FaSortAmountDown, FaSortAmountUp } from 'react-icons/fa';
import './ProductList.css';

const ProductList = ({ category }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [sortBy, setSortBy] = useState('default');
  const [sortOrder, setSortOrder] = useState('asc');
  const [loading, setLoading] = useState(true);
  const [visibleProducts, setVisibleProducts] = useState(6);
  const [showLoadMore, setShowLoadMore] = useState(true);

  // Load products
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setProducts(productsData);
      setLoading(false);
    }, 1000);
  }, []);

  // Filter products by category
  useEffect(() => {
    let filtered = [...products];
    
    if (category && category !== 'all') {
      filtered = filtered.filter(product => 
        product.category.toLowerCase() === category.toLowerCase()
      );
    }
    
    // Apply sorting
    filtered = sortProducts(filtered, sortBy, sortOrder);
    
    setFilteredProducts(filtered);
    setVisibleProducts(6);
    setShowLoadMore(filtered.length > 6);
  }, [category, products, sortBy, sortOrder]);

  const sortProducts = (productsToSort, sortType, order) => {
    const sorted = [...productsToSort];
    
    switch(sortType) {
      case 'price':
        sorted.sort((a, b) => order === 'asc' ? a.price - b.price : b.price - a.price);
        break;
      case 'name':
        sorted.sort((a, b) => {
          if (order === 'asc') {
            return a.name.localeCompare(b.name);
          } else {
            return b.name.localeCompare(a.name);
          }
        });
        break;
      case 'rating':
        sorted.sort((a, b) => order === 'asc' ? a.rating - b.rating : b.rating - a.rating);
        break;
      default:
        // Default sorting (by id)
        sorted.sort((a, b) => a.id - b.id);
    }
    
    return sorted;
  };

  const handleSortChange = (type) => {
    if (sortBy === type) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(type);
      setSortOrder('asc');
    }
  };

  const handleLoadMore = () => {
    setVisibleProducts(prev => prev + 6);
    if (visibleProducts + 6 >= filteredProducts.length) {
      setShowLoadMore(false);
    }
  };

  const getSortIcon = (type) => {
    if (sortBy !== type) return <FaSort />;
    return sortOrder === 'asc' ? <FaSortAmountUp /> : <FaSortAmountDown />;
  };

  return (
    <div className="product-list-container">
      {/* Header with title and controls */}
      <div className="product-list-header">
        <div className="header-left">
          <h2 className="page-title">
            {category === 'all' ? 'All Watches' : `${category} Collection`}
          </h2>
          <span className="product-count">
            {filteredProducts.length} Products
          </span>
        </div>

        <div className="header-right">
          {/* Sort Controls */}
          <div className="sort-controls">
            <button 
              className={`sort-btn ${sortBy === 'price' ? 'active' : ''}`}
              onClick={() => handleSortChange('price')}
            >
              Price {getSortIcon('price')}
            </button>
            <button 
              className={`sort-btn ${sortBy === 'name' ? 'active' : ''}`}
              onClick={() => handleSortChange('name')}
            >
              Name {getSortIcon('name')}
            </button>
            <button 
              className={`sort-btn ${sortBy === 'rating' ? 'active' : ''}`}
              onClick={() => handleSortChange('rating')}
            >
              Rating {getSortIcon('rating')}
            </button>
          </div>

          {/* View Mode Toggle */}
          <div className="view-toggle">
            <button 
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
            >
              <FaTh />
            </button>
            <button 
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              <FaThList />
            </button>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading amazing watches...</p>
        </div>
      ) : (
        <>
          {/* Products Grid/List */}
          <div className={`products-grid ${viewMode}`}>
            {filteredProducts.slice(0, visibleProducts).map((product) => (
              <div key={product.id} className="product-wrapper">
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <div className="empty-state">
              <img 
                src="/src/assets/image1.png" 
                alt="No products" 
                className="empty-image"
              />
              <h3>No Products Found</h3>
              <p>Try adjusting your filters or check back later!</p>
            </div>
          )}

          {/* Load More Button */}
          {showLoadMore && filteredProducts.length > 0 && (
            <div className="load-more-container">
              <button className="load-more-btn" onClick={handleLoadMore}>
                <span>Load More Products</span>
                <span className="product-range">
                  Showing {Math.min(visibleProducts, filteredProducts.length)} of {filteredProducts.length}
                </span>
              </button>
            </div>
          )}
        </>
      )}

      {/* Decorative Elements */}
      <div className="product-list-decoration">
        <div className="deco-circle"></div>
        <div className="deco-circle"></div>
        <div className="deco-circle"></div>
      </div>
    </div>
  );
};

export default ProductList;