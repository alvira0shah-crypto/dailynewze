import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterSection() {
  return (
    <section className="bg-primary text-primary-foreground rounded-3xl -mt-20 relative z-10 shadow-2xl">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 md:px-12 py-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2">
                    Subscribe Our Newsletter
                </h2>
                <p className="opacity-80">
                    Get the most update from our news
                </p>
            </div>
            <form className="w-full">
                <div className="relative">
                    <Input 
                        type="email" 
                        placeholder="Your email address" 
                        className="bg-white/90 text-foreground w-full h-14 pl-5 pr-36 rounded-full focus-visible:ring-offset-0 focus-visible:ring-4 focus-visible:ring-white/50 transition-all duration-300"
                    />
                    <Button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 h-10 rounded-full px-6">
                        Subscribe
                    </Button>
                </div>
            </form>
        </div>
      </div>
    </section>
  );
}
