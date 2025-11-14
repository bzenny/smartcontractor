
import React, { useState } from 'react';
import { Card } from './Card';
import type { QuickBuildParams } from '../types';
import { generateContract } from '../services/geminiService';

const Label: React.FC<{ htmlFor: string; children: React.ReactNode; tooltip: string; }> = ({ htmlFor, children, tooltip }) => (
    <label htmlFor={htmlFor} className="flex items-center text-sm font-medium text-gray-700 group relative">
        {children}
        <span className="ml-1 text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" /></svg>
        </span>
        <div className="absolute left-0 bottom-full mb-2 w-64 p-2 bg-gray-800 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            {tooltip}
        </div>
    </label>
);

const Toggle: React.FC<{id: string, checked: boolean, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void}> = ({id, checked, onChange}) => (
    <label htmlFor={id} className="inline-flex items-center cursor-pointer">
      <span className="relative">
        <input type="checkbox" id={id} className="sr-only" checked={checked} onChange={onChange} />
        <div className="block bg-gray-200 w-14 h-8 rounded-full"></div>
        <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${checked ? 'transform translate-x-6 bg-indigo-600' : ''}`}></div>
      </span>
    </label>
);


export const QuickBuild: React.FC = () => {
  const [params, setParams] = useState<QuickBuildParams>({
    name: 'My Awesome Token',
    symbol: 'MAT',
    supply: '1000000',
    isMintable: false,
    isBurnable: true,
    ownerAddress: '0x123...abc',
  });
  const [generatedCode, setGeneratedCode] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setParams(prev => ({ ...prev, [name]: value }));
  };
  
  const handleToggleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setParams(prev => ({ ...prev, [name]: checked }));
  };

  const handleGenerate = async () => {
    setIsLoading(true);
    setError('');
    setGeneratedCode('');
    try {
      const code = await generateContract(params);
      setGeneratedCode(code);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleCopy = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-dark-text">Quick-Build: ERC-20 Token</h1>
      <p className="text-gray-500">Fill in the fields below to generate a standard ERC-20 token smart contract instantly.</p>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="name" tooltip="The full name of your token (e.g., 'My Awesome Token').">Token Name</Label>
              <input type="text" name="name" id="name" value={params.name} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
            </div>
            <div>
              <Label htmlFor="symbol" tooltip="The short ticker symbol for your token (e.g., 'MAT').">Symbol</Label>
              <input type="text" name="symbol" id="symbol" value={params.symbol} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
            </div>
          </div>
          <div>
            <Label htmlFor="supply" tooltip="The total number of tokens to be created initially.">Total Supply</Label>
            <input type="number" name="supply" id="supply" value={params.supply} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
          </div>
          <div>
             <Label htmlFor="ownerAddress" tooltip="The blockchain address that will own the contract and initial supply.">Owner Address</Label>
            <input type="text" name="ownerAddress" id="ownerAddress" value={params.ownerAddress} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm font-mono" />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="isMintable" tooltip="Allows the owner to create more tokens after initial supply.">Mintable</Label>
            <Toggle id="isMintable" name="isMintable" checked={params.isMintable} onChange={handleToggleChange} />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="isBurnable" tooltip="Allows token holders to permanently destroy their tokens.">Burnable</Label>
            <Toggle id="isBurnable" name="isBurnable" checked={params.isBurnable} onChange={handleToggleChange} />
          </div>
          <div>
            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-amber-500 hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 disabled:bg-gray-400"
            >
              {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generating...
                  </>
              ) : 'Generate Contract'}
            </button>
          </div>
        </Card>

        <div className="relative">
          <Card className="h-full">
            <label className="text-sm font-medium text-gray-700">Generated Solidity Code</label>
             <div className="relative mt-1 h-full max-h-[600px] rounded-md bg-editor-bg text-gray-200 font-mono text-xs overflow-auto p-4 border border-gray-600">
                {isLoading && <div className="flex items-center justify-center h-full"><p>Generating your contract...</p></div>}
                {error && <div className="text-red-400">{error}</div>}
                {!isLoading && !error && generatedCode && (
                    <pre><code>{generatedCode}</code></pre>
                )}
                {!isLoading && !error && !generatedCode && (
                    <div className="flex items-center justify-center h-full text-gray-400">Your generated code will appear here.</div>
                )}
                {generatedCode && (
                    <button onClick={handleCopy} className="absolute top-2 right-2 bg-gray-700 hover:bg-gray-600 text-white py-1 px-3 rounded-md text-xs">
                        {copied ? 'Copied!' : 'Copy'}
                    </button>
                )}
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
