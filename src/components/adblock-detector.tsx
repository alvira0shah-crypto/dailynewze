'use client';

import { useState, useEffect } from 'react';
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription } from '@/components/ui/alert-dialog';
import { ShieldAlert } from 'lucide-react';

export function AdBlockerDetector() {
  const [isAdBlockerActive, setIsAdBlockerActive] = useState(false);

  useEffect(() => {
    // We use a bait file. If it fails to load, an ad blocker is likely active.
    fetch('/ads.js')
      .then(() => {
        // File loaded, no ad blocker detected (or it's not blocking this file)
        setIsAdBlockerActive(false);
      })
      .catch(() => {
        // Fetch failed, ad blocker is likely active
        setIsAdBlockerActive(true);
      });
  }, []);

  return (
    <AlertDialog open={isAdBlockerActive}>
      <AlertDialogContent className="max-w-md text-center">
        <AlertDialogHeader>
          <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full mb-4">
            <ShieldAlert className="h-10 w-10" />
          </div>
          <AlertDialogTitle className="text-2xl font-bold">Ad Blocker Detected</AlertDialogTitle>
          <AlertDialogDescription className="text-muted-foreground pt-2">
            It looks like you're using an ad blocker. This website relies on ad revenue to stay online and provide free content.
            <br /><br />
            <strong>Please disable your ad blocker for Daily Newze to continue browsing.</strong>
          </AlertDialogDescription>
        </AlertDialogHeader>
      </AlertDialogContent>
    </AlertDialog>
  );
}
