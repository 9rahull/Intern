import { createContext, useContext, useState } from "react";

const PropertyContext = createContext();

const initialProperties = [
  {
    id: 1,
    title: "Modern Single Room",
    location: "Kathmandu",
    price: 8000,
    description: "A clean and comfortable single room.",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
  },
  {
    id: 2,
    title: "Luxury Apartment",
    location: "Lalitpur",
    price: 25000,
    description: "Spacious luxury apartment with modern facilities.",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
  },

  // ✅ NEW POKHARA ROOM
  {
    id: 3,
    title: "Cozy Lakeside Room",
    location: "Pokhara",
    price: 12000,
    description:
      "A cozy furnished room near Lakeside Pokhara with a beautiful mountain view. Ideal for students and working professionals.",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
  },
];

export const PropertyProvider = ({ children }) => {
  const [properties, setProperties] = useState(initialProperties);

  const addProperty = (property) => {
    setProperties((prev) => [
      ...prev,
      { ...property, id: prev.length + 1 },
    ]);
  };

  return (
    <PropertyContext.Provider value={{ properties, addProperty }}>
      {children}
    </PropertyContext.Provider>
  );
};

export const useProperties = () => useContext(PropertyContext);
