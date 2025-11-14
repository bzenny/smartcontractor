
import React, { useState } from 'react';
import { Card } from './Card';
import { RESOURCE_ARTICLES, IconTag } from '../constants';

const ALL_CATEGORIES = 'All';
const categories = [ALL_CATEGORIES, ...Array.from(new Set(RESOURCE_ARTICLES.map(a => a.category)))];

export const ResourceStore: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState(ALL_CATEGORIES);

    const filteredArticles = activeCategory === ALL_CATEGORIES
        ? RESOURCE_ARTICLES
        : RESOURCE_ARTICLES.filter(article => article.category === activeCategory);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-dark-text">Resource Store</h1>
                <p className="text-gray-500 mt-1">Your knowledge hub for smart contract development.</p>
            </div>
            
            <div className="flex flex-wrap gap-2">
                {categories.map(category => (
                    <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                            activeCategory === category
                                ? 'bg-indigo-600 text-white'
                                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                        }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArticles.map(article => (
                    <Card key={article.title} className="flex flex-col">
                        <div className="flex-1">
                             <span className={`inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full mb-3 ${
                              article.category === 'Beginner' ? 'bg-emerald-100 text-emerald-800' :
                              article.category === 'Intermediate' ? 'bg-amber-100 text-amber-800' :
                              article.category === 'Advanced' ? 'bg-red-100 text-red-800' :
                              'bg-indigo-100 text-indigo-800'
                            }`}>
                                <IconTag className="w-3 h-3 mr-1.5" />
                                {article.category}
                            </span>
                            <h3 className="text-lg font-semibold text-dark-text">{article.title}</h3>
                            <p className="mt-2 text-sm text-gray-600">{article.summary}</p>
                        </div>
                        <div className="mt-4">
                            <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-800 text-sm">
                                Read more &rarr;
                            </a>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};
