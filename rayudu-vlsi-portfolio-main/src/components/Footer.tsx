import { Heart } from 'lucide-react';
import { useState } from 'react';
import TorchBearerModal from './TorchBearerModal';

const Footer = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <TorchBearerModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    <footer className="bg-slate text-slate-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Personal Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-primary">👨‍💻 RAYUDU YESWANTH CHANDRA SEKHAR</h3>
            <div className="space-y-2 text-sm">
              <div>
                <span className="font-semibold">📍 Address:</span>
                <p className="text-slate-foreground/80">DOOR NO: 01-01-042, Ganapati Nagar, Mettakuru, Yanam – 533464</p>
              </div>
              <div>
                <span className="font-semibold">📞 Phone:</span>
                <span className="text-slate-foreground/80"> +91 93980 52655</span>
              </div>
              <div>
                <span className="font-semibold">✉️ Email:</span>
                <span className="text-slate-foreground/80"> ryeswanthbraptcy@gmail.com</span>
              </div>
              <div>
                <span className="font-semibold">🌐 Website:</span>
                <a href="http://rayuduonline.com" className="text-primary hover:text-primary-glow transition-colors"> rayuduonline.com</a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-primary">🔗 Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="text-slate-foreground/80 hover:text-primary transition-colors">• Home</a></li>
              <li><a href="#about" className="text-slate-foreground/80 hover:text-primary transition-colors">• About</a></li>
              <li><a href="#projects" className="text-slate-foreground/80 hover:text-primary transition-colors">• Projects</a></li>
              <li><a href="#contact" className="text-slate-foreground/80 hover:text-primary transition-colors">• Services</a></li>
              <li><a href="#contact" className="text-slate-foreground/80 hover:text-primary transition-colors">• Contact</a></li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-primary">📱 Follow Me</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="https://www.linkedin.com/in/rayudu-yeswanth-chandra-sekhar-91192035a" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="text-slate-foreground/80 hover:text-primary transition-colors">
                  • LinkedIn
                </a>
              </li>
              <li>
                <a href="https://github.com/RayuduYeswanth" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="text-slate-foreground/80 hover:text-primary transition-colors">
                  • GitHub
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/_i_am_zero?igsh=N2ZpaDViN3p4d2t0" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="text-slate-foreground/80 hover:text-primary transition-colors">
                  • Instagram
                </a>
              </li>
            </ul>
          </div>

          {/* Powered By */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-primary">🚀 Powered by</h4>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="text-primary hover:text-primary-glow transition-colors font-semibold underline cursor-pointer text-sm flex items-center space-x-2"
            >
              <img 
                src="/uploads/torch-bearer-logo.png" 
                alt="TORCH BEARER Logo" 
                className="w-5 h-5"
              />
              <span>TORCH BEARER</span>
            </button>
            <p className="text-xs text-slate-foreground/60">(Click to Learn More)</p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-foreground/20 mt-8 pt-6 space-y-2">
          <div className="text-center text-sm text-slate-foreground/80">
            © 2025 TB_SOLUTIONS. All Rights Reserved.
          </div>
          <div className="text-center text-sm text-slate-foreground/60 flex items-center justify-center space-x-2">
            <span>Crafted with</span>
            <Heart className="text-red-400" size={16} />
            <span>by G. V. V. SATYANARAYANA – Founder, Innovator & Dreamer</span>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
};

export default Footer;