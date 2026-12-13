import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Globe, Ship, Database, Server, Router, Wifi, 
  MapPin, Zap, Shield, Search, Radio, Cpu, 
  ArrowRight, Activity, Layers, Activity as PulsingActivity
} from 'lucide-react';

const PhysicalInternetAnim = ({ currentStep }) => {
  // Steps mapping:
  // 0: Introduction
  // 1: Undersea Cables (Cross-section)
  // 2: Cable Statistics
  // 3: Light in Fiber (Total Internal Reflection)
  // 4: Optical Amplifiers (EDFA)
  // 5: Wavelength Division Multiplexing (WDM)
  // 6: Global Map
  // 7: Cable Damage & Repair
  // 8: Landing Stations
  // 9: Tier 1 Backbone & Peering
  // 10: Internet Exchange Points (IXPs)
  // 11: Tier 2 / Regional ISPs
  // 12: ISP Head Office & BGP
  // 13: Neighborhood Hubs (Last Mile)
  // 14: Home Router & NAT
  // 15: WiFi (The Last Meter)
  // 16: The Complete Journey

  const renderScene = () => {
    switch (currentStep) {
      case 0:
        return <IntroScene />;
      case 1:
        return <CableCrossSectionScene />;
      case 2:
        return <CableStatsScene />;
      case 3:
        return <LightInFiberScene />;
      case 4:
        return <AmplifierScene />;
      case 5:
        return <WDMScene />;
      case 6:
        return <GlobalMapScene />;
      case 7:
        return <CableRepairScene />;
      case 8:
        return <LandingStationScene />;
      case 9:
        return <Tier1BackboneScene />;
      case 10:
        return <IXPScene />;
      case 11:
        return <Tier2ISPScene />;
      case 12:
        return <HeadOfficeBGPScene />;
      case 13:
        return <LastMileScene />;
      case 14:
        return <HomeRouterScene />;
      case 15:
        return <WiFiScene />;
      case 16:
        return <FullJourneyScene />;
      default:
        return null;
    }
  };

  return (
    <div className="w-full h-full bg-[#050d1a] relative overflow-hidden flex items-center justify-center p-8">
      <AnimatePresence>
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="absolute inset-0 flex items-center justify-center p-8"
        >
          {renderScene()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

// --- Sub-Scene Components ---

const IntroScene = () => (
  <div className="text-center max-w-2xl">
    <motion.h1 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-4xl font-space font-bold text-white mb-6"
    >
      "You press play on Netflix in Toronto."
    </motion.h1>
    <motion.p 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8 }}
      className="text-xl text-cyan-400 font-mono mb-8"
    >
      The data has been waiting for you in a server in Virginia.
    </motion.p>
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: "100%" }}
      transition={{ delay: 1.5, duration: 1.5 }}
      className="h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent mb-8"
    />
    <motion.h2
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2.5 }}
      className="text-2xl font-space font-bold text-white"
    >
      Here is the path it takes.
    </motion.h2>
  </div>
);

const CableCrossSectionScene = () => {
  const layers = [
    { name: "Polyethylene Outer Jacket", color: "#facc15", description: "Waterproofing and exterior protection" },
    { name: "Mylar Tape", color: "#94a3b8", description: "Moisture barrier" },
    { name: "Steel Wires", color: "#475569", description: "Tensile strength and armoring" },
    { name: "Aluminum Water Barrier", color: "#cbd5e1", description: "Prevents water ingress" },
    { name: "Polycarbonate", color: "#334155", description: "Pressure protection for deep ocean" },
    { name: "Copper Tube", color: "#d97706", description: "Carries power to repeaters/amplifiers" },
    { name: "Fiber Optic Strands", color: "#00f5ff", description: "8-16 pairs of data-carrying glass" }
  ];

  return (
    <div className="flex flex-col items-center gap-12 w-full max-w-4xl">
      <h3 className="text-2xl font-space font-bold text-white">The Undersea Cable Architecture</h3>
      <div className="relative flex items-center justify-center h-80 w-full">
        {layers.map((layer, idx) => (
          <motion.div
            key={layer.name}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: idx * 0.2, type: "spring", stiffness: 100 }}
            className="absolute rounded-full border border-white/10 flex items-center justify-center shadow-lg"
            style={{ 
              width: `${(layers.length - idx) * 40 + 60}px`, 
              height: `${(layers.length - idx) * 40 + 60}px`,
              backgroundColor: layer.color,
              zIndex: layers.length - idx
            }}
          />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4 w-full">
        {layers.map((layer, idx) => (
          <motion.div 
            key={layer.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 + 1.5 }}
            className="flex items-center gap-3 bg-white/5 p-3 rounded-lg border border-white/10"
          >
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: layer.color }} />
            <div>
              <div className="text-sm font-bold text-white">{idx + 1}. {layer.name}</div>
              <div className="text-xs text-gray-400">{layer.description}</div>
            </div>
          </motion.div>
        ))}
      </div>
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="text-cyan-400 font-mono italic"
      >
        "This cable, thinner than your forearm, carries 95% of all international internet traffic."
      </motion.p>
    </div>
  );
};

