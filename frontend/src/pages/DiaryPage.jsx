import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, Facebook, Instagram, Share2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { blogPosts } from '../data/mock';

const DiaryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  
  const categories = ['Todos', ...new Set(blogPosts.map(post => post.category))];
  
  const filteredPosts = selectedCategory === 'Todos' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const handleShare = (platform, post) => {
    const url = window.location.origin + `/diario/${post.id}`;
    const text = post.title;
    
    if (platform === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
    } else if (platform === 'instagram') {
      // Instagram doesn't have a direct share URL, copy to clipboard instead
      navigator.clipboard.writeText(url);
      alert('Link copiado! Cole no Instagram para partilhar.');
    }
  };

  return (
    <div className="min-h-screen bg-[hsl(40,30%,98%)]">
      {/* Hero */}
      <section className="py-16 bg-gradient-to-r from-[hsl(340,65%,47%)] to-[hsl(150,45%,35%)]">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Diário
          </h1>
          <p className="text-white/80 text-lg max-w-2xl">
            Acompanhe as notícias, histórias e acontecimentos da nossa associação. 
            Partilhe connosco a nossa jornada cultural.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-[hsl(340,65%,47%)] text-white'
                    : 'bg-[hsl(40,30%,96%)] text-[hsl(25,40%,25%)] hover:bg-[hsl(340,65%,90%)]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <article 
                key={post.id} 
                className={`blog-card card-hover animate-fade-in stagger-${(index % 4) + 1}`}
              >
                <div className="relative">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="blog-card-image"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-[hsl(348,70%,30%)] text-white text-xs rounded-full">
                    {post.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(post.date).toLocaleDateString('pt-PT')}
                    </span>
                    <span>•</span>
                    <span>{post.author}</span>
                  </div>
                  <h2 className="text-xl font-semibold text-[hsl(25,40%,15%)] mb-3">
                    {post.title}
                  </h2>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <Link 
                      to={`/diario/${post.id}`}
                      className="text-[hsl(348,70%,30%)] font-medium hover:underline text-sm flex items-center"
                    >
                      Ler Mais
                      <ArrowRight className="ml-1 w-4 h-4" />
                    </Link>
                    
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleShare('facebook', post)}
                        className="w-8 h-8 rounded-full bg-[hsl(40,30%,96%)] flex items-center justify-center hover:bg-[#1877F2] hover:text-white transition-colors"
                        title="Partilhar no Facebook"
                      >
                        <Facebook className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleShare('instagram', post)}
                        className="w-8 h-8 rounded-full bg-[hsl(40,30%,96%)] flex items-center justify-center hover:bg-[#E4405F] hover:text-white transition-colors"
                        title="Partilhar no Instagram"
                      >
                        <Instagram className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default DiaryPage;
