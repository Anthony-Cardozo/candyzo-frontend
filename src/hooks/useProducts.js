import catalog from '../data/catalog';

// The catalog is static, so there is nothing to fetch. The shape of the return
// value is kept identical to the old fetching version so that every call site
// (Modal.js, Product.js, Home.js, Shop.js) works unchanged.
function useProducts() {
  return { products: catalog, loading: false, error: null };
}

export default useProducts;
