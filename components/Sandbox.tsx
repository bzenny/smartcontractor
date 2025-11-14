import React, { useState } from 'react';
import { IconCompare } from '../constants';

// Sample file content map
const fileContents: Record<string, string> = {
  'Token.sol': `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/v5.0.0/contracts/token/ERC20/ERC20.sol";
import "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/v5.0.0/contracts/access/Ownable.sol";

contract MyToken is ERC20, Ownable {
    constructor() ERC20("MyToken", "MTK") Ownable(msg.sender) {
        _mint(msg.sender, 1000000 * 10**decimals());
    }
}`,
  'Escrow.sol': `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

// Basic Escrow contract placeholder
contract Escrow {
    address public depositor;
    address public beneficiary;
    uint public amount;

    constructor(address _beneficiary) payable {
        depositor = msg.sender;
        beneficiary = _beneficiary;
        amount = msg.value;
    }
}`,
  'Token_V2.sol': `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24; // Version updated

import "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/v5.0.2/contracts/token/ERC20/ERC20.sol";
import "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/v5.0.2/contracts/access/Ownable.sol";
import "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/v5.0.2/contracts/token/ERC20/extensions/ERC20Burnable.sol"; // Added Burnable

contract MyTokenV2 is ERC20, Ownable, ERC20Burnable { // Added ERC20Burnable
    constructor() ERC20("MyToken V2", "MTKv2") Ownable(msg.sender) { // Name and Symbol updated
        _mint(msg.sender, 2000000 * 10**decimals()); // Supply updated
    }
}`
};


// A simple diff generator for demonstration purposes
const generateDiff = (text1: string, text2: string): string => {
    const lines1 = text1.split('\n');
    const lines2 = text2.split('\n');
    const diffLines: string[] = [];
    const lcs = new Array(lines1.length + 1).fill(0).map(() => new Array(lines2.length + 1).fill(0));

    for (let i = lines1.length - 1; i >= 0; i--) {
        for (let j = lines2.length - 1; j >= 0; j--) {
            if (lines1[i] === lines2[j]) {
                lcs[i][j] = 1 + lcs[i + 1][j + 1];
            } else {
                lcs[i][j] = Math.max(lcs[i + 1][j], lcs[i][j + 1]);
            }
        }
    }

    let i = 0, j = 0;
    while (i < lines1.length || j < lines2.length) {
        if (i < lines1.length && j < lines2.length && lines1[i] === lines2[j]) {
            diffLines.push(`  ${lines1[i]}`);
            i++; j++;
        } else if (j < lines2.length && (i === lines1.length || lcs[i][j + 1] >= lcs[i + 1][j])) {
            diffLines.push(`+ ${lines2[j]}`);
            j++;
        } else if (i < lines1.length && (j === lines2.length || lcs[i][j + 1] < lcs[i + 1][j])) {
            diffLines.push(`- ${lines1[i]}`);
            i++;
        }
    }
    return diffLines.join('\n');
};

