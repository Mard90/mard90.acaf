import React, { useState } from 'react';
import { Users, ChevronDown, ChevronUp, Calendar } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { boardMembers, mandatesHistory } from '../data/mock';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';

const BoardPage = () => {
  const [selectedMember, setSelectedMember] = useState(null);
  const defaultImage = "https://img.freepik.com/fotos-gratis/retrato-de-homem-branco-isolado_53876-40306.jpg";

  const BoardSection = ({ title, members, color }) => (
    <div className="mb-12">
      <h3 className={`text-xl font-semibold text-center mb-8`} style={{ color }}>
        {title}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {members.map((member, index) => (
          <div 
            key={index} 
            className="board-member-large"
            onClick={() => setSelectedMember(member)}
          >
            <img 
              src={member.image || defaultImage} 
              alt={member.name}
            />
            <div className="member-info">
              <p className="member-role">{member.role}</p>
              <p className="member-name">{member.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const MandateCard = ({ mandate }) => (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <div className="grid md:grid-cols-3 gap-8">
        {/* Direção */}
        <div>
          <h4 className="font-semibold text-[hsl(340,65%,47%)] mb-4 text-center">
            {mandate.direcao.title}
          </h4>
          <div className="space-y-3">
            {mandate.direcao.members.map((member, idx) => (
              <div key={idx} className="flex items-center gap-3 p-2 rounded-lg hover:bg-[hsl(40,30%,96%)]">
                <img 
                  src={member.image || defaultImage} 
                  alt={member.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-xs text-[hsl(340,65%,47%)] font-medium">{member.role}</p>
                  <p className="text-sm text-[hsl(25,40%,15%)]">{member.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Conselho Fiscal */}
        <div>
          <h4 className="font-semibold text-[hsl(150,45%,35%)] mb-4 text-center">
            {mandate.fiscal.title}
          </h4>
          <div className="space-y-3">
            {mandate.fiscal.members.map((member, idx) => (
              <div key={idx} className="flex items-center gap-3 p-2 rounded-lg hover:bg-[hsl(40,30%,96%)]">
                <img 
                  src={member.image || defaultImage} 
                  alt={member.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-xs text-[hsl(150,45%,35%)] font-medium">{member.role}</p>
                  <p className="text-sm text-[hsl(25,40%,15%)]">{member.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Assembleia Geral */}
        <div>
          <h4 className="font-semibold text-[hsl(340,65%,47%)] mb-4 text-center">
            {mandate.assembleia.title}
          </h4>
          <div className="space-y-3">
            {mandate.assembleia.members.map((member, idx) => (
              <div key={idx} className="flex items-center gap-3 p-2 rounded-lg hover:bg-[hsl(40,30%,96%)]">
                <img 
                  src={member.image || defaultImage} 
                  alt={member.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-xs text-[hsl(340,65%,47%)] font-medium">{member.role}</p>
                  <p className="text-sm text-[hsl(25,40%,15%)]">{member.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[hsl(40,30%,98%)]">
      {/* Hero */}
      <section className="py-16 bg-gradient-to-r from-[hsl(340,65%,47%)] to-[hsl(150,45%,35%)]">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-4">
            <Users className="w-10 h-10 text-white" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Corpos Sociais
            </h1>
          </div>
          <p className="text-white/90 text-lg max-w-2xl">
            Conheça a equipa que lidera a ACAF e o histórico de todos os mandatos desde a fundação em 2012.
          </p>
        </div>
      </section>

      {/* Mandato Atual */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-[hsl(150,45%,35%)] text-white rounded-full text-sm font-medium mb-4">
              Mandato Atual
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[hsl(25,40%,15%)] section-title section-title-center">
              2025 - 2029
            </h2>
          </div>

          {/* Direção */}
          <BoardSection 
            title={boardMembers.direcao.title}
            members={boardMembers.direcao.members}
            color="hsl(340, 65%, 47%)"
          />

          {/* Conselho Fiscal */}
          <BoardSection 
            title={boardMembers.fiscal.title}
            members={boardMembers.fiscal.members}
            color="hsl(150, 45%, 35%)"
          />

          {/* Assembleia Geral */}
          <BoardSection 
            title={boardMembers.assembleia.title}
            members={boardMembers.assembleia.members}
            color="hsl(340, 65%, 47%)"
          />
        </div>
      </section>

      {/* Histórico de Mandatos */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[hsl(25,40%,15%)] section-title section-title-center">
              Histórico de Mandatos
            </h2>
            <p className="text-muted-foreground mt-4">
              Registo de todos os Corpos Sociais desde a fundação da ACAF
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {mandatesHistory.map((mandate, index) => (
              <AccordionItem 
                key={index} 
                value={`mandate-${index}`}
                className="border rounded-xl overflow-hidden bg-[hsl(40,30%,98%)]"
              >
                <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-[hsl(40,30%,94%)]">
                  <div className="flex items-center gap-4">
                    <Calendar className="w-5 h-5 text-[hsl(340,65%,47%)]" />
                    <span className="text-lg font-semibold text-[hsl(25,40%,15%)]">
                      Mandato {mandate.period}
                    </span>
                    {mandate.current && (
                      <span className="px-3 py-1 bg-[hsl(150,45%,35%)] text-white rounded-full text-xs font-medium">
                        Atual
                      </span>
                    )}
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <MandateCard mandate={mandate} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Member Modal */}
      <Dialog open={!!selectedMember} onOpenChange={() => setSelectedMember(null)}>
        <DialogContent className="max-w-lg">
          {selectedMember && (
            <>
              <DialogHeader>
                <DialogTitle className="text-[hsl(25,40%,15%)]">{selectedMember.name}</DialogTitle>
              </DialogHeader>
              <div className="mt-4">
                <img 
                  src={selectedMember.image || defaultImage} 
                  alt={selectedMember.name}
                  className="w-full h-64 object-cover rounded-lg mb-4"
                />
                <p className="text-[hsl(340,65%,47%)] font-semibold mb-3">{selectedMember.role}</p>
                <p className="text-muted-foreground leading-relaxed">
                  {selectedMember.bio || "Membro dedicado da ACAF, contribui ativamente para a preservação e divulgação da cultura tradicional da nossa região."}
                </p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default BoardPage;
