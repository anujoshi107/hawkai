import { Protect } from "@clerk/clerk-react";
import { Sparkles, Gem } from "lucide-react";
import { useState, useEffect } from "react";
import CreationItem from "../components/CreationItems";
import { dummyCreationData } from "../assets/assets"; // 👈 your dummy data

export default function Dashboard() {
  const [creations, setCreations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch with your dummy data
    setTimeout(() => {
      setCreations(dummyCreationData); // 👈 use imported data
      setLoading(false);
    }, 1000); // remove setTimeout if you don't want loading simulation
  }, []);

  return (
    <div className="space-y-6 p-6">
      {/* STATS ROW */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Total Creations */}
        <div className="bg-black rounded-xl border p-5 flex items-center justify-between">
          <div>
            <p className="text-sm text-white">Total Creations</p>
            <h2 className="text-2xl font-bold text-white">
              {creations.length}
            </h2>
          </div>
          <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-blue-500">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
        </div>

        {/* Active Plan */}
        <div className="bg-black rounded-xl border p-5 flex items-center justify-between">
          <div>
            <p className="text-sm text-white">Active Plan</p>
            <h2 className="text-2xl font-bold text-gray-900">
              <Protect
                plan="premium"
                fallback={<span>Free</span>}
              >
                <span className="text-indigo-600">Premium</span>
              </Protect>
            </h2>
          </div>
          <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-pink-500">
            <Gem className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>

      {/* RECENT CREATIONS */}
      <div>
        <h2 className="text-lg font-semibold mb-3">Recent Creations</h2>
        {loading ? (
          <div className="bg-black rounded-xl border h-48 flex items-center justify-center text-gray-400">
            Loading...
          </div>
        ) : creations.length === 0 ? (
          <div className="bg-black rounded-xl border h-48 flex items-center justify-center text-gray-400">
            No creations yet. Generate something!
          </div>
        ) : (
          <div className="space-y-3">
            {creations.map((item) => (
              <CreationItem key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}