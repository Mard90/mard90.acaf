import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Facebook, Instagram, Twitter, Link as LinkIcon } from 'lucide-react';
import { Button } from '../components/ui/button';
import { blogPosts } from '../data/mock';
import { toast } from 'sonner';

const BlogPostPage = () => {
  const { id } = useParams();
  const post = blogPosts.find(p => p.id === id);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Artigo não encontrado</h1>
          <Button asChild>
            <Link to="/diario">Voltar ao Diário</Link>
          </Button>
        </div>
      </div>
    );
  }

  const shareUrl = window.location.href;

  const handleShare = (platform) => {
    const text = post.title;
    
    switch (platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank');
        break;
      case 'instagram':
        navigator.clipboard.writeText(shareUrl);
        toast.success('Link copiado! Cole no Instagram para partilhar.');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(text)}`, '_blank');
        break;
      case 'copy':
        navigator.clipboard.writeText(shareUrl);
        toast.success('Link copiado!');
        break;
      default:
        break;
    }
  };

  // Get related posts (same category, different id)
  const relatedPosts = blogPosts.filter(p => p.category === post.category && p.id !== post.id).slice(0, 2);

  return (
    <div className="min-h-screen bg-[hsl(40,30%,98%)]">
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px]">
        <img 
          src={post.image} 
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="container mx-auto">
            <Link 
              to="/diario" 
              className="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar ao Diário
            </Link>
            <span className="inline-block px-3 py-1 bg-[hsl(348,70%,30%)] text-white text-sm rounded-full mb-4">
              {post.category}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-white/80">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {new Date(post.date).toLocaleDateString('pt-PT', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </span>
              <span className="flex items-center gap-2">
                <User className="w-4 h-4" />
                {post.author}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <article className="bg-white rounded-2xl p-8 shadow-sm">
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  {post.excerpt}
                </p>
                <div className="prose prose-lg max-w-none">
                  <p className="text-muted-foreground leading-relaxed">
                    {post.content}
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    A ACAF continua a desenvolver o seu trabalho de preservação e divulgação 
                    da cultura tradicional portuguesa, mantendo vivas as tradições que nos definem 
                    enquanto comunidade.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    Agradecemos a todos os que participaram e apoiaram esta iniciativa. 
                    Juntos, continuamos a construir um legado cultural para as gerações futuras.
                  </p>
                </div>

                {/* Share Section */}
                <div className="mt-8 pt-8 border-t border-border">
                  <h3 className="font-semibold text-[hsl(25,40%,15%)] mb-4">Partilhar nas Redes Sociais</h3>
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleShare('facebook')}
                      className="flex items-center gap-2 px-4 py-2 bg-[#1877F2] text-white rounded-lg hover:opacity-90 transition-opacity"
                    >
                      <Facebook className="w-5 h-5" />
                      Facebook
                    </button>
                    <button
                      onClick={() => handleShare('instagram')}
                      className="flex items-center gap-2 px-4 py-2 bg-[#E4405F] text-white rounded-lg hover:opacity-90 transition-opacity"
                    >
                      <Instagram className="w-5 h-5" />
                      Instagram
                    </button>
                    <button
                      onClick={() => handleShare('copy')}
                      className="flex items-center gap-2 px-4 py-2 bg-[hsl(40,30%,90%)] text-[hsl(25,40%,25%)] rounded-lg hover:bg-[hsl(40,30%,85%)] transition-colors"
                    >
                      <LinkIcon className="w-5 h-5" />
                      Copiar Link
                    </button>
                  </div>
                </div>
              </article>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {relatedPosts.length > 0 && (
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <h3 className="font-semibold text-[hsl(25,40%,15%)] mb-6">Artigos Relacionados</h3>
                  <div className="space-y-4">
                    {relatedPosts.map((relatedPost) => (
                      <Link 
                        key={relatedPost.id}
                        to={`/diario/${relatedPost.id}`}
                        className="block group"
                      >
                        <div className="flex gap-4">
                          <img 
                            src={relatedPost.image} 
                            alt={relatedPost.title}
                            className="w-20 h-20 rounded-lg object-cover shrink-0"
                          />
                          <div>
                            <h4 className="font-medium text-[hsl(25,40%,15%)] group-hover:text-[hsl(348,70%,30%)] transition-colors line-clamp-2">
                              {relatedPost.title}
                            </h4>
                            <p className="text-sm text-muted-foreground mt-1">
                              {new Date(relatedPost.date).toLocaleDateString('pt-PT')}
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPostPage;
