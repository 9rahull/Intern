import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const PropertyCard = ({ property }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl shadow overflow-hidden"
    >
      <img
        src={property.image}
        alt={property.title}
        className="h-48 w-full object-cover"
      />

      <div className="p-4">
        <h3 className="font-semibold text-lg">
          {property.title}
        </h3>
        <p className="text-gray-500 text-sm">
          {property.location}
        </p>

        <div className="flex justify-between items-center mt-3">
          <span className="text-blue-600 font-bold">
            ₹{property.price}/month
          </span>
          <Link
            to={`/property/${property.id}`}
            className="text-blue-600 text-sm"
          >
            View Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default PropertyCard;
