'use client';

import { useState, useEffect, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { getArticles } from '@/lib/data';
import type { Article } from '@/types';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export function SearchComponent() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Article[]>([]);
  const allArticles = useRef<Article[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    allArticles.current = getArticles();
  }, []);

  useEffect(() => {
    if (query.length > 1) {
      const filteredArticles = allArticles.current.filter((article) =>
        article.title.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filteredArticles);
    } else {
      setResults([]);
    }
  }, [query]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setResults([]);
        setQuery('');
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [searchRef]);


  return (
    <div className="max-w-lg mx-auto" ref={searchRef}>
      <form className="flex">
        <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
                placeholder="Search articles..." 
                className="pl-10 h-12 rounded-r-none focus-visible:ring-0" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
        </div>
        <Button type="submit" className="h-12 rounded-l-none">Find Now</Button>
      </form>
      {results.length > 0 && (
        <Card className="mt-2 text-left absolute z-10 w-full max-w-lg">
            <div className="p-4 max-h-96 overflow-y-auto">
                {results.map((article) => {
                    const image = PlaceHolderImages.find(p => p.id === article.image);
                    return (
                        <Link 
                            key={article.id}
                            href={`/${article.categorySlug}/${article.slug}`}
                            onClick={() => { setQuery(''); setResults([]); }}
                            className="block p-3 hover:bg-muted rounded-lg"
                        >
                            <div className="flex items-center gap-4">
                                {image && (
                                    <div className="flex-shrink-0 h-16 w-16 relative rounded-md overflow-hidden">
                                        <Image src={image.imageUrl} alt={article.title} fill className="object-cover" data-ai-hint={image.imageHint}/>
                                    </div>
                                )}
                                <div>
                                    <h4 className="font-semibold text-sm line-clamp-2">{article.title}</h4>
                                    <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{article.excerpt}</p>
                                </div>
                            </div>
                        </Link>
                    )
                })}
            </div>
        </Card>
      )}
    </div>
  );
}
