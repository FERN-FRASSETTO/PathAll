import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
    return (
        <header>
            <h1>Histo Portal</h1>
            <nav>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/histology">Histology</Link></li>
                    <li><Link to="/embryology">Embryology</Link></li>
                    <li><Link to="/pathology">Pathology</Link></li>
                    <li><Link to="/glossary">Glossary</Link></li>
                    <li><Link to="/quiz">Quiz</Link></li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;