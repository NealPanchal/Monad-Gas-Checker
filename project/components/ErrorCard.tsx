'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorCardProps {
  error: string;
  onRetry?: () => void;
}

export function ErrorCard({ error, onRetry }: ErrorCardProps) {
  return (
    <Card className="w-full max-w-md mx-auto shadow-lg border-0 bg-red-50/80 backdrop-blur-sm mt-6">
      <CardHeader className="text-center pb-4">
        <CardTitle className="text-xl font-bold text-red-700 flex items-center justify-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          Error
        </CardTitle>
      </CardHeader>
      <CardContent className="text-center space-y-4">
        <p className="text-red-600 text-sm leading-relaxed">
          {error}
        </p>
        {onRetry && (
          <Button 
            onClick={onRetry}
            variant="outline"
            className="w-full border-red-200 text-red-700 hover:bg-red-50"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
        )}
      </CardContent>
    </Card>
  );
}