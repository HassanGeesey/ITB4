import { Separator } from '@/components/ui/separator';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-12 px-4 bg-slate-900/50 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        {/* Brand */}
        <div className="text-center mb-8">
          <div className="text-2xl font-bold mb-2">
            <span className="text-white">IT</span>
            <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
              batch4
            </span>
          </div>
          <p className="text-gray-500">
            Learning, Growing, and Innovating Together
          </p>
        </div>

        <Separator className="mb-8" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} ITbatch4. All rights reserved.
          </p>
          <p className="flex items-center gap-1">
            Made with 
            <Heart className="h-4 w-4 text-red-500 fill-red-500" />
            by ITbatch4 Students
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
