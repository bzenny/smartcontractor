
import { GoogleGenAI } from "@google/genai";
import type { QuickBuildParams } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd handle this more gracefully.
  // For this context, we assume the key is available.
  console.warn("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generateContract = async (params: QuickBuildParams): Promise<string> => {
  const { name, symbol, supply, isMintable, isBurnable, ownerAddress } = params;

  const prompt = `
    Generate a complete, secure, and production-ready Solidity smart contract for an ERC-20 token.
    The contract should be licensed under MIT and use Solidity version ^0.8.20.

    Please adhere to the following specifications:
    1.  **Contract Name**: The contract should be named "${name.replace(/\s+/g, '')}".
    2.  **Token Name**: The token's public name should be "${name}".
    3.  **Token Symbol**: The token's symbol should be "${symbol}".
    4.  **Initial Supply**: The initial total supply should be ${supply} tokens. The decimals should be 18.
    5.  **Ownership**: The contract should be ownable, with the initial owner being the address: ${ownerAddress || 'msg.sender'}. Use OpenZeppelin's Ownable contract.
    6.  **Mintable Feature**: The contract should ${isMintable ? 'include a minting function, callable only by the owner, to create new tokens.' : 'NOT have a public minting function.'}
    7.  **Burnable Feature**: The contract should ${isBurnable ? 'allow token holders to burn their own tokens.' : 'NOT have a burn function.'}

    The initial supply of ${supply} tokens should be minted to the owner's address in the constructor.

    Please provide only the complete Solidity code, without any additional explanations, introductions, or markdown formatting. The code should start with "// SPDX-License-Identifier: MIT" and end with the closing brace of the contract.
    Import the necessary OpenZeppelin contracts directly from their GitHub repository URL (e.g., "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/v5.0.0/contracts/...").
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: prompt,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error generating contract with Gemini API:", error);
    throw new Error("Failed to generate smart contract. Please check your inputs and try again.");
  }
};
