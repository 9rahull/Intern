import { Link } from "react-router-dom";
import { useProperties } from "../context/PropertyContext";
import PropertyCard from "../components/property/PropertyCard";

const Home = () => {
  const { properties } = useProperties();

  return (
    <div className="bg-gray-50">
      {/* HERO SECTION */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 py-20 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Find Your Perfect Room
          </h1>
          <p className="text-gray-600 mb-10">
            Rent rooms, apartments, and homes at the best price.
          </p>

          {/* Search Bar */}
          <div className="bg-white p-6 rounded-xl shadow-md flex flex-col md:flex-row gap-4 items-center">
            <input
              type="text"
              placeholder="Enter location"
              className="border p-3 rounded w-full md:flex-1"
            />
            <input
              type="date"
              className="border p-3 rounded w-full md:w-48"
            />
            <button className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* FEATURED LISTINGS */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold">Featured Listings</h2>
          <Link
            to="/listings"
            className="text-blue-600 hover:underline"
          >
            View all
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.slice(0, 3).map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
            />
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Browse by Category
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: "Single Room", icon: "🛏️" },
              { name: "Apartment", icon: "🏢" },
              { name: "Shared Room", icon: "👥" },
              { name: "Family House", icon: "🏠" },
            ].map((cat) => (
              <div
                key={cat.name}
                className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg text-center cursor-pointer transition"
              >
                <div className="text-4xl mb-4">{cat.icon}</div>
                <h3 className="text-lg font-semibold">
                  {cat.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Choose RoomRent?
          </h2>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-center">
            <div className="bg-white p-6 rounded-xl shadow">
              <div className="text-4xl mb-4">✅</div>
              <h3 className="font-semibold mb-2">
                Verified Listings
              </h3>
              <p className="text-gray-600 text-sm">
                Every property is verified for quality and safety.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="font-semibold mb-2">
                Best Prices
              </h3>
              <p className="text-gray-600 text-sm">
                Affordable rooms with transparent pricing.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="font-semibold mb-2">
                Easy Booking
              </h3>
              <p className="text-gray-600 text-sm">
                Simple and fast booking process.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <div className="text-4xl mb-4">📞</div>
              <h3 className="font-semibold mb-2">
                24/7 Support
              </h3>
              <p className="text-gray-600 text-sm">
                We’re here whenever you need help.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-blue-600 py-20 text-white text-center">
        <h2 className="text-4xl font-bold mb-4">
          Have a Property to Rent?
        </h2>
        <p className="mb-8 text-blue-100">
          List your property and reach thousands of renters.
        </p>
        <Link
          to="/add-property"
          className="bg-white text-blue-600 px-8 py-3 rounded font-semibold hover:bg-gray-100"
        >
          Add Property
        </Link>
      </section>
    </div>
  );
};

export default Home;
