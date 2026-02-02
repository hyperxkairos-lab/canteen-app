import React, { useEffect, useState } from "react";
import Product from "../components/Product";
import {
  IndianRupee,
  TrendingUp,
  TrendingDown,
  Users,
  Utensils,
  Target,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import Loader from "../components/Loader";

const Home = () => {
  const [activeTab, setActiveTab] = useState("Dish");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [products, setProducts] = useState({
    Dish: [],
    Snacks: [],
    Dessert: [],
  });
  const [statisticsData, setStatisticsData] = useState({
    studentsWhoAte: 0,
    studentsWhoDidNotEat: 0,
    totalEarning: 0,
  });
  const [graphsData, setGraphsData] = useState([]);
  const fetchMenuData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/menu`);
      if (!res.ok) {
        throw new Error(`Failed to fetch menu: ${res.status}`);
      }
      const data = await res.json();

      console.log("Raw API data:", data);

      // Check if data exists
      if (Array.isArray(data) && data.length > 0) {
        // Take the first menu object
        const menu = data[0];

        // Extract just the menu arrays (dishes, snacks, dessert)
        const transformedProducts = {
          Dish:
            menu.dishes?.map((item) => ({
              image: item.image,
              dish: item.name,
              price: `₹ ${item.price}`,
            })) || [],
          Snacks:
            menu.snacks?.map((item) => ({
              image: item.image,
              dish: item.name,
              price: `₹ ${item.price}`,
            })) || [],
          Dessert:
            menu.dessert?.map((item) => ({
              image: item.image,
              dish: item.name,
              price: `₹ ${item.price}`,
            })) || [],
        };

        console.log("Transformed menu data:", transformedProducts);
        setProducts(transformedProducts);
      } else {
        setProducts({
          Dish: [],
          Snacks: [],
          Dessert: [],
        });
        setError("No menu data available");
      }
    } catch (error) {
      console.error("Menu API Failed:", error);
      setError(error.message);
      setProducts({
        Dish: [],
        Snacks: [],
        Dessert: [],
      });
    }
    setLoading(false);
  };
  const getDailyStats = async () => {
    setLoading(true);
    try {
      //Replace with this
      // const res = await fetch("/api/dailyinfo/today");
      const res = await fetch("/api/dailyinfo");
      if (!res.ok) {
        console.log(`Failed to get daily Status: ${res.status}`);
      }
      const data = await res.json();
      const todayStatus = data.at(-1);
      const statsData = {
        studentsWhoAte: todayStatus.studentsWhoAte.length,
        studentsWhoDidNotEat: todayStatus.studentsWhoDidNotEat.length,
        totalEarning: todayStatus.totalEarning,
      };
      setStatisticsData(statsData);
      console.log(todayStatus);
      const dayNames = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ];
      const weeklyEarnings = data.slice(-7).map((day, index) => {
        const date = new Date(day.date);
        let trend = "neutral";
        if (index > 0) {
          if (day.totalEarning > data[index - 1].totalEarning) {
            trend = "up";
          } else {
            trend = "down";
          }
        } else {
          trend = "Neutral";
        }
        return {
          day: dayNames[date.getDay()],
          earnings: day.totalEarning,
          trend: trend,
        };
      });
      console.log("Weekly Earnings");
      console.log(weeklyEarnings);
      setGraphsData(weeklyEarnings);
    } catch (error) {
      console.log("No Daily Stats");
      console.log(error);
    }
    setLoading(false);
  };
  useEffect(() => {
    fetchMenuData();
    getDailyStats();
  }, []);

  const stats = [
    {
      icon: <Utensils />,
      label: "Students Who Ate",
      value: statisticsData.studentsWhoAte,
    },
    {
      icon: <Users />,
      label: "Students Who Didn't Eat",
      value: statisticsData.studentsWhoDidNotEat,
    },
    {
      icon: <IndianRupee />,
      label: "Total Daily Earnings",
      value: statisticsData.totalEarning,
    },
  ];

  // const weeklyEarnings = [ 
  //   { day: "Sun", earnings: 22100, trend: "down" },
  //   { day: "Mon", earnings: 18500, trend: "up" },
  //   { day: "Tue", earnings: 24200, trend: "up" },
  //   { day: "Wed", earnings: 19800, trend: "down" },
  //   { day: "Thu", earnings: 27600, trend: "up" },
  //   { day: "Fri", earnings: 31200, trend: "up" },
  //   { day: "Sat", earnings: 28500, trend: "down" },
  // ];
  const weeklyEarnings = graphsData;

  // Simple calculations
  const totalEarnings = weeklyEarnings.reduce(
    (sum, day) => sum + day.earnings,
    0
  );
  const averageEarnings = Math.round(totalEarnings / weeklyEarnings.length);
  const highestEarning = Math.max(...weeklyEarnings.map((day) => day.earnings));
  const highestDay = weeklyEarnings.find(
    (day) => day.earnings === highestEarning
  )?.day;

  const tabs = ["Dish", "Snacks", "Dessert"];

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 md:p-6">
      {loading ? (
        <Loader className="animate-spin w-8 h-8 text-emerald-400" />
      ) : error ? (
        <div className="text-center py-8">
          <p className="text-red-400 mb-4">Error: {error}</p>
          <button
            onClick={fetchMenuData}
            className="bg-emerald-500 hover:bg-emerald-600 px-4 py-2 rounded-lg"
          >
            Retry
          </button>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto">
          {/* Today's Menu Section */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Today's Menu</h2>
              <button
                onClick={fetchMenuData}
                className="text-sm bg-gray-800 hover:bg-gray-700 px-3 py-1 rounded-lg"
              >
                Refresh Menu
              </button>
            </div>

            <div className="flex bg-gray-800 p-1 rounded-xl mb-6 max-w-md">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-2.5 px-4 rounded-lg font-medium transition-all duration-300 ${
                    activeTab === tab
                      ? "bg-gradient-to-r from-[#22C39B] to-emerald-500 text-white shadow-lg shadow-[#22C39B]/25"
                      : "text-gray-400 hover:text-white hover:bg-gray-700"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {products[activeTab]?.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                No {activeTab.toLowerCase()} available today
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {products[activeTab]?.map((product, index) => (
                  <Product product={product} key={`${activeTab}-${index}`} />
                ))}
              </div>
            )}
          </div>

          {/* Statistics Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6">Daily Statistics</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-gray-800/50 backdrop-blur-sm p-5 rounded-xl border border-gray-700/50 hover:border-[#22C39B]/30 transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-gradient-to-br from-[#22C39B]/20 to-emerald-500/20 rounded-lg">
                      {stat.icon}
                    </div>
                    <h3 className="text-gray-300">{stat.label}</h3>
                  </div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Revenue Analytics Section */}
          <div className="mb-8">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h2 className="text-2xl font-bold">Revenue Analytics</h2>
                  <p className="text-gray-400">Weekly earnings performance</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-emerald-400 bg-emerald-400/10 px-3 py-1.5 rounded-full">
                  <Target className="w-4 h-4" />
                  Target: ₹20,000/day
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-5">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-gray-800/30 p-4 rounded-xl">
                  <p className="text-gray-400 text-sm mb-1">Weekly Total</p>
                  <p className="text-2xl font-bold text-[#22C39B]">₹1.72L</p>
                </div>
                <div className="bg-gray-800/30 p-4 rounded-xl">
                  <p className="text-gray-400 text-sm mb-1">Daily Average</p>
                  <p className="text-2xl font-bold">
                    ₹{averageEarnings.toLocaleString()}
                  </p>
                </div>
                <div className="bg-gray-800/30 p-4 rounded-xl">
                  <p className="text-gray-400 text-sm mb-1">Peak Day</p>
                  <p className="text-2xl font-bold">
                    {highestDay} (₹{highestEarning.toLocaleString()})
                  </p>
                </div>
                <div className="bg-gray-800/30 p-4 rounded-xl">
                  <p className="text-gray-400 text-sm mb-1">Growth</p>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-emerald-400" />
                    <p className="text-2xl font-bold text-emerald-400">
                      +12.5%
                    </p>
                  </div>
                </div>
              </div>

              {/* Chart */}
              <div className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={weeklyEarnings}
                    margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient
                        id="colorEarnings"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#22C39B"
                          stopOpacity={0.8}
                        />
                        <stop
                          offset="95%"
                          stopColor="#22C39B"
                          stopOpacity={0.1}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#374151"
                      vertical={false}
                      strokeOpacity={0.3}
                    />
                    <XAxis
                      dataKey="day"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#9CA3AF", fontSize: 13 }}
                      dy={10}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#9CA3AF", fontSize: 13 }}
                      tickFormatter={(value) =>
                        `₹${(value / 1000).toFixed(0)}k`
                      }
                      dx={-10}
                    />
                    <ReferenceLine
                      y={20000}
                      stroke="#9CA3AF"
                      strokeDasharray="3 3"
                      strokeOpacity={0.5}
                      label={{
                        value: "Daily Target",
                        position: "right",
                        fill: "#9CA3AF",
                        fontSize: 12,
                        dy: -10,
                      }}
                    />

                    <Tooltip
                      content={({ active, payload, label }) => {
                        if (active && payload?.length) {
                          const dayData = payload[0].payload;
                          return (
                            <div className="bg-gray-800/90 backdrop-blur-sm border border-gray-700 rounded-xl p-4 shadow-2xl">
                              <p className="font-bold text-white mb-2">
                                {label}
                              </p>
                              <div className="space-y-2">
                                <div className="flex items-center justify-between gap-4">
                                  <span className="text-gray-300">
                                    Earnings:
                                  </span>
                                  <span className="font-bold text-[#22C39B] text-lg">
                                    ₹{dayData.earnings.toLocaleString()}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-gray-300">Trend:</span>
                                  {dayData.trend === "up" ? (
                                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                                  ) : (
                                    <TrendingDown className="w-4 h-4 text-rose-400" />
                                  )}
                                  <span
                                    className={
                                      dayData.trend === "up"
                                        ? "text-emerald-400"
                                        : "text-rose-400"
                                    }
                                  >
                                    {dayData.trend === "up"
                                      ? "Increased"
                                      : "Decreased"}
                                  </span>
                                </div>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />

                    <Area
                      type="monotone"
                      dataKey="earnings"
                      stroke="#22C39B"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#colorEarnings)"
                      activeDot={{
                        r: 8,
                        fill: "#22C39B",
                        stroke: "#FFFFFF",
                        strokeWidth: 2,
                      }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Day Indicators */}
              <div className="flex justify-between mt-6 pt-6 border-t border-gray-700/50">
                {weeklyEarnings.map((day, index) => (
                  <div key={index} className="text-center">
                    <div
                      className={`w-2 h-2 rounded-full mx-auto mb-2 ${
                        day.trend === "up" ? "bg-emerald-400" : "bg-rose-400"
                      }`}
                    />
                    <p className="text-sm font-medium">{day.day}</p>
                    <p className="text-xs text-gray-400">
                      ₹{(day.earnings / 1000).toFixed(1)}k
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
