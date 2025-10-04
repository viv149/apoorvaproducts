"use client";

import React, { useCallback, useEffect, useState } from 'react';
import { Skeleton } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { Container } from 'react-bootstrap';
import { useAddToCart } from '@/hooks/useAddToCart';
import { useWishlist } from '@/hooks/useWishlist';
import { API_URL } from '@/utils/Global';
import Link from 'next/link';
import { fetchProductData } from '@/redux/slices/productSlice';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import ProductCard from '@/ui/ProductCard';

export default function HomeSearch() {
    const navigate = useRouter();
    const dispatch = useDispatch();
    const [search, setSearch] = useState('');
    const [results, setResults] = useState({
        categories: [],
        sub_categories: [],
        brands: [],
        products: []
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { isLoggedIn } = useSelector(state => state.auth);
    const { websiteSetup } = useSelector(state => state.websiteSetup);
    const { handleCartListToggle, isProductInCartlist } = useAddToCart();
    const { handleWishlistToggle, isProductInWishlist } = useWishlist();

    useEffect(() => {
        dispatch(fetchProductData());
    }, [dispatch]);

    const debounce = (func, delay) => {
        let debounceTimer;
        return function (...args) {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => func(...args), delay);
        };
    };

    const handleSearch = async (query) => {
        if (query.trim() === '') {
            setResults({ categories: [], sub_categories: [], brands: [], products: [] });
            return;
        }

        setLoading(true);
        setError('');
        try {
            const response = await axios.get(`${API_URL}/product-search?search=${query}`);
            const { categories, sub_categories, brands, products } = response.data;

            if (categories.length === 0 && sub_categories.length === 0 && brands.length === 0 && products.data.length === 0) {
                setError(`No results found for "${query}".`);
            } else {
                setResults({
                    categories,
                    sub_categories,
                    brands,
                    products: products.data
                });
            }
        } catch (error) {
            console.error('Error fetching search results:', error);
            setError('An error occurred while fetching search results.');
            setResults({ categories: [], sub_categories: [], brands: [], products: [] });
        } finally {
            setLoading(false);
        }
    };

    const debouncedSearch = useCallback(debounce(handleSearch, 500), []);

    useEffect(() => {
        debouncedSearch(search);
    }, [search, debouncedSearch]);

    const closeModal = () => {
        const modalElement = document.getElementById('canvaSearchModal');
        const modal = new window.bootstrap.Modal(modalElement);
        modal.hide();
    };

    const handleAddToCart = async (productId) => {
        if (isLoggedIn) {
            await handleCartListToggle(productId);
        } else {
            navigate('/login');
        }
    };

    return (
        <React.Fragment>
            <div className="flat-spacing-8 page-search-inner">
                <div className="tf-search-head">
                    <Container>
                        <form className="tf-mini-search-frm" onSubmit={(e) => e.preventDefault()}>
                            <fieldset className="text">
                                <input
                                    type="text"
                                    placeholder="Search"
                                    name="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    required
                                />
                            </fieldset>
                            <button type="submit" onClick={() => handleSearch(search)}>
                                <i className="icon-search"></i>
                            </button>
                        </form>
                        <div className="tf-col-quicklink">
                            <span className="title">Quick link:</span>
                            {websiteSetup?.categories?.map(cat => (
                                <Link key={cat.slug} className="link mx-1" href={`/product/${cat.id}`}>
                                    {cat.name},
                                </Link>
                            ))}
                        </div>
                    </Container>
                </div>
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="tf-search-content-title">
                                Need some inspiration?
                            </div>
                        </div>

                        {loading && <Skeleton count={5} />}
                        {!loading && error && <p>{error}</p>}
                        {!loading && results.products.length > 0 && (
                            <React.Fragment>
                                {results.products.map((product) => {
                                    const inCart = isProductInCartlist(product.id);
                                    const inWishlist = isProductInWishlist(product.id);
                                    return (
                                        <div key={product.id} className="col-lg-3 col-md-4 col-6">
                                            <ProductCard inCart={inCart} inWishlist={inWishlist} data={product} />
                                        </div>
                                    );
                                })}
                            </React.Fragment>
                        )}
                    </div>
                </div>
            </div>
        </React.Fragment>
    );
}
