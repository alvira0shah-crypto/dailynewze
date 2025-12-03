'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ThumbsUp, ThumbsDown, Frown, Meh, Smile, Laugh } from 'lucide-react';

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
    { name: 'sad', icon: <Frown className="w-7 h-7" />, colorClass: 'hover:text-red-500' },
    { name: 'neutral', icon: <Meh className="w-7 h-7" />, colorClass: 'hover:text-amber-500' },
    { name: 'happy', icon: <Smile className="w-7 h-7" />, colorClass: 'hover:text-green-500' },
    { name: 'very-happy', icon: <Laugh className="w-7 h-7" />, colorClass: 'hover:text-blue-500' },
  ];

  return (
    <div className="my-10">
        <div className="bg-card border rounded-xl shadow-md overflow-hidden">
            <div className="p-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
                    <div className="flex-1">
                        <h3 className="text-xl font-bold text-foreground mb-2">Was this article helpful?</h3>
                        <p className="text-muted-foreground text-sm">Let us know how we did. Your feedback helps us improve.</p>
                    </div>

                    <div className="flex items-center gap-3 bg-muted/50 p-2 rounded-full">
                        {reactions.map((reaction) => (
                            <motion.button
                                key={reaction.name}
                                onClick={() => handleReaction(reaction.name)}
                                className={`p-2.5 rounded-full transition-colors duration-200 ${
                                selectedReaction === reaction.name
                                    ? 'bg-primary/20 text-primary'
                                    : `text-muted-foreground hover:bg-background/60 ${reaction.colorClass}`
                                }`}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                aria-label={reaction.name}
                            >
                                {reaction.icon}
                            </motion.button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-muted/50 px-6 py-4 border-t flex flex-col sm:flex-row items-center justify-center gap-x-8 gap-y-4 text-sm">
                <div className="flex items-center gap-3 text-green-600">
                    <ThumbsUp className="w-5 h-5" />
                    <div className="text-left">
                        <p className="font-bold text-base tabular-nums">{likes.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">Happy Users</p>
                    </div>
                </div>
                <div className="w-px h-8 bg-border hidden sm:block"></div>
                <div className="flex items-center gap-3 text-red-600">
                    <ThumbsDown className="w-5 h-5" />
                    <div className="text-left">
                        <p className="font-bold text-base tabular-nums">{dislikes.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">Unhappy Users</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}
