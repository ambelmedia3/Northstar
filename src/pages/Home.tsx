import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Building2, Ruler, HardHat } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-[#0a192f] text-white py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1541888086425-d81bb19240f5?auto=format&fit=crop&q=80&w=2000" 
            alt="Construction background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Engineering Precision, <br/>
              <span className="text-[#d4af37]">Building Tomorrow.</span>
            </h1>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed">
              Northstar is a senior construction engineer specializing in project management, structural supervision, and high-quality delivery across Ethiopia.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/contact" 
                className="bg-[#d4af37] text-[#0a192f] px-8 py-4 rounded-md font-bold hover:bg-white transition-colors flex items-center gap-2"
              >
                Request Consultation <ArrowRight className="h-5 w-5" />
              </Link>
              <Link 
                to="/services" 
                className="border-2 border-white text-white px-8 py-4 rounded-md font-bold hover:bg-white hover:text-[#0a192f] transition-colors"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Summary */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-[#0a192f] mb-4">Trusted Engineering Excellence</h2>
            <div className="w-20 h-1 bg-[#d4af37] mx-auto mb-6"></div>
            <p className="text-slate-600 text-lg">
              With over a decade of experience, we bring technical rigor, safety compliance, and efficient project management to every construction site.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Building2, title: 'Project Management', desc: 'End-to-end oversight ensuring projects are delivered on time and within budget.' },
              { icon: Ruler, title: 'Structural Supervision', desc: 'Rigorous inspection and quality control to meet Ethiopian construction standards.' },
              { icon: HardHat, title: 'Site Execution', desc: 'Coordinating teams, managing resources, and ensuring safety compliance on site.' }
            ].map((feature, idx) => (
              <div key={idx} className="p-8 border border-slate-100 rounded-xl shadow-sm hover:shadow-md transition-shadow bg-slate-50">
                <feature.icon className="h-12 w-12 text-[#d4af37] mb-6" />
                <h3 className="text-xl font-bold text-[#0a192f] mb-3">{feature.title}</h3>
                <p className="text-slate-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#0a192f] py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to start your next project?</h2>
          <p className="text-slate-300 mb-10 max-w-2xl mx-auto text-lg">
            Partner with a reliable engineering expert to bring your vision to life with structural integrity and professional excellence.
          </p>
          <Link 
            to="/contact" 
            className="inline-flex items-center gap-2 bg-[#d4af37] text-[#0a192f] px-8 py-4 rounded-md font-bold hover:bg-white transition-colors"
          >
            Contact Northstar Today
          </Link>
        </div>
      </section>
    </div>
  );
}
