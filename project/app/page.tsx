'use client';

import { useState } from 'react';
import { AddressInput } from '@/components/AddressInput';
import { ResultsCard } from '@/components/ResultsCard';
import { ErrorCard } from '@/components/ErrorCard';
import { TwitterVerification } from '@/components/TwitterVerification';
import { MonadChecker, TransactionData } from '@/lib/blockchain';

export default function Home() {
  const [isVerified, setIsVerified] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<TransactionData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [currentAddress, setCurrentAddress] = useState<string>('');

  const handleVerified = () => {
    setIsVerified(true);
  };

  const handleCheck = async (address: string) => {
    setLoading(true);
    setError(null);
    setCurrentAddress(address);

    // Show loading state but keep previous data visible
    // This prevents UI jumping and provides instant feedback
    
    try {
      const checker = new MonadChecker();
      
      // Get instant results (cached or demo data)
      const result = await checker.getTransactionHistory(address);
      console.log('Transaction data received:', result);
      setData(result);
      setLoading(false);

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
      console.error('Error checking gas usage:', err);
      setLoading(false);
    }
  };

  const handleRetry = () => {
    if (currentAddress) {
      handleCheck(currentAddress);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-50 to-cyan-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Monad Gas Usage Checker
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Analyze your wallet's transaction history on the Monad testnet. 
            Get detailed insights into gas usage, spending patterns, and transaction metrics.
          </p>
        </div>

        {!isVerified ? (
          /* Twitter Verification Section */
          <div className="mb-8">
            <TwitterVerification onVerified={handleVerified} />
          </div>
        ) : (
          <>
            {/* Input Section */}
            <div className="mb-8">
              <AddressInput onCheck={handleCheck} loading={loading} />
            </div>

            {/* Results Section */}
            <div className="space-y-6">
              {error && <ErrorCard error={error} onRetry={handleRetry} />}
              {data && <ResultsCard data={data} address={currentAddress} />}
            </div>
          </>
        )}
      </div>
    </main>

  );
}