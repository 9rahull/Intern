import { useParams } from "react-router-dom";
import { useProperties } from "../context/PropertyContext";

const PropertyDetails = () => {
  const { id } = useParams();
  const { properties } = useProperties();

  const property = properties.find(
    (p) => p.id === Number(id)
  );

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Property not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow overflow-hidden">
        {/* Image */}
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-96 object-cover"
        />

        {/* Content */}
        <div className="p-8">
          <h1 className="text-3xl font-bold mb-2">
            {property.title}
          </h1>
          <p className="text-gray-600 mb-4">
            📍 {property.location}
          </p>

          <p className="text-2xl font-semibold text-blue-600 mb-6">
            ₹{property.price} / month
          </p>

          <div className="mb-8">
            <h3 className="font-semibold mb-2">
              Description
            </h3>
            <p className="text-gray-700">
              {property.description}
            </p>
          </div>

          <button className="bg-blue-600 text-white px-8 py-3 rounded hover:bg-blue-700 transition">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
