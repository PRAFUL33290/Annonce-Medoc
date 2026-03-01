import Link from "next/link";
import { Home, Car, Sofa, Laptop, Briefcase, Wrench, Bike, Cat } from "lucide-react";

const getIcon = (iconName: string) => {
  switch (iconName) {
    case "Home": return <Home className="w-6 h-6" />;
    case "Car": return <Car className="w-6 h-6" />;
    case "Sofa": return <Sofa className="w-6 h-6" />;
    case "Laptop": return <Laptop className="w-6 h-6" />;
    case "Briefcase": return <Briefcase className="w-6 h-6" />;
    case "Wrench": return <Wrench className="w-6 h-6" />;
    case "Bike": return <Bike className="w-6 h-6" />;
    case "Cat": return <Cat className="w-6 h-6" />;
    default: return <Home className="w-6 h-6" />;
  }
};

import { categories } from "../lib/mock-data";

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-4">
      {categories.map(category => (
        <Link 
          href={`/annonces?categorie=${category.id}`} 
          key={category.id}
          className="flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-[#E5E5E5] hover:border-[#FF6E14] hover:shadow-md transition-all group gap-3"
        >
          <div className="w-12 h-12 rounded-full bg-[#F6F6F6] group-hover:bg-[#FF6E14] group-hover:text-white text-[#6B6B6B] flex items-center justify-center transition-colors">
            {getIcon(category.icon)}
          </div>
          <span className="text-sm font-medium text-[#2B2B2B] group-hover:text-[#FF6E14] transition-colors text-center">
            {category.name}
          </span>
        </Link>
      ))}
    </div>
  );
}