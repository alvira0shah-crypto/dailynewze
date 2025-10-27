'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { DownloadCloud, Timer } from 'lucide-react';

interface DownloadButtonProps {
  redirectUrl: string;
}

export function DownloadButton({ redirectUrl }: DownloadButtonProps) {
  const [isClicked, setIsClicked] = useState(false);
  const [countdown, setCountdown] = useState(10);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isClicked && countdown > 0) {
      timer = setTimeout(() => {
        setCountdown(countdown - 1);
        setProgress((10 - (countdown - 1)) * 10);
      }, 1000);
    } else if (countdown === 0) {
      window.location.href = redirectUrl;
    }
    return () => clearTimeout(timer);
  }, [isClicked, countdown, redirectUrl]);

  const handleClick = () => {
    setIsClicked(true);
    setProgress(10); 
  };

  return (
    <div className="bg-card border rounded-xl p-6 md:p-8 flex flex-col items-center justify-center text-center shadow-lg my-8">
      {!isClicked ? (
        <>
          <h3 className="text-xl md:text-2xl font-bold mb-3">Download Your File</h3>
          <p className="text-muted-foreground mb-6 max-w-sm">
            Click the button below to start the download process. Please wait for the timer to complete.
          </p>
          <Button onClick={handleClick} size="lg" className="group shadow-lg transition-transform hover:scale-105">
            <DownloadCloud className="mr-2 h-5 w-5 transition-transform group-hover:animate-bounce" />
            Start Download
          </Button>
        </>
      ) : (
        <div className="w-full max-w-sm">
          <h3 className="text-xl md:text-2xl font-bold mb-4">Preparing your download...</h3>
          <div className="flex items-center justify-center gap-3 mb-4">
             <Timer className="h-6 w-6 text-primary" />
             <p className="text-2xl font-bold text-primary tabular-nums">
                {`0:${countdown.toString().padStart(2, '0')}`}
             </p>
          </div>
          <Progress value={progress} className="w-full h-3 mb-4" />
          <p className="text-sm text-muted-foreground">
            Your download will begin automatically.
          </p>
        </div>
      )}
    </div>
  );
}
