'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TransactionData } from '@/lib/blockchain';
import { Coins, Fuel, Hash, ExternalLink, TrendingUp } from 'lucide-react';

interface ResultsCardProps {
  data: TransactionData;
  address: string;
}

export function ResultsCard({ data, address }: ResultsCardProps) {
  const formatNumber = (num: string) => {
    const value = parseFloat(num);
    if (value === 0) return '0';
    if (value < 0.000001) return '< 0.000001';
    if (value < 1) return value.toFixed(8);
    return value.toFixed(6);
  };

  const explorerUrl = `${process.env.NEXT_PUBLIC_EXPLORER_URL}/address/${address}`;

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-xl border-0 bg-white/90 backdrop-blur-sm mt-6">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            Usage Analytics
          </CardTitle>
          <Badge variant="secondary" className="bg-purple-100 text-purple-700">
            Monad Testnet
          </Badge>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span className="font-mono bg-gray-100 px-2 py-1 rounded text-xs">
            {address.slice(0, 6)}...{address.slice(-4)}
          </span>
          <a
            href={explorerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-600 hover:text-purple-800 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          {/* MONAD Tokens Spent */}
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-lg border border-purple-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Coins className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Total MONAD Spent</h3>
                  <p className="text-sm text-gray-600">Sum of all outgoing transactions</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-purple-700">
                  {formatNumber(data.totalMonadSpent)}
                </p>
                <p className="text-sm text-gray-600">MONAD</p>
              </div>
            </div>
          </div>

          {/* Gas Fees */}
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border border-blue-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Fuel className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Total Gas Fees</h3>
                  <p className="text-sm text-gray-600">Sum of all gas costs</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-blue-700">
                  {formatNumber(data.totalGasSpent)}
                </p>
                <p className="text-sm text-gray-600">MONAD</p>
              </div>
            </div>
          </div>

          {/* Transaction Count */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Hash className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Total Transactions</h3>
                  <p className="text-sm text-gray-600">Number of outgoing transactions</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-green-700">
                  {data.transactionCount.toLocaleString()}
                </p>
                <p className="text-sm text-gray-600">Transactions</p>
              </div>
            </div>
          </div>

          {/* Average Gas per Transaction */}
          <div className="bg-gradient-to-r from-orange-50 to-red-50 p-4 rounded-lg border border-orange-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Average Gas per TX</h3>
                  <p className="text-sm text-gray-600">Gas cost per transaction</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-orange-700">
                  {data.transactionCount > 0 
                    ? formatNumber((parseFloat(data.totalGasSpent) / data.transactionCount).toString())
                    : '0'
                  }
                </p>
                <p className="text-sm text-gray-600">MONAD</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-gray-500">
          Data scanned from the last 1000 blocks on Monad Testnet
        </div>
      </CardContent>
    </Card>
  );
}