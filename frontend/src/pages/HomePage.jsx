import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { siteConfig, heroImages, activities, events, blogPosts, boardMembers } from '../data/mock';

const HomePage = () => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return {
      day: date.getDate(),
      month: date.toLocaleDateString('pt-PT', { month: 'short' }).toUpperCase()
    };
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="hero-section"
        style={{ backgroundImage: `url(${heroImages.main})` }}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <h4 className="text-[hsl(38,70%,50%)] font-medium mb-2 animate-fade-in">
              {siteConfig.fullName}
            </h4>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 animate-fade-in stagger-1">
              Sobre Nós
            </h1>
            <p className="text-lg text-white/90 mb-8 leading-relaxed animate-fade-in stagger-2">
              {siteConfig.description}
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in stagger-3">
              <Button 
                asChild
                size="lg"
                className="bg-[hsl(38,70%,50%)] hover:bg-[hsl(38,70%,45%)] text-[hsl(25,40%,15%)] font-semibold"
              >
                <Link to="/atividades">
                  Descobrir Atividades
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button 
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                <Link to="/contacto">
                  Contactar
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section className="py-20 bg-[hsl(40,30%,98%)]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[hsl(25,40%,15%)] mb-4 section-title section-title-center">
              As Nossas Atividades
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {activities.map((activity, index) => (
              <Link 
                key={activity.id} 
                to={`/atividades/${activity.slug}`}
                className={`activity-card card-hover bg-white rounded-xl overflow-hidden shadow-md animate-fade-in stagger-${(index % 4) + 1}`}
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={activity.image} 
                    alt={activity.name}
                    className="activity-image w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-[hsl(25,40%,15%)] mb-2 line-clamp-2">
                    {activity.name}
                  </h3>
                  <p className="text-sm text-muted-foreground italic line-clamp-2 mb-2">
                    "{activity.shortDescription}"
                  </p>
                  {activity.author && (
                    <p className="text-xs text-[hsl(348,70%,30%)] font-medium">
                      — {activity.author}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
            <div>
              <h4 className="text-[hsl(38,70%,50%)] font-medium mb-2">Próximos</h4>
              <h2 className="text-3xl md:text-4xl font-bold text-[hsl(25,40%,15%)] section-title">
                Eventos
              </h2>
            </div>
            <Button asChild variant="outline" className="border-[hsl(348,70%,30%)] text-[hsl(348,70%,30%)]">
              <Link to="/eventos">
                Ver Todos
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {events.slice(0, 2).map((event) => {
              const { day, month } = formatDate(event.date);
              return (
                <div key={event.id} className="flex flex-col sm:flex-row gap-6 bg-[hsl(40,30%,98%)] rounded-xl overflow-hidden card-hover">
                  <div className="relative sm:w-2/5 h-48 sm:h-auto">
                    <div className="event-date-badge">
                      <span className="day">{day}</span>
                      <span className="month">{month}</span>
                    </div>
                    <img 
                      src={event.image} 
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="sm:w-3/5 p-6">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {event.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {event.location}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-[hsl(25,40%,15%)] mb-3">
                      {event.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {event.description}
                    </p>
                    <Link 
                      to={`/eventos/${event.id}`}
                      className="text-[hsl(348,70%,30%)] font-medium hover:underline"
                    >
                      Saber Mais
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Board Members Section */}
      <section className="py-20 bg-[hsl(40,30%,96%)]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[hsl(25,40%,15%)] mb-4 section-title section-title-center">
              Corpos Sociais
            </h2>
          </div>
          
          {/* Direção */}
          <div className="mb-12">
            <h3 className="text-xl font-semibold text-center text-[hsl(348,70%,30%)] mb-8">
              {boardMembers.direcao.title}
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {boardMembers.direcao.members.map((member, index) => (
                <div key={index} className="board-member-card bg-white rounded-xl shadow-sm card-hover">
                  <img 
                    src={member.image || 'https://img.freepik.com/fotos-gratis/retrato-de-homem-branco-isolado_53876-40306.jpg'} 
                    alt={member.name}
                    className="w-24 h-24 mx-auto"
                  />
                  <h5 className="font-semibold text-[hsl(348,70%,30%)] mb-1">{member.role}</h5>
                  <p className="text-sm text-muted-foreground">{member.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[hsl(25,40%,15%)] section-title">
                Últimos Registos
              </h2>
            </div>
            <Button asChild variant="outline" className="border-[hsl(348,70%,30%)] text-[hsl(348,70%,30%)]">
              <Link to="/diario">
                Ver Todos
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(0, 3).map((post) => (
              <article key={post.id} className="blog-card card-hover">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="blog-card-image"
                />
                <div className="p-6">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(post.date).toLocaleDateString('pt-PT')}
                    </span>
                    <span className="text-[hsl(348,70%,30%)]">{post.category}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-[hsl(25,40%,15%)] mb-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <Link 
                    to={`/diario/${post.id}`}
                    className="text-[hsl(348,70%,30%)] font-medium hover:underline text-sm"
                  >
                    Ler Mais
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section 
        className="py-20 relative bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImages.newsletter})` }}
      >
        <div className="absolute inset-0 bg-[hsl(348,70%,30%)]/80"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-[hsl(38,70%,50%)] font-medium mb-2">Quer se manter a par das novidades?</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
              Subscreva a Nossa Newsletter
            </h2>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input 
                type="email" 
                placeholder="Introduza o seu e-mail"
                className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-[hsl(38,70%,50%)] outline-none"
              />
              <Button 
                type="submit"
                className="bg-[hsl(38,70%,50%)] hover:bg-[hsl(38,70%,45%)] text-[hsl(25,40%,15%)] font-semibold px-8"
              >
                Subscrever
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[hsl(40,30%,96%)]">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[hsl(25,40%,15%)] mb-2">
                Quer participar?
              </h2>
              <h3 className="text-xl text-[hsl(348,70%,30%)] font-semibold mb-2">
                Registe-se como Sócio
              </h3>
              <p className="text-muted-foreground">
                E venha pertencer à nossa família
              </p>
            </div>
            <Button 
              asChild
              size="lg"
              className="bg-[hsl(348,70%,30%)] hover:bg-[hsl(348,70%,35%)] text-white font-semibold px-8"
            >
              <a href="https://docs.google.com/forms/d/e/1FAIpQLScOfVUrI955CTtpzn3fK52ZVy3HEWtHzuvR9XiOPbJVfsO9WQ/viewform" target="_blank" rel="noopener noreferrer">
                Inscreva-se Aqui
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[hsl(25,40%,15%)] mb-4 section-title section-title-center">
              Sede
            </h2>
            <p className="text-muted-foreground">{siteConfig.address}</p>
          </div>
          <div className="rounded-xl overflow-hidden shadow-lg">
            <iframe
              src={`https://maps.google.com/maps?q=${siteConfig.coordinates.lat},${siteConfig.coordinates.lng}&hl=pt&z=15&output=embed`}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização ACAF"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
