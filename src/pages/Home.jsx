import React from 'react';
import Hero from '../components/Hero';
import Statistics from '../components/Statistics';
import Fixtures from '../components/Fixtures';
import Standings from '../components/Standings';
import Sponsors from '../components/Sponsors';

export default function Home() {
  return (
    <div className="home-page">
      <Hero />
      <Statistics />
      <Fixtures />
      <Standings />
      <Sponsors />
    </div>
  );
}
