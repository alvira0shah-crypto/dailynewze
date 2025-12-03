'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ThumbsUp, ThumbsDown, Frown, Meh, Smile, Laugh } from 'lucide-react';
import { Separator } from './ui/separator';

export function ArticleFeedback() {
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);
  const [selectedReaction, setSelectedReaction] = useState<string | null>(null);

  useEffect(() => {
    // Generate random numbers on client mount
    setLikes(Math.floor(Math.random() * (15000 - 2000 + 1)) + 2000);
    setDislikes(Math.floor(Math.random() * (78 - 5 + 1)) + 5);
  }, []);

  const handleReaction = (reaction: string) => {
    setSelectedReaction(reaction);
  };

  const reactions = [
    { name: 'sad', icon: <Frown className="w-7 h-7" /> },
    { name: 'neutral', icon: <Meh className="w-7 h-7" /> },
    { name: 'happy', icon: <Smile className="w-7 h-7" /> },
    { name: 'very-happy', icon: <Laugh className="w-7 h-7" /> },
  ];

  return (
    <div className="my-10">
        <div className="bg-card border rounded-xl p-6 shadow-md">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex-1 text-center md:text-left">
                    <h3 className="text-xl font-bold text-foreground mb-2">Was this article helpful?</h3>
                    <p className="text-muted-foreground text-sm">Let us know how we did. Your feedback helps us improve.</p>
                </div>
                <div className="flex items-center gap-3">
                    {reactions.map((reaction) => (
                        <motion.button
                            key={reaction.name}
                            onClick={() => handleReaction(reaction.name)}
                            className={`p-3 rounded-full transition-colors duration-200 ${
                            selectedReaction === reaction.name
                                ? 'bg-primary/20 text-primary'
                                : 'bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground'
                            }`}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            {reaction.icon}
                        </motion.button>
                    ))}
                </div>
            </div>
            <Separator className="my-6" />
            <div className="flex items-center justify-center gap-8">
                <div className="flex items-center gap-3 text-green-600">
                    <ThumbsUp className="w-6 h-6" />
                    <div className="text-left">
                        <p className="font-bold text-lg">{likes.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">Happy Users</p>
                    </div>
                </div>
                <div className="flex items-center gap-3 text-red-600">
                    <ThumbsDown className="w-6 h-6" />
                    <div className="text-left">
                        <p className="font-bold text-lg">{dislikes.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">Unhappy Users</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}
