'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Twitter, ExternalLink, CheckCircle } from 'lucide-react';

interface TwitterVerificationProps {
  onVerified: () => void;
}

export function TwitterVerification({ onVerified }: TwitterVerificationProps) {
  const [isFollowing, setIsFollowing] = useState(false);
  const [showVerification, setShowVerification] = useState(false);

  const handleFollowClick = () => {
    window.open('https://x.com/jaggadaku931', '_blank');
    setShowVerification(true);
  };

  const handleVerifyClick = () => {
    setIsFollowing(true);
    setTimeout(() => {
      onVerified();
    }, 1000);
  };

  return (
    <Card className="w-full max-w-md mx-auto shadow-lg border-0 bg-white/80 backdrop-blur-sm">
      <CardHeader className="text-center pb-4">
        <CardTitle className="text-2xl font-bold text-gray-800 flex items-center justify-center gap-2">
          <Twitter className="w-6 h-6 text-blue-500" />
          Follow to Continue
        </CardTitle>
        <p className="text-gray-600 text-sm">
          Follow our Twitter account to access the Monad Gas Checker
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
            <p className="text-sm text-gray-700 mb-3">
              Please follow <span className="font-semibold text-blue-600">@jaggadaku931</span> on Twitter/X to continue
            </p>
            <Button 
              onClick={handleFollowClick}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold transition-all duration-200"
            >
              <Twitter className="w-4 h-4 mr-2" />
              Follow @jaggadaku931
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          </div>

          {showVerification && (
            <div className="bg-green-50 p-4 rounded-lg border border-green-100 animate-fade-in">
              <p className="text-sm text-gray-700 mb-3">
                After following, click the button below to verify and continue
              </p>
              <Button 
                onClick={handleVerifyClick}
                disabled={isFollowing}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold transition-all duration-200 disabled:opacity-50"
              >
                {isFollowing ? (
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    Verified! Redirecting...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    I've Followed - Continue
                  </div>
                )}
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}