const CompareModal: React.FC<{
    isOpen: boolean;
    onClose: () => void;
}> = ({ isOpen, onClose }) => {
    const [file1, setFile1] = useState(Object.keys(fileContents)[0]);
    const [file2, setFile2] = useState(Object.keys(fileContents)[2]);
    const [diffResult, setDiffResult] = useState('');

    const handleGenerateDiff = () => {
        const content1 = fileContents[file1];
        const content2 = fileContents[file2];
        setDiffResult(generateDiff(content1, content2));
    };

    if (!isOpen) return null;
    
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
                <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="text-xl font-semibold">Compare Smart Contracts</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800">&times;</button>
                </div>
                <div className="p-6 space-y-4 overflow-y-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                        <div className="w-full">
                            <label htmlFor="file1" className="block text-sm font-medium text-gray-700">Original File</label>
                            <select id="file1" value={file1} onChange={e => setFile1(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md font-mono">
                                {Object.keys(fileContents).map(name => <option key={name}>{name}</option>)}
                            </select>
                        </div>
                        <div className="w-full">
                            <label htmlFor="file2" className="block text-sm font-medium text-gray-700">New File</label>
                            <select id="file2" value={file2} onChange={e => setFile2(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md font-mono">
                                {Object.keys(fileContents).map(name => <option key={name}>{name}</option>)}
                            </select>
                        </div>
                        <button onClick={handleGenerateDiff} className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                            Generate Diff
                        </button>
                    </div>
                    {diffResult && (
                        <div>
                            <h3 className="text-lg font-semibold mt-4 mb-2">Differences</h3>
                            <pre className="p-4 bg-editor-bg rounded-md text-xs font-mono overflow-auto max-h-[50vh]">
                                {diffResult.split('\n').map((line, index) => {
                                    const colorClass = line.startsWith('+') ? 'bg-emerald-900/50 '
                                                     : line.startsWith('-') ? 'bg-red-900/50 '
                                                     : 'text-gray-400';
                                    return (
                                    <div key={index} className={colorClass}>
                                        <span className={`${line.startsWith('+') ? 'text-emerald-300' : line.startsWith('-') ? 'text-red-300' : 'text-gray-400'}`}>{line}</span>
                                    </div>
                                    );
                                })}
                            </pre>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};


export const Sandbox: React.FC = () => {
    const [activeFile, setActiveFile] = useState('Token.sol');
    const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);

    return (
        <>
            <CompareModal isOpen={isCompareModalOpen} onClose={() => setIsCompareModalOpen(false)} />
            <div className="flex flex-col h-[calc(100vh-120px)] bg-white rounded-lg border border-gray-200 shadow-sm">
            <div className="flex-1 flex overflow-hidden">
                {/* File Explorer Sidebar */}
                <div className="w-1/5 bg-gray-50 border-r border-gray-200 p-4 font-mono text-sm">
                <h3 className="font-semibold text-gray-800 mb-2">Files</h3>
                <button 
                    onClick={() => setIsCompareModalOpen(true)}
                    className="w-full text-left mb-4 text-sm font-medium text-indigo-600 hover:text-indigo-800 flex items-center gap-2 p-1 rounded-md hover:bg-indigo-50"
                >
                    <IconCompare className="w-5 h-5" />
                    Compare Contracts
                </button>
                <ul className="space-y-2">
                    <li>
                    <span className="text-gray-500">project/</span>
                    <ul className="pl-4 mt-1 space-y-1 border-l border-gray-300">
                        {Object.keys(fileContents).map(fileName => (
                            <li 
                                key={fileName}
                                onClick={() => setActiveFile(fileName)}
                                className={`${activeFile === fileName ? 'bg-indigo-100 text-indigo-700' : 'hover:bg-gray-100'} p-1 rounded-md cursor-pointer`}
                            >
                                ├─ {fileName}
                            </li>
                        ))}
                    </ul>
                    </li>
                </ul>
                </div>

                {/* Main Editor and Right Panel */}
                <div className="w-4/5 flex flex-col">
                {/* Top Tabs */}
                <div className="flex border-b border-gray-200">
                    {Object.keys(fileContents).map(fileName => (
                         <button 
                            key={fileName} 
                            onClick={() => setActiveFile(fileName)}
                            className={`border-r border-gray-200 px-4 py-2 text-sm font-medium ${activeFile === fileName ? 'bg-white text-indigo-700' : 'text-gray-500 hover:bg-gray-50 bg-gray-50'}`}
                         >
                            {fileName}
                        </button>
                    ))}
                </div>
                
                {/* Code Editor Window */}
                <div className="flex-1 bg-editor-bg p-4 overflow-auto">
                    <pre><code className="text-gray-300 font-mono text-sm">{fileContents[activeFile]}</code></pre>
                </div>
                </div>
            </div>
            
            {/* Bottom Panel */}
            <div className="h-1/4 border-t border-gray-200 flex flex-col">
                <div className="flex border-b border-gray-200">
                    <button className="px-4 py-2 text-sm font-medium text-indigo-700 bg-gray-50">Console Logs</button>
                    <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50">Errors</button>
                    <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50">Gas Estimation</button>
                    <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50">Test Run</button>
                </div>
                <div className="flex-1 p-4 bg-gray-50 font-mono text-xs text-gray-600 overflow-y-auto">
                    <p>> Compiling {activeFile}...</p>
                    <p className="text-emerald-600">> Compilation successful.</p>
                    <p>> Running tests...</p>
                </div>
            </div>
            </div>
        </>
    );
};