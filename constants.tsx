import React from 'react';
import type { NavItem, Tier } from './types';

export const IconHome: React.FC<{className?: string}> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
);
export const IconCode: React.FC<{className?: string}> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
);
export const IconSparkles: React.FC<{className?: string}> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.293 2.293a1 1 0 010 1.414L10 16l-4 4m14-10l-2.293-2.293a1 1 0 00-1.414 0L12 10" /></svg>
);
export const IconBookOpen: React.FC<{className?: string}> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
);
export const IconTag: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path d="M3.5 2A1.5 1.5 0 0 0 2 3.5v3.889a1.5 1.5 0 0 0 .44 1.06l7.11 7.111a1.5 1.5 0 0 0 2.122 0l3.888-3.889a1.5 1.5 0 0 0 0-2.12l-7.11-7.111A1.5 1.5 0 0 0 7.39 2H3.5ZM5.5 6a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" /></svg>
);
export const IconRocket: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.82m5.84-2.56a16.25 16.25 0 0 1-2.08 2.08M13.828 12H18v4.172a6 6 0 0 1-6.38-6.38 5.86 5.86 0 0 1 2.2-4.24l-3.32-3.32a5.86 5.86 0 0 0-4.24 2.2 6 6 0 0 0 6.38 6.38 6 6 0 0 0 4.24-2.2l3.32 3.32c-.76.99-1.34 2.12-1.74 3.32" /></svg>
);
export const IconCompare: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.97 2.122L7.5 21h9l-1.528-1.621a3 3 0 0 1-.97-2.122v-1.007M15 15.75H9m6 0v3.75m-6-3.75v3.75m0-3.75H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125h2.25m-1.125-3.75v-1.5c0-.621.504-1.125 1.125-1.125h1.125m-6.75 0H7.5m9-3.75H20.625c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125h-2.25m1.125-3.75v-1.5c0-.621-.504-1.125-1.125-1.125h-1.125m6.75 0H16.5" />
    </svg>
);


export const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Home', icon: <IconHome className="w-5 h-5" /> },
  { id: 'sandbox', label: 'Sandbox', icon: <IconCode className="w-5 h-5" /> },
  { id: 'quick-build', label: 'Quick-Build', icon: <IconSparkles className="w-5 h-5" /> },
  { id: 'resources', label: 'Resource Store', icon: <IconBookOpen className="w-5 h-5" /> },
  { id: 'pricing', label: 'Upgrade Plan', icon: <IconRocket className="w-5 h-5" /> },
];

export const RECENT_PROJECTS = [
  { name: 'Token_V2.sol', lastEdited: '2 hours ago' },
  { name: 'EscrowTest1.sol', lastEdited: '1 day ago' },
  { name: 'DAO_Voting.sol', lastEdited: '3 days ago' },
];

export const LEARNING_HUB_ARTICLES = [
  { title: 'Smart Contract Basics', category: 'Beginner' },
  { title: 'How to Use Events in Solidity', category: 'Intermediate' },
  { title: 'Pattern: AccessControl', category: 'Patterns' },
];

export const RESOURCE_ARTICLES = [
    { title: "Understanding Events in Solidity", category: "Intermediate", summary: "Dive deep into how Solidity events work and why they are crucial for dApp development." },
    { title: "Escrow Contract Case Study", category: "Advanced", summary: "A line-by-line breakdown of a secure, multi-party escrow smart contract." },
    { title: "DAO Voting Module Template Explained", category: "Patterns", summary: "Learn how to implement a flexible and robust voting mechanism for your Decentralized Autonomous Organization." },
    { title: "Smart Contract Security 101", category: "Beginner", summary: "An introduction to the most common vulnerabilities in smart contracts and how to avoid them." },
    { title: "Deploying Your First Contract", category: "Deployment", summary: "A step-by-step guide to deploying your smart contract to a public testnet using ContractForge." },
    { title: "ERC-721 vs. ERC-1155: Which to Choose?", category: "Tutorials", summary: "Compare the two most popular NFT standards and decide which one is right for your project." },
];

export const PRICING_TIERS: Tier[] = [
    {
      name: 'No-Tech',
      price: '$19/mo',
      description: 'For entrepreneurs and creators who want results without writing code.',
      features: ['Quick-Build Generator', 'Limited Templates', '1 Team Member', 'Limited Deployments'],
      cta: 'Start Free Trial',
    },
    {
      name: 'Mid-Tech',
      price: '$99/mo',
      description: 'For analysts and builders who need to customize and test contracts.',
      features: ['Full Sandbox Access', 'Full Template Library', 'Code Editing & Compilation', '3 Team Members', 'Medium Deployments'],
      cta: 'Get Started',
      highlight: true,
    },
    {
      name: 'Dev-Tech',
      price: '$899/mo',
      description: 'For enterprise teams needing full power, API access, and integrations.',
      features: ['Full Access + API', 'Unlimited Team Members', 'Power Apps Integration', 'Unlimited Deployments', 'Priority Support'],
      cta: 'Contact Sales',
    },
];