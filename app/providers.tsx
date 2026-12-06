'use client';

import { useRef } from 'react';
import { setupListeners } from '@reduxjs/toolkit/query';
import { Provider } from 'react-redux';

import { makeStore, AppStore } from '@/lib/redux/store';

export default function Providers({
    children,
}: {
    children: React.ReactNode;
}) {
    const storeRef = useRef<AppStore | null>(null);

    if (!storeRef.current) {
        storeRef.current = makeStore();
        setupListeners(storeRef.current.dispatch);
    }

    return (
        <Provider store={storeRef.current}>
            {children}
        </Provider>
    );
}