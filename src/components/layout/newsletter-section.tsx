import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterSection() {
  return (
    <section className="bg-primary text-primary-foreground rounded-3xl -mt-20 relative z-10 shadow-2xl">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 md:px-12 py-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-2">
                    Subscribe Our Newsletter
                </h2>
                <p className="opacity-80 text-sm">
                    Get the most update from our news
                </p>
            </div>
            <form className="w-full">
                <div className="relative">
                    <Input 
                        type="email" 
                        placeholder="Your email address" 
                        className="bg-white/90 text-foreground w-full h-12 pl-5 pr-32 rounded-full focus-visible:ring-offset-0 focus-visible:ring-4 focus-visible:ring-white/50 transition-all duration-300"
                    />
                    <Button type="submit" className="absolute right-1.5 top-1/2 -translate-y-1/2 h-9 rounded-full px-5">
                        Subscribe
                    </Button>
                </div>
            </form>
        </div>
      </div>
    </section>
  );
}
