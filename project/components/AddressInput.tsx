'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Wallet } from 'lucide-react';

interface AddressInputProps {
  onCheck: (address: string) => void;
  loading: boolean;
}

export function AddressInput({ onCheck, loading }: AddressInputProps) {
  const [address, setAddress] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (address.trim()) {
      onCheck(address.trim());
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto shadow-lg border-0 bg-white/80 backdrop-blur-sm">
      <CardHeader className="text-center pb-4">
        <CardTitle className="text-2xl font-bold text-gray-800 flex items-center justify-center gap-2">
          <Wallet className="w-6 h-6 text-purple-600" />
          Monad Gas Checker
        </CardTitle>
        <p className="text-gray-600 text-sm">
          Enter your wallet address to check gas usage and transaction history
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Input
              type="text"
              placeholder="0x1234...abcd (Wallet Address)"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="pr-12 h-12 text-sm bg-white border-gray-200 focus:border-purple-400 focus:ring-purple-400"
              disabled={loading}
            />
            <Wallet className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
          <Button 
            type="submit" 
            className="w-full h-12 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold transition-all duration-100 transform hover:scale-105 disabled:transform-none disabled:opacity-50"
            disabled={loading || !address.trim()}
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Loading...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4" />
                Instant Check
              </div>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}