import React from 'react';

const Glossary: React.FC = () => {
    const terms = [
        { term: 'Histology', definition: 'The study of the microscopic structure of tissues.' },
        { term: 'Embryology', definition: 'The branch of biology that studies the formation and development of embryos.' },
        { term: 'Pathology', definition: 'The study of the causes and effects of diseases, especially the examination of body tissues.' },
        // Add more terms as needed
    ];

    return (
        <div className="glossary">
            <h2>Glossary of Terms</h2>
            <ul>
                {terms.map((item, index) => (
                    <li key={index}>
                        <strong>{item.term}:</strong> {item.definition}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Glossary;