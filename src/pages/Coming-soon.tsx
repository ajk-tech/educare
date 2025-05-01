import { useState, useEffect } from 'react';
import { Mail, Clock, ArrowRight, Github, Linkedin, Twitter } from 'lucide-react';

export default function ComingSoonPage() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  // Set launch date to 30 days from now
  const launchDate = new Date();
  launchDate.setDate(launchDate.getDate() + 30);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const difference = launchDate.getTime() - now.getTime();
      
      const d = Math.floor(difference / (1000 * 60 * 60 * 24));
      const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((difference % (1000 * 60)) / 1000);
      
      setDays(d);
      setHours(h);
      setMinutes(m);
      setSeconds(s);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSubmit = () => {
    if (email) {
      // In a real application, you would send this to your backend
      console.log(`Subscription email: ${email}`);
      setIsSubmitted(true);
      setEmail('');
      
      // Reset the submitted state after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-purple-900 flex flex-col justify-center items-center p-4 text-white">
      <div className="max-w-3xl w-full bg-white/10 backdrop-blur-lg rounded-2xl p-8 md:p-12 shadow-2xl border border-white/20">
        <div className="mb-8">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            Coming Soon
          </h1>
          <p className="text-lg md:text-xl text-white/80">
            We're working hard to bring you something amazing. Stay tuned for our launch!
          </p>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-10">
          {[
            { value: days, label: 'Days' },
            { value: hours, label: 'Hours' },
            { value: minutes, label: 'Minutes' },
            { value: seconds, label: 'Seconds' },
          ].map((item, index) => (
            <div key={index} className="flex flex-col items-center p-4 bg-white/5 rounded-lg border border-white/10">
              <span className="text-2xl md:text-4xl font-bold">{item.value}</span>
              <span className="text-xs md:text-sm text-white/70">{item.label}</span>
            </div>
          ))}
        </div>

        <div className="mb-12">
          <h2 className="text-xl md:text-2xl font-semibold mb-4 flex items-center">
            <Clock className="w-5 h-5 mr-2" /> Get Notified When We Launch
          </h2>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-grow relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-white placeholder-white/50"
              />
            </div>
            <button
              onClick={handleSubmit}
              className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center"
            >
              Notify Me <ArrowRight className="ml-2 w-4 h-4" />
            </button>
          </div>
          {isSubmitted && (
            <div className="mt-4 p-2 bg-green-500/20 border border-green-500/30 rounded text-green-300 text-sm">
              Thank you! We'll notify you when we launch.
            </div>
          )}
        </div>

        <div className="border-t border-white/10 pt-8">
          <h3 className="text-lg font-medium mb-4">Follow our progress</h3>
          <div className="flex space-x-4">
            <a href="#" className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-all duration-300">
              <Github className="w-6 h-6" />
            </a>
            <a href="#" className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-all duration-300">
              <Twitter className="w-6 h-6" />
            </a>
            <a href="#" className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-all duration-300">
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
      
      <div className="mt-6 text-sm text-white/50">
        © {new Date().getFullYear()} . All rights reserved.
      </div>
    </div>
  );
}