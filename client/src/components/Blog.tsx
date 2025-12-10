import { Calendar, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useSoundEffects } from "@/hooks/useSoundEffects";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  readTime: string;
}

const blogPosts: BlogPost[] = [
  {
    id: "transformer-evolution",
    title: "Why Transformers Dominate: From BERT to GPT",
    excerpt: "Attention mechanisms revolutionized NLP by eliminating recurrence. Exploring how self-attention, positional encoding, and parallel processing enable models like GPT to scale beyond LSTM limits while maintaining context across thousands of tokens.",
    date: "Nov 2024",
    tags: ["AI/ML", "Transformers", "NLP"],
    readTime: "6 min"
  },
  {
    id: "full-stack-philosophy",
    title: "The Brutalist Approach to Full-Stack Development",
    excerpt: "Modern web dev is bloated. Strip away the fluff—lean backend APIs, reactive frontends, zero unnecessary abstractions. Build fast, deploy faster, iterate ruthlessly. Architecture should serve the product, not the other way around.",
    date: "Oct 2024",
    tags: ["Full-Stack", "Architecture", "Philosophy"],
    readTime: "5 min"
  },
  {
    id: "ml-production",
    title: "Deploying ML Models: Theory vs Production Reality",
    excerpt: "Your model has 95% accuracy in notebooks but crashes in production. Discussing containerization, API latency, model versioning, data drift monitoring, and the unglamorous engineering that separates research from real-world ML systems.",
    date: "Sep 2024",
    tags: ["MLOps", "DevOps", "Production"],
    readTime: "8 min"
  },
  {
    id: "api-design",
    title: "RESTful APIs Are Dead. Long Live GraphQL? Not So Fast.",
    excerpt: "GraphQL promised to solve over-fetching and under-fetching. But it introduced complexity, security concerns, and caching nightmares. When REST is enough, when GraphQL shines, and why most teams overcomplicate their data layer.",
    date: "Aug 2024",
    tags: ["Backend", "APIs", "Architecture"],
    readTime: "7 min"
  }
];

export default function Blog() {
  const { playSound } = useSoundEffects();

  const handleCardClick = (postId: string) => {
    playSound("click");
  };

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card/30" id="blog">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="font-brutalist font-black text-4xl sm:text-5xl md:text-6xl text-foreground uppercase mb-4">
            <span className="text-primary">//</span> THOUGHTS
          </h2>
          <p className="font-mono text-lg text-muted-foreground">
            Raw technical insights without the buzzword spam
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {blogPosts.map((post, index) => (
            <article
              key={post.id}
              className="group relative border-2 border-primary/20 bg-card p-6 hover:border-primary/50 transition-all duration-300 hover-elevate active-elevate-2 cursor-pointer"
              onClick={() => handleCardClick(post.id)}
              onMouseEnter={() => playSound("hover")}
              style={{ animationDelay: `${index * 80}ms` }}
              data-testid={`card-blog-${post.id}`}
            >
              {/* Stripe accent */}
              <div className="absolute top-0 left-0 w-2 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
              
              {/* Content */}
              <div className="space-y-4 pl-4">
                {/* Meta */}
                <div className="flex items-center gap-3 text-xs font-mono text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span data-testid={`text-blog-date-${post.id}`}>{post.date}</span>
                  </div>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>

                {/* Title */}
                <h3 
                  className="font-brutalist font-black text-xl sm:text-2xl text-foreground group-hover:text-primary transition-colors"
                  data-testid={`text-blog-title-${post.id}`}
                >
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="font-sans text-muted-foreground leading-relaxed text-sm">
                  {post.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {post.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="font-mono text-xs bg-background border border-primary/20"
                      data-testid={`badge-blog-tag-${tag.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Read more indicator */}
                <div className="pt-2">
                  <span className="font-brutalist font-bold text-primary uppercase text-xs flex items-center gap-2 group-hover:gap-3 transition-all">
                    Read Article
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </div>

              {/* Corner accent */}
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary/30 group-hover:border-primary/70 transition-colors" />
            </article>
          ))}
        </div>

        {/* Coming Soon Note */}
        <div className="mt-12 text-center">
          <p className="font-mono text-sm text-muted-foreground">
            Full articles coming soon. Building in public, one brutal insight at a time.
          </p>
        </div>
      </div>
    </section>
  );
}
