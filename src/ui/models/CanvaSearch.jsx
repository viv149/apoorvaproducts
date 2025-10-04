import React, { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Skeleton from 'react-loading-skeleton';
import '../../css_files/search.css';
import axiosInstance from '@/utils/AxiosSetting';
import { API_URL, BASE_URL } from '@/utils/Global';
import Image from 'next/image';

export default function CanvaSearch() {

    const router = useRouter(); 

    const [search, setSearch] = useState('');
    const [results, setResults] = useState({
        categories: [],
        sub_categories: [],
        brands: [],
        products: []
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');


    const debounce = (func, delay) => {
        let debounceTimer;
        return function (...args) {
            const context = this;
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => func.apply(context, args), delay);
        };
    };

    const handleSearch = async (query) => {
        if (query.trim() === '') {
            setResults({
                categories: [],
                sub_categories: [],
                brands: [],
                products: []
            });
            return;
        }

        setLoading(true);
        setError('');
        try {
            const response = await axiosInstance.get(`${API_URL}/product-search?search=${query}`);
            const { categories, sub_categories, brands, products } = response.data;

            if (
                categories.length === 0 &&
                sub_categories.length === 0 &&
                brands.length === 0 &&
                products.data.length === 0
            ) {
                setError(`No results found for "${query}".`);
            } else {
                setResults({
                    categories,
                    sub_categories,
                    brands,
                    products: products.data.slice(0,4) // limit products to 4
                });
            }
        } catch (error) {
            setError(error?.response?.data?.notification || 'An error occurred while fetching search results.');
            setResults({
                categories: [],
                sub_categories: [],
                brands: [],
                products: []
            });
        } finally {
            setLoading(false);
        }
    };

    const debouncedSearch = useCallback(debounce(handleSearch, 500), []);

    useEffect(() => {
        debouncedSearch(search);
    }, [search, debouncedSearch]);

    const closeModal = (url) => {
        const modal = document.getElementById('canvaSearchModal');
        if (modal) {
            modal.classList.remove('show');
            modal.style.display = 'none';
            document.body.classList.remove('modal-open');
            document.querySelector('.modal-backdrop')?.remove();
        }
        router.push(url); 
    };


    return (
        <div className="modal fade" id="canvaSearchModal" tabIndex="-1" aria-labelledby="canvaSearchModalLabel" >
            <div className="modal-dialog modal-lg">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title" id="canvaSearchModalLabel">Search our catalog</h5>
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div className="modal-body">
                        <form className="mb-3" onSubmit={(e) => e.preventDefault()}>
                            <div className="input-group">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search categories, brands, products..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    aria-required="true"
                                    required
                                />
                                <button className="btn btn-outline-secondary" type="button" onClick={() => handleSearch(search)}>
                                    <i className="icon-search"></i>
                                </button>
                            </div>
                        </form>

                        {/* Results Section */}
                        {loading && <Skeleton count={5} />}
                        {!loading && error && <p className="text-danger">{error}</p>}
                        {!loading && !error && (
                            <>
                                {/* Brands */}
                                {/* {results.brands.length > 0 && (
                                    <div>
                                        <h6>Brands</h6>
                                        <ul className="list-group mb-3">
                                            {results.brands.map((brand) => (
                                                <li
                                                    key={brand.id}
                                                    className="list-group-item"
                                                    onClick={closeModal}
                                                >
                                                    <Link to={`/brand/${brand.id}`}>
                                                        {brand.name}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )} */}

                                {/* Products */}
                                {results.products.length > 0 && (
                                    <div>
                                        {/* <h6>Products</h6> */}
                                        <ul className="list-group">
                                            
                                            {/* category */}
                                            {results.categories.map((category) => (
                                                <li
                                                    key={category.id}
                                                    className="list-group-item"
                                                >
                                                    <button 
                                                        className='btn btn-link text-dark'
                                                        onClick={ () => closeModal(`/products/category/${category.id}`)}
                                                    >
                                                        {category.name}
                                                    </button>
                                                </li>
                                            ))}
                                            
                                            {/* subcategory */}
                                            {results.sub_categories.map((subCategory) => (
                                                <li
                                                    key={subCategory.id}
                                                    className="list-group-item"
                                                >
                                                    <button 
                                                        className='btn btn-link text-dark'
                                                        onClick={() => closeModal(`/products/subcategory/${subCategory.id}`)}>
                                                        {subCategory.name}
                                                    </button>
                                                </li>
                                            ))}

                                            {/* products */}
                                            {results.products.map((product) => (
                                                <li
                                                    key={product.id}
                                                    className="list-group-item"
                                                >
                                                    <Image 
                                                        className="search-product-img" 
                                                        src={`${BASE_URL}/${product.thumb_image}`} 
                                                        alt={product.name || "Product image"} 
                                                        width={50}
                                                        height={50}
                                                        sizes="(max-width: 768px) 50px, 50px"
                                                    />
                                                    <button 
                                                        className='btn btn-link text-dark'
                                                        onClick={() => closeModal(`/products/${product.slug}`)}
                                                    >
                                                        {product.name}
                                                    </button>
                                                </li>
                                            ))}
                                            <button 
                                                onClick={() => closeModal("/products")}
                                                className="btn btn-link text-dark"
                                            >View All Products</button>
                                        </ul>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
