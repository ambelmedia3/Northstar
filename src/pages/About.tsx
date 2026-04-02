import { CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-bold text-[#0a192f] mb-4">About Northstar</h1>
          <div className="w-20 h-1 bg-[#d4af37] mx-auto mb-6"></div>
          <p className="text-slate-600 text-lg">
            A dedicated professional committed to elevating construction standards and delivering structural excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1504307651254-35680f356f58?auto=format&fit=crop&q=80&w=1000" 
              alt="Construction site planning" 
              className="rounded-xl shadow-lg w-full h-[500px] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-[#0a192f] mb-6">Professional Biography</h2>
            <div className="space-y-4 text-slate-600 text-lg">
              <p>
                With over 10+ years of experience in the Ethiopian construction industry, Northstar has established a reputation for technical precision, robust project planning, and uncompromising quality.
              </p>
              <p>
                Specializing in site supervision, cost estimation, and contract administration, Northstar has successfully coordinated complex residential, commercial, and infrastructure projects from conception to handover.
              </p>
              <p>
                His deep understanding of Ethiopian construction standards and safety compliance ensures that every structure is built to last, mitigating risks and optimizing resources.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {['10+ Years Experience', '50+ Projects Completed', 'Safety Compliance', 'Cost Optimization'].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-[#d4af37]" />
                  <span className="font-medium text-[#0a192f]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mission & Values */}
        <div className="bg-slate-50 rounded-2xl p-10 md:p-16 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-[#0a192f] mb-4">Our Mission</h3>
              <p className="text-slate-600 leading-relaxed">
                To provide top-tier engineering and construction management services that guarantee structural integrity, financial efficiency, and timely delivery, while strictly adhering to safety and quality standards.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-[#0a192f] mb-4">Core Values</h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#d4af37] mt-2 shrink-0"></div>
                  <span><strong>Integrity:</strong> Transparent communication and honest practices.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#d4af37] mt-2 shrink-0"></div>
                  <span><strong>Excellence:</strong> Unyielding commitment to high-quality output.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#d4af37] mt-2 shrink-0"></div>
                  <span><strong>Safety:</strong> Prioritizing the well-being of workers and future occupants.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
