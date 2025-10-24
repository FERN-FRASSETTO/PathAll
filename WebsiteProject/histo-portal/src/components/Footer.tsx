import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer style={{ textAlign: 'center', padding: '1rem', background: '#f8f9fa' }}>
            <p>&copy; {new Date().getFullYear()} Histo Portal. All rights reserved.</p>
            <nav>
                <a href="/histology">Histology</a> | 
                <a href="/embryology">Embryology</a> | 
                <a href="/pathology">Pathology</a> | 
                <a href="/glossary">Glossary</a> | 
                <a href="/quiz">Quiz</a>
            </nav>
        </footer>
    );
};

export default Footer;