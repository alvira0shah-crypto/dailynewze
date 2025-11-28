"use client";

import { useState } from 'react';

export function useCart() {
    const [cartItems, setCartItems] = useState([]);

    return { cartItems };
}
