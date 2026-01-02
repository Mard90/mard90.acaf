import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { activities } from '../data/mock';

const ActivitiesPage = () => {
  return (
    <div className="min-h-screen bg-[hsl(40,30%,98%)]">
      {/* Hero */}
      <section className="py-16 bg-gradient-to-r from-[hsl(340,65%,47%)] to-[hsl(150,45%,35%)]">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            As Nossas Atividades
          </h1>
          <p className="text-white/80 text-lg max-w-2xl">
            Descubra as diversas atividades culturais que desenvolvemos na ACAF, 
            dedicadas à preservação e divulgação da nossa rica herança cultural.
          </p>
        </div>
      </section>

      {/* Activities Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {activities.map((activity, index) => (
              <Link 
                key={activity.id} 
                to={`/atividades/${activity.slug}`}
                className={`group bg-white rounded-2xl overflow-hidden shadow-md card-hover flex flex-col sm:flex-row animate-fade-in stagger-${(index % 4) + 1}`}
              >
                <div className="sm:w-2/5 h-48 sm:h-auto overflow-hidden">
                  <img 
                    src={activity.image} 
                    alt={activity.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="sm:w-3/5 p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-[hsl(25,40%,15%)] mb-3 group-hover:text-[hsl(348,70%,30%)] transition-colors">
                      {activity.name}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {activity.description}
                    </p>
                    <p className="text-sm italic text-[hsl(348,70%,30%)]">
                      "{activity.shortDescription}"
                      {activity.author && (
                        <span className="block mt-1 not-italic font-medium">— {activity.author}</span>
                      )}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center text-[hsl(348,70%,30%)] font-medium">
                    Saber Mais
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ActivitiesPage;
