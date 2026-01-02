import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { events, activities } from '../data/mock';

const EventsPage = () => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return {
      day: date.getDate(),
      month: date.toLocaleDateString('pt-PT', { month: 'short' }).toUpperCase(),
      full: date.toLocaleDateString('pt-PT', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
    };
  };

  const getActivityName = (activityId) => {
    const activity = activities.find(a => a.id === activityId);
    return activity ? activity.name : '';
  };

  return (
    <div className="min-h-screen bg-[hsl(40,30%,98%)]">
      {/* Hero */}
      <section className="py-16 bg-gradient-to-r from-[hsl(340,65%,47%)] to-[hsl(150,45%,35%)]">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Eventos
          </h1>
          <p className="text-white/80 text-lg max-w-2xl">
            Acompanhe os nossos próximos eventos e atividades culturais. 
            Venha participar e viver a nossa cultura!
          </p>
        </div>
      </section>

      {/* Events List */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="space-y-8">
            {events.map((event, index) => {
              const { day, month, full } = formatDate(event.date);
              return (
                <div 
                  key={event.id} 
                  className={`bg-white rounded-2xl overflow-hidden shadow-md card-hover animate-fade-in stagger-${(index % 4) + 1}`}
                >
                  <div className="flex flex-col lg:flex-row">
                    <div className="relative lg:w-1/3 h-64 lg:h-auto">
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
                    <div className="lg:w-2/3 p-8">
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {full}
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
                      <h2 className="text-2xl font-bold text-[hsl(25,40%,15%)] mb-3">
                        {event.title}
                      </h2>
                      <p className="text-muted-foreground mb-4">
                        {event.description}
                      </p>
                      {event.activityId && (
                        <Link 
                          to={`/atividades/${activities.find(a => a.id === event.activityId)?.slug}`}
                          className="inline-block px-4 py-2 bg-[hsl(40,30%,96%)] text-[hsl(348,70%,30%)] rounded-full text-sm font-medium hover:bg-[hsl(348,70%,30%)] hover:text-white transition-colors"
                        >
                          {getActivityName(event.activityId)}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default EventsPage;
