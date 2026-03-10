import PropTypes from 'prop-types';
import ProductCard from './ProductCard';

export default function ProductList({ products }) {
    if (products.length === 0) {
        return (
            <div className="empty-state">
                <svg
                    style={{ width: '64px', height: '64px', color: 'var(--text-muted)', marginBottom: '1rem' }}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <h3>No products found</h3>
                <p>Try adjusting your search or category filter.</p>
            </div>
        );
    }

    return (
        <div className="product-grid">
            {products.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
}

ProductList.propTypes = {
    products: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.number.isRequired,
            name: PropTypes.string.isRequired,
            category: PropTypes.string.isRequired,
            price: PropTypes.number.isRequired,
        })
    ).isRequired
};
