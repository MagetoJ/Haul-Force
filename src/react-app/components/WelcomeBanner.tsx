import { X, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useUser } from '@/react-app/hooks/useUser';

export default function WelcomeBanner() {
  const { user } = useUser();
  const [isVisible, setIsVisible] = useState(true);

  if (!user || !isVisible) return null;

  // Check if user just registered (account created within last 24 hours)
  const isNewUser = user.created_at && 
    new Date().getTime() - new Date(user.created_at).getTime() < 24 * 60 * 60 * 1000;

  if (!isNewUser) return null;

  const getWelcomeMessage = () => {
    switch (user.role) {
      case 'client':
        return {
          title: `Welcome to HaulForce, ${user.name.split(' ')[0]}!`,
          message: "You're all set to start booking truck deliveries for your construction projects.",
          cta: "Book Your First Delivery",
          ctaLink: "/book"
        };
      case 'driver':
        return {
          title: `Welcome to the HaulForce driver network, ${user.name.split(' ')[0]}!`,
          message: "Your application is being reviewed. You'll be notified once approved to start receiving delivery assignments.",
          cta: "View Dashboard",
          ctaLink: "/driver"
        };
      default:
        return {
          title: `Welcome to HaulForce, ${user.name.split(' ')[0]}!`,
          message: "Your account has been successfully created.",
          cta: "Get Started",
          ctaLink: "/"
        };
    }
  };

  const welcome = getWelcomeMessage();

  return (
    <div className="relative bg-gradient-to-r from-orange-600 to-red-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-white/20 p-2 rounded-full">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold">{welcome.title}</h3>
              <p className="text-orange-100 text-sm">{welcome.message}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <a
              href={welcome.ctaLink}
              className="bg-white text-orange-600 px-4 py-2 rounded-lg hover:bg-orange-50 transition-colors font-medium text-sm"
            >
              {welcome.cta}
            </a>
            <button
              onClick={() => setIsVisible(false)}
              className="text-white/70 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
