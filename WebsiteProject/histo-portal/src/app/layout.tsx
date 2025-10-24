import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/theme.css';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div className="layout">
            <Header />
            <main>{children}</main>
            <Footer />
        </div>
    );
};

export default Layout;