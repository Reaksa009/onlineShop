import React, { useState, useEffect } from "react";
import bannerImage from "../../assets/images/banner.jpg";

const Banner = () => {
  // Set the sale start time (Cambodia Time - UTC+7)
  // Example: Sale started on December 1, 2025 at 00:00:00 ICT
  const saleStartTime = new Date("2025-12-01T00:00:00+07:00").getTime();

  const [timeElapsed, setTimeElapsed] = useState(0);

  const calculateTimeElapsed = () => {
    const now = new Date().getTime();
    return Math.floor((now - saleStartTime) / 1000); // Convert to seconds
  };

  const formatTime = (time) => {
    const days = Math.floor(time / (3600 * 24));
    const hours = Math.floor((time % (3600 * 24)) / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = time % 60;

    return {
      days: String(days).padStart(2, "0"),
      hours: String(hours).padStart(2, "0"),
      minutes: String(minutes).padStart(2, "0"),
      seconds: String(seconds).padStart(2, "0"),
    };
  };

  const { days, hours, minutes, seconds } = formatTime(timeElapsed);

  useEffect(() => {
    // Initialize with current elapsed time
    setTimeElapsed(calculateTimeElapsed());

    const timer = setInterval(() => {
      setTimeElapsed((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Display current Cambodia time
  const getCurrentCambodiaTime = () => {
    const now = new Date();
    const cambodiaTime = new Date(now.getTime() + 7 * 60 * 60 * 1000);
    return cambodiaTime.toLocaleTimeString("en-US", {
      timeZone: "Asia/Phnom_Penh",
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Get current date in Cambodia
  const getCurrentCambodiaDate = () => {
    const now = new Date();
    const cambodiaTime = new Date(now.getTime() + 7 * 60 * 60 * 1000);
    return cambodiaTime.toLocaleDateString("en-US", {
      timeZone: "Asia/Phnom_Penh",
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <section className="relative h-[80vh] min-h-[500px] overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${bannerImage})`,
          filter: "brightness(0.5)",
          objectFit: "center",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />

      {/* Content Container */}
      <div className="relative max-w-[1200px] mx-auto h-full px-4 md:px-6 flex items-center">
        <div className="w-full max-w-2xl">
          {/* Cambodia Date & Time Display */}
          <div className="mb-4">
            <div className="inline-flex flex-col gap-1 px-3 py-2 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
              <span className="text-white text-sm font-medium">
                {getCurrentCambodiaDate()}
              </span>
              <span className="text-white/70 text-xs">
                🇰🇭 Cambodia Time: {getCurrentCambodiaTime()} ICT
              </span>
            </div>
          </div>

          {/* Sale Status Badge */}
          <div className="mt-8 md:mt-33 mb-4">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-sm rounded-lg border border-green-400/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-white text-lg font-semibold tracking-wide">
                SALE IS LIVE!
              </span>
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-xl md:text-1xl lg:text-2xl font-bold text-white mb-1 leading-snug">
            Join our ongoing
            <br />
            <span className="text-transparent bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text">
              mega sale event
            </span>
          </h1>

          {/* Discount Banner */}
          <div className="mb-3 md:mb-1">
            <div className="flex items-center gap-3 mb-1">
              <span className="text-2xl md:text-2xl lg:text-4xl font-bold text-transparent bg-gradient-to-r from-green-500 to-cyan-400 bg-clip-text">
                UP TO 50% OFF
              </span>
              <span className="px-4 py-1.5 bg-gradient-to-r from-green-600 to-emerald-500 text-white text-sm font-bold rounded-md shadow-md transform -rotate-3 animate-pulse">
                🔥 LIVE NOW
              </span>
            </div>
          </div>

          {/* Up Timer - Time Since Sale Started */}
          <div className="mb-3">
            <p className="text-white text-base md:text-lg mb-1 font-medium">
              Sale has been live for:
            </p>
            <div className="flex gap-3 md:gap-4 text-center">
              <div className="bg-gradient-to-b from-green-500/20 to-emerald-500/10 backdrop-blur-sm rounded-lg p-3 md:p-4 min-w-[80px] border border-green-400/30 shadow-lg">
                <span className="text-2xl md:text-3xl font-bold text-white">
                  {days}
                </span>
                <div className="text-xs text-white/60 mt-1">Days</div>
              </div>

              <div className="bg-gradient-to-b from-green-500/20 to-emerald-500/10 backdrop-blur-sm rounded-lg p-3 md:p-4 min-w-[80px] border border-green-400/30 shadow-lg">
                <span className="text-2xl md:text-3xl font-bold text-white">
                  {hours}
                </span>
                <div className="text-xs text-white/60 mt-1">Hours</div>
              </div>

              <div className="bg-gradient-to-b from-green-500/20 to-emerald-500/10 backdrop-blur-sm rounded-lg p-3 md:p-4 min-w-[80px] border border-green-400/30 shadow-lg">
                <span className="text-2xl md:text-3xl font-bold text-white">
                  {minutes}
                </span>
                <div className="text-xs text-white/60 mt-1">Minutes</div>
              </div>

              <div className="bg-gradient-to-b from-green-500/20 to-emerald-500/10 backdrop-blur-sm rounded-lg p-3 md:p-4 min-w-[80px] border border-green-400/30 shadow-lg">
                <span className="text-2xl md:text-3xl font-bold text-white">
                  {seconds}
                </span>
                <div className="text-xs text-white/60 mt-1">Seconds</div>
              </div>
            </div>
            <p className="text-white/70 text-sm mt-2">
              Started: December 1, 2025 at 00:00 ICT
            </p>
          </div>

          {/* CTA Button */}
          <button className="group relative overflow-hidden bg-gradient-to-r from-green-600 to-emerald-500 text-white font-bold text-base md:text-lg px-8 py-3 rounded-full hover:shadow-lg hover:shadow-emerald-500/40 transition-all duration-300 transform hover:-translate-y-0.5">
            <span className="relative z-10 flex items-center gap-2">
              SHOP NOW
              <span className="group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-green-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>

          {/* Trust Badges */}
          <div className="mt-4 flex flex-wrap gap-4 text-white/80 text-xs md:text-sm">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span>Sale is live</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-blue-500 rounded-full" />
              <span>Secure payment</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-purple-500 rounded-full" />
              <span>30-day returns</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-cyan-500 rounded-full" />
              <span>Free shipping</span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-6 right-6 w-24 h-24 bg-gradient-to-r from-green-500/15 to-emerald-500/15 rounded-full blur-2xl animate-pulse" />
      <div className="absolute bottom-6 left-6 w-32 h-32 bg-gradient-to-r from-cyan-500/15 to-blue-500/15 rounded-full blur-2xl" />
    </section>
  );
};

export default Banner;
