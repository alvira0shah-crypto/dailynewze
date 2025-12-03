"use client"

import * as React from "react"
import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from "embla-carousel-react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type CarouselApi = UseEmblaCarouselType[1]

interface TagsCarouselProps {
    tags: string[];
    initialSelected?: string;
}

export function TagsCarousel({ tags, initialSelected }: TagsCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    dragFree: true,
  });
  const [selectedTag, setSelectedTag] = React.useState(initialSelected || tags[1] || tags[0]);

  const scrollPrev = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  const onSelect = React.useCallback((api: CarouselApi) => {
    if (!api) return;
    // You can add logic here if needed when the carousel settles
  }, [])

  React.useEffect(() => {
    if (!emblaApi) return;
    onSelect(emblaApi);
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <div className="relative bg-card p-2 rounded-full border shadow-sm">
        <div className="absolute left-2 top-1/2 -translate-y-1/2 z-10">
            <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 rounded-full bg-background/80 backdrop-blur-sm hover:bg-accent"
                onClick={scrollPrev}
            >
                <ChevronLeft className="h-5 w-5" />
                <span className="sr-only">Previous</span>
            </Button>
        </div>
        <div className="overflow-hidden mx-12">
            <div ref={emblaRef}>
                <div className="flex gap-2 py-1">
                    {tags.map((tag) => (
                    <div key={tag} className="flex-[0_0_auto]">
                        <Button
                            variant={selectedTag === tag ? "default" : "ghost"}
                            className={cn(
                                "rounded-full px-4 h-9 transition-colors duration-200",
                                selectedTag === tag 
                                ? "bg-foreground text-background shadow-md" 
                                : "bg-muted/50 hover:bg-muted"
                            )}
                            onClick={() => setSelectedTag(tag)}
                        >
                        {tag}
                        </Button>
                    </div>
                    ))}
                </div>
            </div>
        </div>
        <div className="absolute right-2 top-1/2 -translate-y-1/2 z-10">
            <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 rounded-full bg-background/80 backdrop-blur-sm hover:bg-accent"
                onClick={scrollNext}
            >
                <ChevronRight className="h-5 w-5" />
                <span className="sr-only">Next</span>
            </Button>
        </div>
    </div>
  )
}
