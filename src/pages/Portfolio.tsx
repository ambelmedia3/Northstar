const projects = [
  {
    title: 'Skyline Residential Complex',
    type: 'Residential Building',
    role: 'Lead Project Manager',
    impact: 'Delivered 3 months ahead of schedule, 5% under budget.',
    description: 'A 12-story modern residential complex featuring 48 luxury apartments. Overseen from foundation excavation to final finishing, ensuring strict adherence to structural codes.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Addis Commercial Hub',
    type: 'Commercial Building',
    role: 'Site Supervisor',
    impact: 'Zero safety incidents over 18 months of construction.',
    description: 'A multi-purpose commercial center with retail spaces and corporate offices. Managed daily site operations, subcontractor coordination, and quality control.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Bole Road Expansion',
    type: 'Infrastructure / Roadwork',
    role: 'Quality Assurance Engineer',
    impact: 'Enhanced road durability through advanced material testing.',
    description: 'Major arterial road expansion project. Responsible for material testing, sub-base compaction verification, and asphalt laying supervision.',
    image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Heritage Hotel Renovation',
    type: 'Renovation Works',
    role: 'Structural Consultant',
    impact: 'Successfully reinforced aging columns without altering aesthetic value.',
    description: 'Structural assessment and retrofitting of a 40-year-old hotel building. Developed strengthening strategies using carbon fiber wrapping.',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Industrial Warehouse Facility',
    type: 'Industrial Construction',
    role: 'Contract Administrator',
    impact: 'Resolved 3 major design variations smoothly with zero legal disputes.',
    description: 'A 5000 sqm steel-structure warehouse. Handled BoQ preparation, contractor billing, and variation order management.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Riverside Bridge Inspection',
    type: 'Structural Inspection',
    role: 'Lead Inspector',
    impact: 'Identified critical fatigue points, preventing potential failure.',
    description: 'Comprehensive structural health monitoring and non-destructive testing of a key municipal bridge.',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=800'
  }
];

export default function Portfolio() {
  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-bold text-[#0a192f] mb-4">Project Portfolio</h1>
          <div className="w-20 h-1 bg-[#d4af37] mx-auto mb-6"></div>
          <p className="text-slate-600 text-lg">
            A showcase of successfully executed projects, demonstrating technical capability, leadership, and a commitment to excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-xl overflow-hidden shadow-md border border-slate-100 flex flex-col">
              <div className="h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="text-xs font-bold text-[#d4af37] uppercase tracking-wider mb-2">{project.type}</div>
                <h3 className="text-xl font-bold text-[#0a192f] mb-3">{project.title}</h3>
                <p className="text-slate-600 text-sm mb-4 flex-grow">{project.description}</p>
                
                <div className="pt-4 border-t border-slate-100 mt-auto">
                  <div className="mb-2">
                    <span className="text-xs text-slate-500 font-semibold">ROLE:</span>
                    <span className="text-sm text-[#0a192f] ml-2 font-medium">{project.role}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 font-semibold">IMPACT:</span>
                    <span className="text-sm text-slate-700 ml-2 italic">{project.impact}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
