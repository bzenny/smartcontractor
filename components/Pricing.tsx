
import React from 'react';
import { PRICING_TIERS } from '../constants';
import type { Tier } from '../types';

const CheckIcon: React.FC = () => (
    <svg className="h-6 w-6 text-emerald-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
    </svg>
);


const PricingCard: React.FC<{ tier: Tier }> = ({ tier }) => (
    <div className={`rounded-lg border shadow-sm p-8 flex flex-col ${tier.highlight ? 'border-indigo-500 border-2' : 'border-gray-200'}`}>
        {tier.highlight && <div className="text-center mb-4"><span className="px-4 py-1 text-sm text-indigo-700 bg-indigo-100 rounded-full font-semibold">Most Popular</span></div>}
        <h3 className="text-2xl font-semibold text-center text-dark-text">{tier.name}</h3>
        <p className="mt-4 text-center text-gray-500">{tier.description}</p>
        <div className="mt-6 text-center">
            <span className="text-4xl font-bold">{tier.price.split('/')[0]}</span>
            <span className="text-lg font-medium text-gray-500">/mo</span>
        </div>
        <ul className="mt-8 space-y-4">
            {tier.features.map(feature => (
                <li key={feature} className="flex items-start">
                    <div className="flex-shrink-0">
                        <CheckIcon />
                    </div>
                    <p className="ml-3 text-base text-gray-600">{feature}</p>
                </li>
            ))}
        </ul>
        <div className="mt-auto pt-8">
            <button className={`w-full py-3 px-4 rounded-lg font-semibold text-lg transition-colors ${
                tier.highlight
                ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                : 'bg-white border border-indigo-600 text-indigo-600 hover:bg-indigo-50'
            }`}>
                {tier.cta}
            </button>
        </div>
    </div>
);


export const Pricing: React.FC = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
                <h1 className="text-4xl font-extrabold text-dark-text sm:text-5xl">
                    Find the perfect plan
                </h1>
                <p className="mt-4 text-xl text-gray-600">
                    Start for free, then upgrade to a plan that fits your needs.
                </p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {PRICING_TIERS.map(tier => (
                    <PricingCard key={tier.name} tier={tier} />
                ))}
            </div>
        </div>
    );
};
