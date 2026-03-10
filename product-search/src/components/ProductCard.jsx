import PropTypes from 'prop-types';

export default function ProductCard({ product }) {
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0,
        }).format(amount);
    };

    return (
        <div className="product-card">
            <div className="product-header">
                <div>
                    <span className="product-category">{product.category}</span>
                    <h3 className="product-name">{product.name}</h3>
                </div>
                <div className="product-price">
                    {formatCurrency(product.price)}
                </div>
            </div>
        </div>
    );
}

ProductCard.propTypes = {
    product: PropTypes.shape({
        id: PropTypes.number.isRequired,
        name: PropTypes.string.isRequired,
        category: PropTypes.string.isRequired,
        price: PropTypes.number.isRequired,
    }).isRequired
};
