import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Dawit Tadesse',
    role: 'Real Estate Developer',
    text: 'Northstar is a rare find in the construction industry. His attention to structural detail and proactive problem-solving saved us significant time and money on our recent commercial project. Highly recommended.',
  },
  {
    name: 'Sara Mekonnen',
    role: 'Principal Architect',
    text: 'Working with Northstar is always a seamless experience. He bridges the gap between architectural vision and engineering reality perfectly. His site supervision ensures that design intent is never compromised.',
  },
  {
    name: 'Yonas Alemu',
    role: 'Contractor',
    text: 'As a contractor, I appreciate an engineer who is firm on quality but fair and communicative. Northstar’s contract administration is transparent, and his technical competence commands respect on site.',
  },
  {
    name: 'Tigist Haile',
    role: 'Private Homeowner',
    text: 'Building a home can be stressful, but Northstar’s project management gave us complete peace of mind. He kept us updated, managed the budget strictly, and delivered a beautiful, solid home.',
  },
  {
    name: 'Elias Bekele',
    role: 'Municipal Infrastructure Director',
    text: 'Northstar’s expertise in quality assurance was vital for our road expansion project. His rigorous material testing and compliance checks ensured we delivered a durable public asset.',
  }
];

export default function Testimonials() {
  return (
    <div className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-bold text-[#0a192f] mb-4">Client Testimonials</h1>
          <div className="w-20 h-1 bg-[#d4af37] mx-auto mb-6"></div>
          <p className="text-slate-600 text-lg">
            Hear from the clients, architects, and contractors who have experienced our commitment to engineering excellence firsthand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 relative">
              <Quote className="absolute top-6 right-6 h-10 w-10 text-slate-100" />
              <div className="mb-6 relative z-10">
                <p className="text-slate-600 italic leading-relaxed">"{testimonial.text}"</p>
              </div>
              <div className="mt-auto border-t border-slate-100 pt-4 relative z-10">
                <h4 className="font-bold text-[#0a192f]">{testimonial.name}</h4>
                <p className="text-sm text-[#d4af37] font-medium">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
