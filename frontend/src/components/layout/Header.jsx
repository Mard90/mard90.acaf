import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { activities, siteConfig } from '../../data/mock';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '../ui/navigation-menu';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../ui/accordion';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Início', path: '/' },
    { name: 'Atividades', path: '/atividades', hasDropdown: true },
    { name: 'Diário', path: '/diario' },
    { name: 'Eventos', path: '/eventos' },
    { name: 'Corpos Sociais', path: '/corpos-sociais' },
    { name: 'Contacto', path: '/contacto' },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[hsl(340,65%,47%)] flex items-center justify-center">
              <span className="text-white font-bold text-lg">AF</span>
            </div>
            <div className="hidden sm:block">
              <p className="font-semibold text-[hsl(340,65%,47%)] text-sm leading-tight">Associação Cultural</p>
              <p className="font-bold text-[hsl(25,40%,25%)] text-lg leading-tight">Amendoeiras em Flor</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:block">
            <NavigationMenu>
              <NavigationMenuList className="gap-1">
                {navItems.map((item) => (
                  <NavigationMenuItem key={item.name}>
                    {item.hasDropdown ? (
                      <>
                        <NavigationMenuTrigger 
                          className={`nav-link px-4 py-2 text-[hsl(25,40%,25%)] hover:text-[hsl(340,65%,47%)] ${isActive(item.path) ? 'text-[hsl(340,65%,47%)] font-semibold' : ''}`}
                        >
                          {item.name}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <ul className="grid w-[400px] gap-1 p-4 md:w-[500px] md:grid-cols-2">
                            {activities.map((activity) => (
                              <li key={activity.id}>
                                <NavigationMenuLink asChild>
                                  <Link
                                    to={`/atividades/${activity.slug}`}
                                    className="block select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-[hsl(40,30%,96%)] hover:text-[hsl(340,65%,47%)] focus:bg-accent focus:text-accent-foreground"
                                  >
                                    <div className="text-sm font-medium leading-none mb-1">{activity.name}</div>
                                    <p className="line-clamp-2 text-xs leading-snug text-muted-foreground">
                                      {activity.shortDescription}
                                    </p>
                                  </Link>
                                </NavigationMenuLink>
                              </li>
                            ))}
                          </ul>
                        </NavigationMenuContent>
                      </>
                    ) : (
                      <Link
                        to={item.path}
                        className={`nav-link px-4 py-2 text-[hsl(25,40%,25%)] hover:text-[hsl(340,65%,47%)] inline-flex items-center ${isActive(item.path) ? 'text-[hsl(340,65%,47%)] font-semibold' : ''}`}
                      >
                        {item.name}
                      </Link>
                    )}
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button 
              asChild
              className="bg-[hsl(340,65%,47%)] hover:bg-[hsl(340,65%,40%)] text-white"
            >
              <a href="https://docs.google.com/forms/d/e/1FAIpQLScOfVUrI955CTtpzn3fK52ZVy3HEWtHzuvR9XiOPbJVfsO9WQ/viewform" target="_blank" rel="noopener noreferrer">
                Torne-se Sócio
              </a>
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[350px]">
              <nav className="flex flex-col gap-4 mt-8">
                {navItems.map((item) => (
                  item.hasDropdown ? (
                    <Accordion type="single" collapsible key={item.name}>
                      <AccordionItem value={item.name} className="border-none">
                        <AccordionTrigger className="py-2 text-[hsl(25,40%,25%)] hover:text-[hsl(340,65%,47%)] hover:no-underline">
                          {item.name}
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="flex flex-col gap-2 pl-4">
                            {activities.map((activity) => (
                              <Link
                                key={activity.id}
                                to={`/atividades/${activity.slug}`}
                                onClick={() => setIsOpen(false)}
                                className="py-2 text-sm text-muted-foreground hover:text-[hsl(340,65%,47%)]"
                              >
                                {activity.name}
                              </Link>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  ) : (
                    <Link
                      key={item.name}
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={`py-2 text-[hsl(25,40%,25%)] hover:text-[hsl(340,65%,47%)] ${isActive(item.path) ? 'text-[hsl(340,65%,47%)] font-semibold' : ''}`}
                    >
                      {item.name}
                    </Link>
                  )
                ))}
                <Button 
                  asChild
                  className="mt-4 bg-[hsl(340,65%,47%)] hover:bg-[hsl(340,65%,40%)] text-white"
                >
                  <a href="https://docs.google.com/forms/d/e/1FAIpQLScOfVUrI955CTtpzn3fK52ZVy3HEWtHzuvR9XiOPbJVfsO9WQ/viewform" target="_blank" rel="noopener noreferrer">
                    Torne-se Sócio
                  </a>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
