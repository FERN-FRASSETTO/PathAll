import React from 'react';
import Layout from './layout';
import ArticleList from '../components/ArticleList';
import Glossary from '../components/Glossary';
import Quiz from '../components/Quiz';
import InteractiveSlide from '../components/InteractiveSlide';

const Page = () => {
    return (
        <Layout>
            <h1>Welcome to the Histo Portal</h1>
            <p>Your resource for histology, embryology, and pathology.</p>
            <ArticleList />
            <Glossary />
            <Quiz />
            <InteractiveSlide />
        </Layout>
    );
};

export default Page;