import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";

export function NewsletterSection() {
  return (
    <section className="py-12 sm:py-16 bg-gray-50 dark:bg-gray-900/50 border-t border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="flex justify-center items-center gap-3 mb-4">
            <Mail className="w-6 h-6 text-primary" />
            <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white">
                Subscribe to Our Newsletter
            </h2>
        </div>
        <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Get the latest articles, news, and social media tips delivered straight to your inbox. Stay ahead of the curve with Daily Newze.
        </p>
        <form className="flex max-w-lg mx-auto">
            <Input 
                type="email" 
                placeholder="Enter your email address..." 
                className="rounded-r-none focus-visible:ring-0 h-12 text-base"
            />
            <Button type="submit" className="rounded-l-none h-12">
                Subscribe
            </Button>
        </form>
      </div>
    </section>
  );
}
