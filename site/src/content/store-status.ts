/**
 * Is the store open for orders? While false: /store is a coming soon page, product, cart and payment pages redirect to it,
 * the cart icon is hidden and checkout refuses orders. Set it to true to bring the whole store back.
 */
export const storeOpen: boolean = false;
