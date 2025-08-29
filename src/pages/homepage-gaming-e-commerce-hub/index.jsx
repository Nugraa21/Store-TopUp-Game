import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import TrendingGames from './components/TrendingGames';
import ActivityFeed from './components/ActivityFeed';
import NewGamesCarousel from './components/NewGamesCarousel';
import Footer from './components/Footer';

const Homepage = () => {
  useEffect(() => {
    // Scroll to top on component mount
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Nugra Store - Level Up Instantly | Premium Gaming E-commerce Hub</title>
        <meta 
          name="description" 
          content="Your ultimate gaming destination for instant top-ups and premium currencies. Trusted by 500K+ gamers worldwide for secure, fast transactions across 150+ games." 
        />
        <meta name="keywords" content="gaming, top-up, game currency, instant delivery, gaming store, mobile games, PC games, PUBG, Genshin Impact, Free Fire" />
        <meta property="og:title" content="Nugra Store - Level Up Instantly" />
        <meta property="og:description" content="Premium gaming e-commerce platform for instant digital top-ups and in-game currency transactions." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://nugra.store" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Nugra Store - Level Up Instantly" />
        <meta name="twitter:description" content="Your ultimate gaming destination for instant top-ups and premium currencies." />
        <link rel="canonical" href="https://nugra.store" />
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <main className="pt-16">
          {/* Hero Section */}
          <HeroSection />

          {/* Trending Games Section */}
          <TrendingGames />

          {/* Activity Feed Section */}
          <ActivityFeed />

          {/* New Games Carousel Section */}
          <NewGamesCarousel />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
};

export default Homepage;