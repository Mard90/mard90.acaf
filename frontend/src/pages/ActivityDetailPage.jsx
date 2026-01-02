import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Music, Image as ImageIcon, Clock, MapPin, Play } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { activities, events, galleryImages, marchasData, museumItems, repertoire } from '../data/mock';

const ActivityDetailPage = () => {
  const { slug } = useParams();
  const activity = activities.find(a => a.slug === slug);
  const [selectedMuseumItem, setSelectedMuseumItem] = useState(null);
  const [selectedYear, setSelectedYear] = useState(marchasData[0]?.year?.toString());

  if (!activity) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Atividade não encontrada</h1>
          <Button asChild>
            <Link to="/atividades">Voltar às Atividades</Link>
          </Button>
        </div>
      </div>
    );
  }

  const activityEvents = events.filter(e => e.activityId === activity.id);
  const activityGallery = galleryImages[activity.id] || [];
  const selectedMarchaData = marchasData.find(m => m.year.toString() === selectedYear);

  return (
    <div className="min-h-screen bg-[hsl(40,30%,98%)]">
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[300px]">
        <img 
          src={activity.image} 
          alt={activity.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="container mx-auto">
            <Link 
              to="/atividades" 
              className="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar às Atividades
            </Link>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              {activity.name}
            </h1>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* About */}
          <div className="bg-white rounded-xl p-8 shadow-sm mb-8">
            <h2 className="text-2xl font-bold text-[hsl(25,40%,15%)] mb-4 section-title">Sobre</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              {activity.description}
            </p>
            {activity.shortDescription && (
              <blockquote className="border-l-4 border-[hsl(348,70%,30%)] pl-4 italic text-[hsl(348,70%,30%)]">
                "{activity.shortDescription}"
                {activity.author && (
                  <footer className="mt-2 not-italic font-medium text-sm">— {activity.author}</footer>
                )}
              </blockquote>
            )}
          </div>

          {/* Tabs for different content types */}
          <Tabs defaultValue="info" className="w-full">
            <TabsList className="mb-6 bg-white">
              <TabsTrigger value="info">Informação</TabsTrigger>
              {activity.hasEvents && <TabsTrigger value="events">Eventos</TabsTrigger>}
              {activity.hasGallery && <TabsTrigger value="gallery">Galeria</TabsTrigger>}
              {activity.hasMusic && <TabsTrigger value="music">Músicas</TabsTrigger>}
              {activity.hasRepertoire && <TabsTrigger value="repertoire">Reportório</TabsTrigger>}
              {activity.hasPortfolio && <TabsTrigger value="portfolio">Portefólio</TabsTrigger>}
              {activity.hasByYear && <TabsTrigger value="by-year">Por Ano</TabsTrigger>}
              {activity.hasGalleryByYear && <TabsTrigger value="gallery-year">Galeria por Ano</TabsTrigger>}
              {activity.isVirtualMuseum && <TabsTrigger value="museum">Museu Virtual</TabsTrigger>}
            </TabsList>

            <TabsContent value="info" className="bg-white rounded-xl p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-[hsl(25,40%,15%)] mb-4">Informação Detalhada</h3>
              <p className="text-muted-foreground">
                {activity.description} Esta atividade faz parte integrante da missão da ACAF de preservar 
                e divulgar a cultura tradicional portuguesa, especialmente da região do Algarve.
              </p>
            </TabsContent>

            {activity.hasEvents && (
              <TabsContent value="events" className="space-y-6">
                <h3 className="text-xl font-semibold text-[hsl(25,40%,15%)]">Próximos Eventos</h3>
                {activityEvents.length > 0 ? (
                  <div className="grid gap-6">
                    {activityEvents.map((event) => (
                      <div key={event.id} className="bg-white rounded-xl p-6 shadow-sm flex gap-6">
                        <div className="shrink-0 w-24 h-24 rounded-lg overflow-hidden">
                          <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-[hsl(25,40%,15%)] mb-2">{event.title}</h4>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {new Date(event.date).toLocaleDateString('pt-PT')}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {event.time}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {event.location}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground">{event.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground bg-white rounded-xl p-6">Não há eventos programados de momento.</p>
                )}
              </TabsContent>
            )}

            {activity.hasGallery && (
              <TabsContent value="gallery">
                <h3 className="text-xl font-semibold text-[hsl(25,40%,15%)] mb-6">Galeria de Fotos</h3>
                {activityGallery.length > 0 ? (
                  <div className="gallery-grid">
                    {activityGallery.map((image) => (
                      <div key={image.id} className="gallery-item">
                        <img src={image.url} alt={image.title} />
                        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent">
                          <p className="text-white text-sm font-medium">{image.title}</p>
                          <p className="text-white/70 text-xs">{image.event}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground bg-white rounded-xl p-6">Galeria em atualização.</p>
                )}
              </TabsContent>
            )}

            {activity.hasMusic && (
              <TabsContent value="music" className="bg-white rounded-xl p-8 shadow-sm">
                <h3 className="text-xl font-semibold text-[hsl(25,40%,15%)] mb-6">As Nossas Músicas</h3>
                <div className="space-y-4">
                  {['Bailinho da Serra', 'Corridinho Algarvio', 'Vira de Altura'].map((music, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 bg-[hsl(40,30%,96%)] rounded-lg">
                      <button className="w-10 h-10 rounded-full bg-[hsl(348,70%,30%)] text-white flex items-center justify-center">
                        <Play className="w-5 h-5 ml-0.5" />
                      </button>
                      <div>
                        <p className="font-medium text-[hsl(25,40%,15%)]">{music}</p>
                        <p className="text-sm text-muted-foreground">Tradicional</p>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            )}

            {activity.hasRepertoire && (
              <TabsContent value="repertoire" className="bg-white rounded-xl p-8 shadow-sm">
                <h3 className="text-xl font-semibold text-[hsl(25,40%,15%)] mb-6">Reportório</h3>
                <div className="grid gap-4">
                  {repertoire.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-[hsl(40,30%,96%)] rounded-lg">
                      <div>
                        <p className="font-medium text-[hsl(25,40%,15%)]">{item.title}</p>
                        <p className="text-sm text-muted-foreground">{item.category} • {item.region}</p>
                      </div>
                      <Music className="w-5 h-5 text-[hsl(348,70%,30%)]" />
                    </div>
                  ))}
                </div>
              </TabsContent>
            )}

            {activity.hasByYear && (
              <TabsContent value="by-year" className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-[hsl(25,40%,15%)]">Marchas por Ano</h3>
                  <Select value={selectedYear} onValueChange={setSelectedYear}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Ano" />
                    </SelectTrigger>
                    <SelectContent>
                      {marchasData.map((marcha) => (
                        <SelectItem key={marcha.year} value={marcha.year.toString()}>
                          {marcha.year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                {selectedMarchaData && (
                  <div className="bg-white rounded-xl p-8 shadow-sm">
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="font-semibold text-[hsl(348,70%,30%)] mb-2">Tema: {selectedMarchaData.theme}</h4>
                        <p className="text-sm text-muted-foreground mb-4">Música: {selectedMarchaData.music}</p>
                        <div className="bg-[hsl(40,30%,96%)] p-4 rounded-lg">
                          <h5 className="font-medium text-[hsl(25,40%,15%)] mb-2">Letra</h5>
                          <pre className="whitespace-pre-wrap text-sm text-muted-foreground font-sans">
                            {selectedMarchaData.lyrics}
                          </pre>
                        </div>
                      </div>
                      <div>
                        <h5 className="font-medium text-[hsl(25,40%,15%)] mb-4">Galeria {selectedMarchaData.year}</h5>
                        <div className="gallery-grid">
                          {selectedMarchaData.gallery.map((img, index) => (
                            <div key={index} className="gallery-item">
                              <img src={img} alt={`Marchas ${selectedMarchaData.year}`} />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </TabsContent>
            )}

            {activity.isVirtualMuseum && (
              <TabsContent value="museum">
                <h3 className="text-xl font-semibold text-[hsl(25,40%,15%)] mb-6">Museu Virtual</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {museumItems.map((item) => (
                    <div 
                      key={item.id} 
                      className="bg-white rounded-xl overflow-hidden shadow-sm cursor-pointer card-hover"
                      onClick={() => setSelectedMuseumItem(item)}
                    >
                      <div className="aspect-square overflow-hidden">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-4">
                        <h4 className="font-semibold text-[hsl(25,40%,15%)]">{item.title}</h4>
                        <p className="text-sm text-[hsl(348,70%,30%)]">{item.year}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Museum Item Modal */}
                <Dialog open={!!selectedMuseumItem} onOpenChange={() => setSelectedMuseumItem(null)}>
                  <DialogContent className="max-w-2xl">
                    {selectedMuseumItem && (
                      <>
                        <DialogHeader>
                          <DialogTitle className="text-[hsl(25,40%,15%)]">{selectedMuseumItem.title}</DialogTitle>
                          <DialogDescription className="text-[hsl(348,70%,30%)] font-medium">
                            Ano: {selectedMuseumItem.year}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="mt-4">
                          <img 
                            src={selectedMuseumItem.image} 
                            alt={selectedMuseumItem.title}
                            className="w-full rounded-lg mb-4"
                          />
                          <p className="text-muted-foreground leading-relaxed">
                            {selectedMuseumItem.description}
                          </p>
                        </div>
                      </>
                    )}
                  </DialogContent>
                </Dialog>
              </TabsContent>
            )}
          </Tabs>
        </div>
      </section>
    </div>
  );
};

export default ActivityDetailPage;
