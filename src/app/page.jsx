'use client';

import { useEffect, useState } from 'react';
import HomePage from './pages/home';
import AboutPage from './pages/about';
import FacilitiesPage from './pages/facilities';
import TeamPage from './pages/team';
import ContactPage from './pages/contact';

const views = {
  home: HomePage,
  about: AboutPage,
  facilities: FacilitiesPage,
  team: TeamPage,
  contact: ContactPage,
};

function getViewFromUrl() {
  if (typeof window === 'undefined') return 'home';
  const params = new URLSearchParams(window.location.search);
  const queryPage = params.get('page');
  if (queryPage && views[queryPage]) return queryPage;

  const cleanPath = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (views[cleanPath]) return cleanPath;
  if (cleanPath === 'contact-us' || cleanPath === 'contactus') return 'contact';
  return 'home';
}

export default function Page() {
  const [activeView, setActiveView] = useState('home');

  useEffect(() => {
    setActiveView(getViewFromUrl());

    const handlePopState = () => {
      setActiveView(getViewFromUrl());
    };

    const handleClick = (e) => {
      const anchor = e.target.closest('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || !href.startsWith('/')) return;

      const url = new URL(href, window.location.origin);
      const pathKey = url.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
      const queryKey = url.searchParams.get('page');
      const targetView =
        (queryKey && views[queryKey]) ? queryKey :
        (pathKey === '' ? 'home' :
         views[pathKey] ? pathKey :
         (pathKey === 'contact-us' || pathKey === 'contactus') ? 'contact' : null);

      if (targetView) {
        e.preventDefault();
        window.history.pushState({}, '', href);
        setActiveView(targetView);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('popstate', handlePopState);
    document.addEventListener('click', handleClick);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      document.removeEventListener('click', handleClick);
    };
  }, []);

  const ActiveComponent = views[activeView] || HomePage;
  return <ActiveComponent />;
}