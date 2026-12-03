import React, { useEffect, useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { useLocation, Link } from 'react-router-dom';

import CartSidebar from './CartSidebar';
import { isDbAvailable } from '../lib/supabase';

export default function Layout({ children }) {
    const location = useLocation();
    const isMenu = location.pathname.startsWith('/menu');
    const [demo, setDemo] = useState(false);

    useEffect(() => {
        isDbAvailable().then((ok) => setDemo(!ok));
    }, []);

    return (
        <div className="relative flex h-auto min-h-screen w-full flex-col font-display bg-background-light dark:bg-background-dark text-text-main">
            {demo && (
                <div className="w-full bg-amber-100 text-amber-900 text-center text-sm px-4 py-2">
                    Modo demo: la base de datos no está disponible, así que se muestra el menú de ejemplo.
                </div>
            )}
            <Navbar />
            <CartSidebar />

            {/* Main Content Wrapper */}
            <main className="flex flex-col w-full max-w-md md:max-w-2xl lg:max-w-4xl mx-auto flex-1">
                {children}
            </main>

            <Footer />


        </div>
    );
}
