import { useQuery } from '@tanstack/react-query';
import { CharitiesApi } from '../services/api';
import HeroSection from './home/HeroSection';
import HowItWorksSection from './home/HowItWorksSection';
import FeaturedCharitySection from './home/FeaturedCharitySection';
import PrizesSection from './home/PrizesSection';
import Footer from './home/Footer';

export default function HomePage() {
  const { data: charities, isLoading } = useQuery({
    queryKey: ['charities'],
    queryFn: CharitiesApi.getAll,
    staleTime: 5 * 60 * 1000,
  });

  const featured = charities?.find(c => c.isFeatured) ?? charities?.[0];

  return (
    <div className="min-h-screen bg-gray-950">
      <HeroSection />
      <HowItWorksSection />
      <FeaturedCharitySection charity={featured} isLoading={isLoading} />
      <PrizesSection />
      <Footer />
    </div>
  );
}