const CableStatsScene = () => (
  <div className="grid grid-cols-2 gap-8 max-w-4xl w-full">
    {[
      { label: "Global Systems", val: "400+", sub: "Undersea cable systems globally" },
      { label: "Total Length", val: "1.3M km", sub: "Could wrap Earth 30+ times" },
      { label: "Max Capacity", val: "160+ Tbps", sub: "Some cables carry massive traffic" },
      { label: "Typical Depth", val: "8,000m", sub: "Resting on the deep ocean floor" },
      { label: "Lifespan", val: "25 Years", sub: "Built for extreme endurance" },
      { label: "The Reality", val: "99%", sub: "of intercontinental data traffic" }
    ].map((stat, i) => (
      <motion.div
        key={stat.label}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.1 }}
        className="bg-white/5 p-6 rounded-2xl border border-white/10 flex flex-col items-center text-center group hover:bg-white/10 transition-colors"
      >
        <div className="text-xs text-cyan-400 font-mono uppercase tracking-widest mb-2">{stat.label}</div>
        <div className="text-4xl font-space font-bold text-white mb-2">{stat.val}</div>
        <div className="text-sm text-gray-400">{stat.sub}</div>
      </motion.div>
    ))}
  </div>
);

const LightInFiberScene = () => (
  <div className="flex flex-col items-center gap-12 max-w-4xl w-full">
    <div className="text-center">
      <h3 className="text-2xl font-space font-bold text-white mb-4">Total Internal Reflection</h3>
      <p className="text-gray-400 max-w-lg mx-auto italic">
        "Glass so pure that if oceans were made of it, you could see the bottom."
      </p>
    </div>
    
    <div className="relative w-full h-40 bg-white/5 rounded-full overflow-hidden border border-white/20">
      <div className="absolute inset-0 flex items-center justify-center opacity-20">
        <div className="w-full h-8 bg-cyan-500/20" />
      </div>
      
      {/* Laser beam */}
      <motion.svg className="absolute inset-0 w-full h-full">
        <motion.path
          d="M 0 80 L 100 40 L 200 120 L 300 40 L 400 120 L 500 40 L 600 120 L 700 40 L 800 120 L 900 80"
          fill="none"
          stroke="#00f5ff"
          strokeWidth="4"
          strokeDasharray="1000"
          strokeDashoffset="1000"
          animate={{ strokeDashoffset: [1000, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          style={{ filter: "drop-shadow(0 0 8px #00f5ff)" }}
        />
      </motion.svg>
      
      <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
        125μm Glass Fiber Strand
      </div>
    </div>
    
    <div className="bg-cyan-500/10 border border-cyan-500/20 p-6 rounded-xl text-center">
      <p className="text-white font-mono text-sm">
        Light bounces off the glass walls with <span className="text-cyan-400 font-bold">near-zero loss</span>, 
        traveling thousands of kilometers at the speed of light in glass.
      </p>
    </div>
  </div>
);

const AmplifierScene = () => (
  <div className="flex flex-col items-center gap-12 max-w-4xl w-full">
    <h3 className="text-2xl font-space font-bold text-white">EDFA: Optical Amplifiers</h3>
    
    <div className="flex items-center gap-8 w-full">
      <div className="flex-1 flex flex-col items-center gap-4">
        <div className="text-xs text-gray-500 font-mono">Incoming Signal (Attenuated)</div>
        <div className="w-full h-1 bg-cyan-500/20 relative">
          <motion.div 
            animate={{ x: ["0%", "100%"] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="absolute top-0 h-full w-20 bg-gradient-to-r from-transparent to-cyan-500 opacity-30"
          />
        </div>
      </div>
      
      <motion.div 
        animate={{ scale: [1, 1.05, 1], boxShadow: ["0 0 0px #00f5ff00", "0 0 30px #00f5ff44", "0 0 0px #00f5ff00"] }}
        transition={{ repeat: Infinity, duration: 1 }}
        className="w-32 h-32 bg-[#0a1526] border-2 border-cyan-500 rounded-2xl flex flex-center items-center justify-center p-4 relative"
      >
        <Zap className="w-12 h-12 text-cyan-400" />
        <div className="absolute -bottom-6 text-[10px] text-cyan-400 font-mono whitespace-nowrap uppercase tracking-widest">
          Amplifier Node (~50km)
        </div>
      </motion.div>
      
      <div className="flex-1 flex flex-col items-center gap-4">
        <div className="text-xs text-gray-500 font-mono">Outgoing Signal (Boosted)</div>
        <div className="w-full h-1 bg-cyan-500 relative">
          <motion.div 
            animate={{ x: ["0%", "100%"] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="absolute top-0 h-full w-40 bg-gradient-to-r from-transparent to-white"
          />
        </div>
      </div>
    </div>
    
    <p className="text-gray-400 text-center max-w-lg">
      Powered by the <span className="text-orange-400 font-bold uppercase">copper conductor</span> inside the cable. 
      Electricity is sent from shore to power thousands of amplifiers on the sea floor.
    </p>
  </div>
);

const WDMScene = () => (
  <div className="flex flex-col items-center gap-12 max-w-4xl w-full">
    <h3 className="text-2xl font-space font-bold text-white">Wave Division Multiplexing (WDM)</h3>
    <div className="relative w-full h-64 bg-white/5 rounded-3xl overflow-hidden border border-white/10 flex items-center">
      <div className="w-1/4 h-full flex flex-col justify-center items-center gap-4 border-r border-white/10 bg-white/5 p-4">
        <div className="text-xs text-gray-500 font-mono">100+ Channels</div>
        {[
          { color: "#ef4444", label: "194.1 THz" },
          { color: "#22c55e", label: "193.1 THz" },
          { color: "#3b82f6", label: "192.1 THz" },
          { color: "#a855f7", label: "191.1 THz" }
        ].map(ch => (
          <div key={ch.label} className="flex items-center gap-2 w-full">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: ch.color }} />
            <div className="text-[10px] text-gray-400 font-mono">{ch.label}</div>
          </div>
        ))}
      </div>
      
      <div className="flex-1 relative h-full">
        <div className="absolute inset-y-1/2 -translate-y-1/2 w-full h-4 bg-white/10 rounded-full mx-4" />
        {[
          { color: "#ef4444", delay: 0 },
          { color: "#22c55e", delay: 0.2 },
          { color: "#3b82f6", delay: 0.4 },
          { color: "#a855f7", delay: 0.6 }
        ].map(ch => (
          <motion.div
            key={ch.color}
            animate={{ x: ["-10%", "110%"] }}
            transition={{ repeat: Infinity, duration: 2.5, delay: ch.delay, ease: "linear" }}
            className="absolute top-1/2 -translate-y-1/2 w-12 h-1 rounded-full blur-[1px]"
            style={{ backgroundColor: ch.color, filter: `drop-shadow(0 0 5px ${ch.color})` }}
          />
        ))}
      </div>
    </div>
    <div className="bg-white/5 p-6 rounded-xl text-center">
      <p className="text-white font-mono">
        <span className="text-cyan-400 font-bold uppercase">100 Gbps</span> per color × <span className="text-purple-400 font-bold uppercase">100+ Colors</span> = <span className="text-white font-bold uppercase">10 Tbps</span> per fiber strand.
      </p>
    </div>
  </div>
);

const GlobalMapScene = () => (
  <div className="flex flex-col items-center gap-8 w-full h-full relative">
    <h3 className="text-2xl font-space font-bold text-white z-10">The Internet's Vascular System</h3>
    <div className="relative flex-1 w-full bg-[#0a1526] rounded-3xl overflow-hidden border border-white/10 p-4">
      <Globe className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 text-white/5" />
      
      {/* Animated cable lines */}
      <svg className="w-full h-full relative z-10">
        <motion.path
          d="M 200 300 Q 400 250 600 300"
          fill="none"
          stroke="#00f5ff"
          strokeWidth="1"
          strokeDasharray="5,5"
          animate={{ strokeDashoffset: [50, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
        />
        <motion.path
          d="M 150 400 Q 350 450 550 400"
          fill="none"
          stroke="#00f5ff"
          strokeWidth="1"
          strokeDasharray="5,5"
          animate={{ strokeDashoffset: [50, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
        />
        <motion.path
          d="M 500 200 Q 700 150 900 200"
          fill="none"
          stroke="#00f5ff"
          strokeWidth="1"
          strokeDasharray="5,5"
          animate={{ strokeDashoffset: [50, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
        />
      </svg>
      
      <div className="absolute bottom-6 left-6 grid grid-cols-2 gap-x-8 gap-y-2 text-[10px] font-mono text-cyan-400">
        <div>TAT-14 (ATLANTIC)</div>
        <div>UNITY (PACIFIC)</div>
        <div>APOLLO (ATLANTIC)</div>
        <div>SEA-ME-WE (INDIAN)</div>
      </div>
    </div>
    <p className="text-gray-400 text-sm max-w-lg text-center italic">
      "The internet is nuclear-proof because it's a mesh. Cut one cable, and traffic finds another path."
    </p>
  </div>
);

const CableRepairScene = () => (
  <div className="flex flex-col items-center gap-12 max-w-4xl w-full">
    <h3 className="text-2xl font-space font-bold text-white text-center">Cable Damage & Resilience</h3>
    
    <div className="relative w-full h-48 bg-blue-900/10 rounded-2xl border border-white/10 flex items-center justify-center">
      <div className="absolute bottom-8 w-full h-2 bg-gray-700/50 flex">
        <motion.div 
          animate={{ scaleX: [1, 0, 1], opacity: [1, 0, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="flex-1 h-full bg-cyan-500 origin-left" 
        />
        <div className="w-8 h-full bg-red-500/20" />
        <motion.div 
           animate={{ scaleX: [1, 0, 1], opacity: [1, 0, 1] }}
           transition={{ duration: 4, repeat: Infinity }}
           className="flex-1 h-full bg-cyan-500 origin-right" 
        />
      </div>
      
      <motion.div
        animate={{ rotate: [0, 5, -5, 0], y: [0, -5, 5, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <Ship className="w-12 h-12 text-white" />
        <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest bg-[#0a1526] px-2 py-1 rounded border border-white/10">
          Repair Ship Dispatched
        </div>
      </motion.div>
      
      <div className="absolute top-4 right-4 bg-red-500/10 border border-red-500/20 px-3 py-1 rounded-full text-red-400 text-[10px] font-mono animate-pulse uppercase tracking-widest">
        Fault Detected: KM 1,242
      </div>
    </div>
    
    <div className="grid grid-cols-2 gap-4 w-full text-sm">
      <div className="bg-white/5 p-4 rounded-xl border border-white/10">
        <div className="text-cyan-400 font-bold mb-2 uppercase tracking-widest text-xs">The Fix</div>
        <p className="text-gray-400 text-xs">Repair ships grapple the cable from the ocean floor, splice in a new section, and redeploy. This can take weeks.</p>
      </div>
      <div className="bg-white/5 p-4 rounded-xl border border-white/10">
        <div className="text-purple-400 font-bold mb-2 uppercase tracking-widest text-xs">Resilience</div>
        <p className="text-gray-400 text-xs">BGP automatically detects the break and reroutes traffic through other cables in seconds.</p>
      </div>
    </div>
  </div>
);

const LandingStationScene = () => (
  <div className="flex flex-col items-center gap-12 max-w-4xl w-full">
    <h3 className="text-2xl font-space font-bold text-white">Cable Landing Stations</h3>
    <div className="grid grid-cols-2 gap-8 w-full">
      <div className="relative h-64 bg-[#0a1526] rounded-2xl border border-white/10 overflow-hidden flex items-center justify-center p-8 group">
        <motion.div
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="flex flex-col items-center gap-4"
        >
          <Shield className="w-16 h-16 text-cyan-400" />
          <div className="text-center">
            <div className="text-white font-bold">Hardened Infrastructure</div>
            <div className="text-xs text-gray-500 font-mono">Windowless, Secure, Redundant Power</div>
          </div>
        </motion.div>
        <div className="absolute top-2 left-2 text-[8px] font-mono text-gray-600 uppercase">CCTV SECURE FACILITY</div>
      </div>
      
      <div className="bg-white/5 p-6 rounded-2xl border border-white/10 flex flex-col justify-center">
        <div className="text-xs text-cyan-400 font-mono uppercase tracking-widest mb-4">The Conversion</div>
        <div className="space-y-4">
          {[
            { label: "WDM Demultiplexing", sub: "Separating light into 100 wavelengths" },
            { label: "Optical Terminal Equipment", sub: "Converting photons to electrons" },
            { label: "Terrestrial Backhaul", sub: "Connecting to the city fiber network" }
          ].map((item, i) => (
            <motion.div 
              key={item.label}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2 }}
              className="flex items-start gap-3"
            >
              <div className="w-1 h-8 bg-cyan-500 rounded-full shrink-0" />
              <div>
                <div className="text-sm font-bold text-white">{item.label}</div>
                <div className="text-[10px] text-gray-500">{item.sub}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
    <div className="flex gap-4">
      {["Highbridge, UK", "Shirley, NY", "Keawaula, HI"].map(site => (
        <div key={site} className="text-[10px] font-mono bg-white/5 px-3 py-1 rounded border border-white/10 text-gray-400">{site}</div>
      ))}
    </div>
  </div>
);

const Tier1BackboneScene = () => (
  <div className="flex flex-col items-center gap-12 max-w-4xl w-full">
    <h3 className="text-2xl font-space font-bold text-white">Tier 1: The Internet's Backbone</h3>
    
    <div className="relative w-full h-64 bg-[#0a1526] rounded-2xl border border-white/10 overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full">
          <path d="M 100 100 L 900 100 M 100 300 L 900 300 M 100 500 L 900 500" stroke="white" strokeWidth="1" />
          <path d="M 200 0 L 200 600 M 500 0 L 500 600 M 800 0 L 800 600" stroke="white" strokeWidth="1" />
        </svg>
      </div>
      
      <div className="flex items-center gap-12 relative z-10">
        {[
          { name: "AT&T", color: "#3b82f6" },
          { name: "Lumen", color: "#ef4444" },
          { name: "Verizon", color: "#22c55e" }
        ].map(provider => (
          <div key={provider.name} className="flex flex-col items-center gap-4">
            <div className="w-24 h-24 rounded-full border-2 border-white/10 flex items-center justify-center p-4 bg-[#050d1a]">
              <Database className="w-12 h-12" style={{ color: provider.color }} />
            </div>
            <div className="text-white font-bold">{provider.name}</div>
          </div>
        ))}
      </div>
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex justify-center gap-24 pointer-events-none">
        <motion.div animate={{ opacity: [0, 1, 0], x: [-100, 100] }} transition={{ repeat: Infinity, duration: 3 }} className="text-cyan-400 font-mono text-[10px]">Settlement-Free Peering</motion.div>
        <motion.div animate={{ opacity: [0, 1, 0], x: [100, -100] }} transition={{ repeat: Infinity, duration: 3.5 }} className="text-cyan-400 font-mono text-[10px]">Data Exchange</motion.div>
      </div>
    </div>
    
    <div className="bg-cyan-500/10 border border-cyan-500/20 p-4 rounded-xl text-center max-w-lg">
      <p className="text-sm text-gray-300">
        <span className="text-white font-bold">Settlement-free peering:</span> Tier 1 providers have direct connections to every other network globally and do not pay anyone for transit. They are the top of the food chain.
      </p>
    </div>
  </div>
);

const IXPScene = () => (
  <div className="flex flex-col items-center gap-8 max-w-4xl w-full">
    <h3 className="text-2xl font-space font-bold text-white">Internet Exchange Points (IXPs)</h3>
    <div className="w-full bg-[#0a1526] rounded-3xl border border-white/10 p-8 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="grid grid-cols-10 grid-rows-10 h-full">
          {Array.from({ length: 100 }).map((_, i) => <div key={i} className="border border-white/10" />)}
        </div>
      </div>
      
      <div className="relative flex justify-center items-center h-64">
        {/* Central Switching Fabric */}
        <motion.div
          animate={{ scale: [1, 1.05, 1], rotate: 360 }}
          transition={{ rotate: { duration: 20, repeat: Infinity, ease: "linear" }, scale: { duration: 2, repeat: Infinity } }}
          className="w-32 h-32 bg-cyan-500/20 rounded-full border-4 border-cyan-500 flex items-center justify-center relative z-20"
        >
          <Layers className="w-12 h-12 text-cyan-400" />
        </motion.div>
        
        {/* External ISPs */}
        {[0, 60, 120, 180, 240, 300].map(angle => (
          <motion.div
            key={angle}
            className="absolute flex items-center gap-4"
            style={{ 
              transform: `rotate(${angle}deg) translateX(160px) rotate(-${angle}deg)`
            }}
          >
            <div className="flex flex-col items-center">
              <Server className="w-8 h-8 text-gray-400" />
              <div className="text-[8px] font-mono text-gray-600">ISP {angle/60 + 1}</div>
            </div>
            <motion.div
              animate={{ opacity: [0, 1, 0], scaleX: [0, 1] }}
              transition={{ repeat: Infinity, duration: 1.5, delay: angle/300 }}
              className="h-0.5 w-16 bg-cyan-500 origin-right"
              style={{ transform: `rotate(${angle + 180}deg)` }}
            />
          </motion.div>
        ))}
      </div>
      
      <div className="mt-8 flex justify-between text-xs font-mono text-gray-500 uppercase tracking-widest px-8">
        <div>AMS-IX (Amsterdam)</div>
        <div>DE-CIX (Frankfurt)</div>
        <div>LINX (London)</div>
      </div>
    </div>
    <p className="text-gray-400 text-sm text-center">
      Massive physical crossroads where hundreds of ISPs connect to exchange traffic directly. 
      At peak, major IXPs handle over <span className="text-white font-bold uppercase">10 Terabits per second</span>.
    </p>
  </div>
);

const Tier2ISPScene = () => (
  <div className="flex flex-col items-center gap-12 max-w-4xl w-full">
    <h3 className="text-2xl font-space font-bold text-white">Tier 2: Regional ISPs</h3>
    <div className="grid grid-cols-2 gap-8 w-full">
      <div className="bg-[#0a1526] rounded-2xl border border-white/10 p-6 flex flex-col gap-6 relative overflow-hidden">
        <div className="text-xs text-cyan-400 font-mono uppercase tracking-widest">Network Operations Center (NOC)</div>
        <div className="grid grid-cols-4 grid-rows-3 gap-2 flex-1">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="bg-white/5 rounded border border-white/5 relative overflow-hidden">
              <motion.div 
                animate={{ height: ["20%", "80%", "40%"] }}
                transition={{ duration: 2 + i % 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-0 w-full bg-cyan-500/20"
              />
            </div>
          ))}
        </div>
        <p className="text-[10px] text-gray-500 italic">"The NOC never sleeps. Someone is always watching every link."</p>
        <Activity className="absolute bottom-4 right-4 w-6 h-6 text-cyan-400 animate-pulse" />
      </div>
      
      <div className="flex flex-col justify-center gap-6">
        <div className="space-y-4">
          <div className="p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="text-sm font-bold text-white mb-1">Buy Transit</div>
            <div className="text-xs text-gray-500">Tier 2 ISPs pay Tier 1 providers for access to the global backbone.</div>
          </div>
          <div className="p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="text-sm font-bold text-white mb-1">Regional Backbone</div>
            <div className="text-xs text-gray-500">They own fiber networks connecting cities within a country (Toronto, Montreal, Vancouver).</div>
          </div>
          <div className="p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="text-sm font-bold text-white mb-1">Sell Access</div>
            <div className="text-xs text-gray-500">Provide connectivity to residential customers, businesses, and smaller Tier 3 ISPs.</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const HeadOfficeBGPScene = () => (
  <div className="flex flex-col items-center gap-12 max-w-4xl w-full">
    <h3 className="text-2xl font-space font-bold text-white">ISP Head Office: The Routing Core</h3>
    <div className="grid grid-cols-2 gap-8 w-full">
      <div className="bg-[#0a1526] rounded-2xl border border-white/10 p-8 flex flex-col items-center gap-6 relative group overflow-hidden">
        <div className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        <Router className="w-24 h-24 text-cyan-400 relative z-10" />
        <div className="text-center relative z-10">
          <div className="text-white font-bold">Cisco CRS-X Scale</div>
          <div className="text-xs text-gray-500 font-mono">6.4 Tbps Throughput per Chassis</div>
        </div>
        <div className="absolute top-2 left-2 text-[8px] font-mono text-gray-600">CENTRAL OFFICE CORE ROUTER</div>
      </div>
      
      <div className="bg-white/5 p-8 rounded-2xl border border-white/10 flex flex-col justify-center gap-4">
        <div className="text-xs text-orange-400 font-mono uppercase tracking-widest mb-2">BGP Global Routing Table</div>
        <div className="text-5xl font-space font-bold text-white flex items-center gap-4">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            942,851
          </motion.span>
          <div className="flex flex-col gap-1">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          </div>
        </div>
        <div className="text-xs text-gray-500 font-mono">ACTIVE ROUTES GLOBALLY</div>
        <div className="h-1 w-full bg-white/10 rounded-full mt-4 overflow-hidden">
          <motion.div
            animate={{ x: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            className="w-1/2 h-full bg-orange-400/50"
          />
        </div>
        <p className="text-[10px] text-gray-400">Every single network on the internet is listed here. Updated thousands of times per day.</p>
      </div>
    </div>
  </div>
);

const LastMileScene = () => (
  <div className="flex flex-col items-center gap-12 max-w-4xl w-full">
    <h3 className="text-2xl font-space font-bold text-white">The Last Mile: Neighbourhood Distribution</h3>
    <div className="w-full h-40 relative bg-white/5 rounded-2xl border border-white/10 flex items-center px-12 overflow-hidden">
      <div className="flex flex-col items-center gap-2">
        <Server className="w-10 h-10 text-cyan-400" />
        <div className="text-[8px] font-mono text-gray-500">HEAD OFFICE</div>
      </div>
      
      <div className="flex-1 h-0.5 bg-cyan-500/20 relative mx-4">
        <motion.div 
           animate={{ x: ["0%", "100%"] }}
           transition={{ repeat: Infinity, duration: 2 }}
           className="absolute top-0 h-full w-20 bg-cyan-500"
        />
      </div>
      
      <div className="relative flex flex-col items-center gap-2">
        <div className="w-12 h-12 bg-[#0a1526] border border-cyan-500 rounded-lg flex items-center justify-center relative">
          <Layers className="w-6 h-6 text-cyan-400" />
          {/* Fan out lines */}
          <div className="absolute left-full top-1/2 w-12 h-px bg-cyan-500/50 rotate-[30deg] origin-left" />
          <div className="absolute left-full top-1/2 w-12 h-px bg-cyan-500/50 rotate-[0deg] origin-left" />
          <div className="absolute left-full top-1/2 w-12 h-px bg-cyan-500/50 rotate-[-30deg] origin-left" />
        </div>
        <div className="text-[8px] font-mono text-cyan-400 uppercase">Passive Splitter</div>
      </div>
      
      <div className="flex-1 ml-12 grid grid-rows-3 gap-2 h-full py-4 opacity-40">
        <div className="border-b border-white/10 flex items-center gap-2">
          <Globe className="w-4 h-4" />
          <div className="text-[10px]">Building A</div>
        </div>
        <div className="border-b border-white/10 flex items-center gap-2">
          <Globe className="w-4 h-4" />
          <div className="text-[10px]">Building B</div>
        </div>
        <div className="flex items-center gap-2 text-cyan-400 opacity-100">
          <Globe className="w-4 h-4" />
          <div className="text-[10px] font-bold underline">Your Building</div>
        </div>
      </div>
    </div>
    
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between text-xs font-mono text-gray-500">
        <span>TECHNOLOGY</span>
        <span>SPEED POTENTIAL</span>
      </div>
      {[
        { t: "FTTH (Fiber to the Home)", p: 100, color: "#22c55e" },
        { t: "DOCSIS (Cable/Coax)", p: 70, color: "#3b82f6" },
        { t: "VDSL2 (Copper Phone)", p: 40, color: "#f59e0b" },
        { t: "4G / 5G (Wireless)", p: 60, color: "#ef4444" }
      ].map(tech => (
        <div key={tech.t} className="space-y-1">
          <div className="flex justify-between text-[10px]">
            <span className="text-white">{tech.t}</span>
            <span style={{ color: tech.color }}>{tech.p === 100 ? "1 Gbps+" : tech.p * 10 + " Mbps"}</span>
          </div>
          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${tech.p}%` }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="h-full rounded-full" 
              style={{ backgroundColor: tech.color }}
            />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const HomeRouterScene = () => (
  <div className="flex flex-col items-center gap-12 max-w-4xl w-full">
    <h3 className="text-2xl font-space font-bold text-white">The Home Gateway</h3>
    <div className="grid grid-cols-2 gap-8 w-full">
      <div className="bg-[#0a1526] rounded-3xl border border-white/10 p-8 flex flex-col items-center gap-6 relative overflow-hidden group">
        <Router className="w-32 h-32 text-cyan-400 group-hover:scale-105 transition-transform" />
        <div className="absolute top-4 right-4 flex gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          <div className="w-1.5 h-1.5 rounded-full bg-green-500/50" />
          <div className="w-1.5 h-1.5 rounded-full bg-orange-500/50" />
        </div>
        <div className="flex flex-col items-center">
          <div className="text-[10px] text-gray-500 font-mono uppercase tracking-widest mb-1">Public IP</div>
          <div className="text-white font-bold bg-white/5 px-3 py-1 rounded">203.45.67.89</div>
        </div>
      </div>
      
      <div className="bg-white/5 p-6 rounded-2xl border border-white/10 flex flex-col justify-center">
        <div className="text-xs text-purple-400 font-mono uppercase tracking-widest mb-6">Network Address Translation (NAT)</div>
        <div className="space-y-4">
          {[
            { id: ".100", label: "iPhone", port: "54231" },
            { id: ".101", label: "MacBook", port: "54232" },
            { id: ".102", label: "Smart TV", port: "54233" }
          ].map((device, i) => (
            <motion.div 
              key={device.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2 }}
              className="flex items-center gap-4 p-3 bg-[#0a1526] rounded-xl border border-white/5"
            >
              <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-bold text-cyan-400">
                {device.id}
              </div>
              <div className="flex-1">
                <div className="text-xs text-white font-bold">{device.label}</div>
                <div className="text-[10px] text-gray-500 font-mono">192.168.1{device.id}:{device.port}</div>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-600" />
              <div className="text-[10px] text-purple-400 font-mono">PORT {device.port}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
    <div className="flex gap-8 text-xs font-mono text-gray-500">
      <div className="flex items-center gap-2"><Zap className="w-3 h-3" /> DHCP Assigned</div>
      <div className="flex items-center gap-2"><Shield className="w-3 h-3" /> SPI Firewall</div>
      <div className="flex items-center gap-2"><Search className="w-3 h-3" /> DNS Cache</div>
    </div>
  </div>
);

const WiFiScene = () => (
  <div className="flex flex-col items-center gap-12 max-w-4xl w-full">
    <h3 className="text-2xl font-space font-bold text-white">WiFi: The Last Meter</h3>
    <div className="grid grid-cols-2 gap-8 w-full">
      <div className="bg-[#0a1526] rounded-2xl border border-white/10 p-8 relative flex flex-col items-center justify-center overflow-hidden">
        <Wifi className="w-16 h-16 text-cyan-400 mb-4 z-10" />
        
        {/* Animated rings */}
        {[1, 2, 3].map(i => (
          <motion.div
            key={i}
            animate={{ scale: [1, 2.5], opacity: [0.5, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 1 }}
            className="absolute w-24 h-24 rounded-full border border-cyan-500/30"
          />
        ))}
        
        <div className="text-center z-10">
          <div className="text-white font-bold">5 GHz Channel 36</div>
          <div className="text-xs text-gray-500 font-mono">Beamforming Active</div>
        </div>
      </div>
      
      <div className="space-y-6">
        <div className="p-4 bg-white/5 rounded-xl border border-white/10">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-bold text-white">2.4 GHz</span>
            <span className="text-[10px] text-green-400 font-mono">High Range</span>
          </div>
          <div className="text-xs text-gray-500">Penetrates walls easily but prone to interference and slower speeds.</div>
        </div>
        <div className="p-4 bg-white/5 rounded-xl border border-white/10">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-bold text-white">5 GHz</span>
            <span className="text-[10px] text-blue-400 font-mono">High Speed</span>
          </div>
          <div className="text-xs text-gray-500">Less interference and massive bandwidth, but easily blocked by walls.</div>
        </div>
        <div className="p-4 bg-cyan-500/10 rounded-xl border border-cyan-500/20">
          <div className="flex items-center gap-2 mb-2">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-bold text-white">MU-MIMO / WiFi 6</span>
          </div>
          <div className="text-xs text-gray-300">Serving multiple devices simultaneously instead of waiting in a queue.</div>
        </div>
      </div>
    </div>
  </div>
);

const FullJourneyScene = () => {
  const [activeStage, setActiveStage] = useState(0);

  const stages = [
    { label: "NETFLIX SERVER", loc: "Virginia", time: "0.0ms", sub: "Data center 10Gbps link" },
    { label: "IXP EXCHANGE", loc: "New York City", time: "3.2ms", sub: "Peering between networks" },
    { label: "BORDER CROSSING", loc: "Buffalo/Toronto", time: "8.5ms", sub: "International backbone fiber" },
    { label: "CITY DISTRIBUTION", loc: "Toronto", time: "12.1ms", sub: "Underground street fiber" },
    { label: "YOUR HOME", loc: "Apartment", time: "14.2ms", sub: "WiFi 6 to your phone" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStage(s => (s + 1) % stages.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [stages.length]);

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-4xl h-full justify-center">
      <div className="text-center">
        <h3 className="text-3xl font-space font-bold text-white mb-2">The Complete Journey</h3>
        <p className="text-cyan-400 font-mono text-lg uppercase tracking-tighter animate-pulse">Virginia → Toronto in 14.2ms</p>
      </div>
      
      <div className="relative w-full py-12 flex justify-between px-8 bg-[#0a1526] rounded-3xl border border-white/10 overflow-hidden">
        {/* Connection line */}
        <div className="absolute top-1/2 left-8 right-8 h-0.5 bg-white/5 -translate-y-1/2" />
        <motion.div 
           animate={{ x: [`${(activeStage / (stages.length-1)) * 100}%`, `${((activeStage + 1) % stages.length / (stages.length-1)) * 100}%`] }}
           transition={{ duration: 2, ease: "linear", repeat: Infinity }}
           className="absolute top-1/2 left-8 right-8 h-1 bg-cyan-400 -translate-y-1/2 origin-left z-10 blur-sm"
           style={{ width: `${100 / (stages.length - 1)}%` }}
        />

        {stages.map((stage, i) => (
          <div key={stage.label} className="relative z-20 flex flex-col items-center gap-4">
            <motion.div
              animate={{ 
                scale: activeStage === i ? 1.4 : 1,
                backgroundColor: activeStage === i ? "#00f5ff" : "#1e293b",
                boxShadow: activeStage === i ? "0 0 20px #00f5ff88" : "none"
              }}
              className="w-4 h-4 rounded-full border-2 border-[#050d1a]"
            />
            <div className="text-center w-24">
              <div className={`text-[10px] font-bold transition-colors ${activeStage === i ? "text-white" : "text-gray-600"}`}>
                {stage.label}
              </div>
              <div className="text-[8px] font-mono text-gray-500">{stage.loc}</div>
              <motion.div 
                animate={{ opacity: activeStage === i ? 1 : 0, y: activeStage === i ? 0 : 5 }}
                className="text-[9px] text-cyan-400 font-mono mt-1"
              >
                {stage.time}
              </motion.div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="bg-white/5 p-8 rounded-2xl border border-white/10 text-center max-w-2xl">
        <p className="text-gray-400 text-lg leading-relaxed">
          "14 milliseconds. Sea cables under the Atlantic. Fiber through city streets. Radio waves through your walls. 
          <span className="text-white font-bold"> Physics and engineering working in concert.</span> Every stream. Every call. Every search."
        </p>
      </div>
    </div>
  );
};

export default PhysicalInternetAnim;
