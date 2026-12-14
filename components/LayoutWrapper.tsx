'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone, Heart, MessageCircle, Home, LayoutDashboard, CreditCard, Clock, Mail, MapPin, BookOpen, User } from 'lucide-react'

interface LayoutWrapperProps {
  children: React.ReactNode
}

const navItems = [
  { id: '/', label: 'Accueil', icon: Home },
  { id: '/qui-suis-je', label: 'Qui suis-je', icon: User },
  { id: '/blog', label: 'Blog', icon: BookOpen },
  { id: '/questions', label: 'Questions', icon: MessageCircle },
  { id: '/demande-soin', label: 'Soins / RDV', icon: Heart },
  { id: '/espace-patient', label: 'Mon Espace', icon: LayoutDashboard },
]

export default function LayoutWrapper({ children }: LayoutWrapperProps) {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [liveUsers, setLiveUsers] = useState(14)
  const [scrolled, setScrolled] = useState(false)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    const userTimer = setInterval(() => {
      setLiveUsers(prev => Math.max(8, Math.min(25, prev + Math.floor(Math.random() * 3) - 1)))
    }, 5000)
    
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    
    return () => {
      clearInterval(userTimer)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const isActive = (path: string) => pathname === path

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-xl shadow-[0_4px_30px_-10px_rgba(0,0,0,0.1)] py-3' : 'bg-white py-4 sm:py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-4 cursor-pointer group shrink-0">
            <img src="/logo.png" alt="Jean-Francois Magnetiseur" className="w-10 h-10 sm:w-14 sm:h-14 rounded-2xl shadow-xl shadow-[#4a6741]/20 group-hover:scale-105 transition-transform object-cover" />
            <div className="flex flex-col">
              <span className="text-lg sm:text-2xl font-serif font-bold tracking-tight text-[#3d3630] leading-none">Jean-Francois</span>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="w-3 h-px bg-[#4a6741]"></span>
                <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.2em] font-extrabold text-[#4a6741]">Magnetiseur</span>
              </div>
            </div>
          </Link>

          {/* Navigation Bureau */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.id}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all relative group ${isActive(item.id) ? 'text-[#4a6741] bg-[#4a6741]/10' : 'text-[#6b6259] hover:text-[#3d3630] hover:bg-[#f5f0e8]'}`}
              >
                <item.icon size={14} className={isActive(item.id) ? 'text-[#4a6741]' : 'text-[#9a918a] group-hover:text-[#6b6259]'} />
                <span className="text-[9px] font-bold uppercase tracking-wider">{item.label}</span>
                {isActive(item.id) && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-[#4a6741] rounded-full"></span>
                )}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            {isClient && (
              <div className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-1.5 sm:py-2 bg-[#4a6741]/10 border border-[#4a6741]/20 rounded-full">
                <div className="w-2 h-2 bg-[#4a6741] rounded-full animate-pulse"></div>
                <span className="text-[8px] sm:text-[10px] font-bold uppercase tracking-wider text-[#4a6741]">{liveUsers} en ligne</span>
              </div>
            )}
            
            <a href="tel:0955554462" className="hidden sm:flex items-center gap-2 px-4 py-2 bg-stone-900 text-white rounded-full hover:bg-stone-800 transition-all">
              <Phone size={14} />
              <span className="text-[10px] font-bold uppercase tracking-wider">09 55 55 44 62</span>
            </a>
            
            <button onClick={() => setIsMenuOpen(true)} aria-label="Ouvrir le menu" className="lg:hidden w-12 h-12 flex items-center justify-center rounded-2xl bg-stone-100 text-stone-600 hover:bg-stone-200 transition-all">
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Menu Mobile */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[200] bg-white/98 backdrop-blur-xl flex flex-col p-6 overflow-y-auto">
          <div className="flex justify-between items-center mb-12">
            <span className="text-2xl font-serif font-bold text-stone-900">Menu</span>
            <button onClick={() => setIsMenuOpen(false)} aria-label="Fermer le menu" className="w-12 h-12 flex items-center justify-center rounded-2xl bg-stone-100 text-stone-600">
              <X size={24} />
            </button>
          </div>
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.id}
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center gap-4 w-full p-4 rounded-2xl text-base font-bold transition-all ${isActive(item.id) ? 'bg-[#4a6741] text-white shadow-xl' : 'text-[#3d3630] bg-[#f5f0e8]/50 hover:bg-[#f5f0e8]'}`}
              >
                <item.icon size={20} className={isActive(item.id) ? 'text-white' : 'text-[#4a6741]'} />
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto pt-8 border-t border-[#4a6741]/20">
            <a href="tel:0955554462" className="flex items-center justify-center gap-3 w-full p-4 bg-[#4a6741] text-white rounded-2xl font-bold">
              <Phone size={20} />
              09 55 55 44 62
            </a>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 pt-20 sm:pt-28 pb-24 md:pb-0">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#3d3630] text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="md:col-span-2 space-y-6">
              <div className="flex items-center gap-4">
                <img src="/logo.png" alt="Jean-Francois Magnetiseur" className="w-14 h-14 rounded-2xl object-cover" />
                <div>
                  <span className="text-2xl font-serif font-bold">Jean-Francois</span>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#c9a962] font-bold">Magnetiseur Guerisseur</p>
                </div>
              </div>
              <p className="text-[#9a918a] text-sm max-w-sm leading-relaxed">Praticien expert en magnetisme et soins energetiques a distance. Intervention sur photo partout en France.</p>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#c9a962]">Contact</h4>
              <div className="space-y-3 text-[#9a918a] text-sm">
                <a href="tel:0955554462" className="flex items-center gap-3 hover:text-white transition-colors">
                  <Phone size={14} /> 09 55 55 44 62
                </a>
                <p className="flex items-center gap-3">
                  <MapPin size={14} /> 6 Rue du 14E Hussards, 61000 Alencon
                </p>
                <a href="mailto:contact@jean-francois-magnetiseur.com" className="flex items-center gap-3 hover:text-white transition-colors">
                  <Mail size={14} /> contact@jean-francois-magnetiseur.com
                </a>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#c9a962]">Horaires</h4>
              <div className="space-y-2 text-[#9a918a] text-sm">
                <div className="flex items-center gap-2">
                  <Clock size={14} />
                  <span>Lun-Ven: 9h - 19h</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={14} />
                  <span>Sam: 9h - 12h</span>
                </div>
              </div>
            </div>
          </div>
          
          <aside
            aria-label="Avertissement santé"
            className="mt-16 mx-auto flex max-w-3xl flex-col gap-2 rounded-2xl border border-[#c9a962]/40 bg-white/5 px-6 py-5 text-center"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-[#c9a962]">Important</p>
            <p className="text-base leading-relaxed text-[#ede7df]">
              Le magnétisme est une pratique complémentaire qui ne remplace en aucun cas un avis, un diagnostic ou un traitement médical. Consultez toujours votre médecin avant de prendre rendez-vous et ne stoppez jamais un traitement en cours.
            </p>
          </aside>

          <div className="mt-8 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-[#9a918a] text-xs">2024 Jean-Francois Magnetiseur. Tous droits reserves.</p>
              <p className="text-[#9a918a] text-xs mt-1">SIRET : 344 616 412 00062 | TVA : FR65 344616412</p>
            </div>
            <div className="flex items-center gap-6">
              <Link href="/mentions-legales" className="text-xs text-[#9a918a] hover:text-[#c9a962] transition-colors">
                Mentions légales
              </Link>
              <Link href="/cgv" className="text-xs text-[#9a918a] hover:text-[#c9a962] transition-colors">
                CGV
              </Link>
              <Link href="/politique-de-confidentialite" className="text-xs text-[#9a918a] hover:text-[#c9a962] transition-colors">
                Confidentialité
              </Link>
              <a href="https://maps.app.goo.gl/7T8BscaocjerZRNWA" target="_blank" rel="noopener noreferrer" className="text-xs text-[#9a918a] hover:text-[#c9a962] transition-colors">
                Voir sur Google Maps
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-20 bg-white/95 backdrop-blur-lg border-t border-stone-200 shadow-[0_-5px_30px_-5px_rgba(0,0,0,0.1)] z-[100]">
        <div className="flex justify-around items-center h-full max-w-md mx-auto px-2 relative">
          {/* Accueil */}
          <Link
            href="/"
            className={`flex flex-col items-center justify-center w-14 h-14 rounded-xl transition-all ${
              isActive('/') ? 'text-[#4a6741]' : 'text-[#9a918a]'
            }`}
          >
            <Home size={22} strokeWidth={isActive('/') ? 2.5 : 2} />
            <span className="text-[9px] font-bold mt-1">Accueil</span>
          </Link>

          {/* Questions */}
          <Link
            href="/questions"
            className={`flex flex-col items-center justify-center w-14 h-14 rounded-xl transition-all ${
              isActive('/questions') ? 'text-[#4a6741]' : 'text-[#9a918a]'
            }`}
          >
            <MessageCircle size={22} strokeWidth={isActive('/questions') ? 2.5 : 2} />
            <span className="text-[9px] font-bold mt-1">Questions</span>
          </Link>

          {/* CTA Principal - Soins / RDV - Au centre, plus grand */}
          <Link
            href="/demande-soin"
            className="flex flex-col items-center justify-center w-20 h-20 -mt-8 rounded-full bg-[#4a6741] text-white shadow-xl shadow-[#4a6741]/40 border-4 border-white transition-all active:scale-95"
          >
            <Heart size={26} fill="currentColor" />
            <span className="text-[8px] font-bold mt-0.5 uppercase tracking-tight">Soins/RDV</span>
          </Link>

          {/* Blog */}
          <Link
            href="/blog"
            className={`flex flex-col items-center justify-center w-14 h-14 rounded-xl transition-all ${
              isActive('/blog') ? 'text-[#4a6741]' : 'text-[#9a918a]'
            }`}
          >
            <BookOpen size={22} strokeWidth={isActive('/blog') ? 2.5 : 2} />
            <span className="text-[9px] font-bold mt-1">Blog</span>
          </Link>

          {/* Espace */}
          <Link
            href="/espace-patient"
            className={`flex flex-col items-center justify-center w-14 h-14 rounded-xl transition-all ${
              isActive('/espace-patient') ? 'text-[#4a6741]' : 'text-[#9a918a]'
            }`}
          >
            <LayoutDashboard size={22} strokeWidth={isActive('/espace-patient') ? 2.5 : 2} />
            <span className="text-[9px] font-bold mt-1">Espace</span>
          </Link>
        </div>
      </nav>
    </div>
  )
}
