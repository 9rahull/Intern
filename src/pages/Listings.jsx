import { useState } from "react";
import PropertyCard from "../components/property/PropertyCard";
import { useProperties } from "../context/PropertyContext";

const Listings = () => {
  const { properties } = useProperties();
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const filteredProperties = properties.filter((property) => {
    const matchesLocation = property.location
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesPrice =
      maxPrice === "" || property.price <= Number(maxPrice);

    return matchesLocation && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">Available Properties</h1>

      <div className="bg-white p-4 rounded shadow mb-6 flex gap-4 flex-wrap">
        <input
          placeholder="Search by location"
          className="border p-2 rounded"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          type="number"
          placeholder="Max price"
          className="border p-2 rounded"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProperties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
};

export default Listings;
