import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const qualities = [
    "100% Halal Certified Meat",
    "Premium Seeraga Samba Rice",
    "Traditional Cooking Methods",
    "Fresh Ingredients Daily",
    "No Artificial Colors",
    "Hygienic Preparation"
  ];

  return (
    <div className="pt-24 pb-16 px-4 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our <span className="text-red-500">Story</span></h1>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Founded with a passion for authentic flavors, Aasife Briyani Shop has been serving the most traditional and mouth-watering briyani for over a decade. Our secret lies in the perfect blend of specially sourced spices and the finest quality ingredients.
            </p>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Every pot of briyani we cook is a testament to our commitment to taste and quality. We don't just cook food; we craft culinary experiences.
            </p>
            <div className="bg-yellow-50 p-6 rounded-2xl border border-yellow-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Why Choose Us?</h3>
              <ul className="grid flex-wrap sm:grid-cols-2 gap-4">
                {qualities.map((q, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-sm font-medium">{q}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="bg-gray-100 h-96 rounded-3xl overflow-hidden shadow-xl flex items-center justify-center relative border border-gray-200">
            <span className="text-gray-400 font-medium">Briyani Master at Work Image</span>
            <div className="absolute inset-0 bg-red-500 opacity-5 mix-blend-overlay"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
