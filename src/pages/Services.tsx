import { Building, ClipboardCheck, Ruler, Calculator, FileSignature, ShieldCheck, HardHat } from 'lucide-react';

const services = [
  {
    icon: Building,
    title: 'Construction Project Management',
    description: 'Comprehensive oversight of construction projects from inception to completion, ensuring milestones are met on time and within budget through effective resource allocation and team coordination.'
  },
  {
    icon: HardHat,
    title: 'Site Supervision',
    description: 'Daily on-site management and monitoring to ensure that all construction activities align with approved designs, specifications, and safety protocols.'
  },
  {
    icon: Ruler,
    title: 'Structural Inspection',
    description: 'Rigorous assessment of structural elements during and after construction to guarantee stability, load-bearing capacity, and adherence to engineering codes.'
  },
  {
    icon: Calculator,
    title: 'BoQ & Cost Estimation',
    description: 'Accurate preparation of Bill of Quantities (BoQ) and detailed cost estimates to provide transparent financial planning and prevent budget overruns.'
  },
  {
    icon: FileSignature,
    title: 'Contract Administration',
    description: 'Expert handling of construction contracts, managing claims, variations, and ensuring all parties fulfill their legal and technical obligations.'
  },
  {
    icon: ShieldCheck,
    title: 'Quality Control & Safety Compliance',
    description: 'Implementation of strict QA/QC procedures and safety standards to protect workers and deliver a flawless final product.'
  },
  {
    icon: ClipboardCheck,
    title: 'Engineering Consultancy',
    description: 'Professional advisory services for project feasibility, material selection, and technical problem-solving tailored to the Ethiopian context.'
  }
];

export default function Services() {
  return (
    <div className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-bold text-[#0a192f] mb-4">Engineering Services</h1>
          <div className="w-20 h-1 bg-[#d4af37] mx-auto mb-6"></div>
          <p className="text-slate-600 text-lg">
            Delivering end-to-end construction solutions with technical expertise and professional integrity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
              <div className="w-14 h-14 bg-slate-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#0a192f] transition-colors">
                <service.icon className="h-7 w-7 text-[#d4af37]" />
              </div>
              <h3 className="text-xl font-bold text-[#0a192f] mb-4">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
