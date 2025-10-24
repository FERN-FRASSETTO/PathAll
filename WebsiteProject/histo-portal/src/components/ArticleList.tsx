import React from 'react';

const ArticleList: React.FC<{ articles: { title: string; summary: string; link: string }[] }> = ({ articles }) => {
    return (
        <div className="article-list">
            <h2>Articles</h2>
            <ul>
                {articles.map((article, index) => (
                    <li key={index}>
                        <h3>{article.title}</h3>
                        <p>{article.summary}</p>
                        <a href={article.link}>Read more</a>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ArticleList;