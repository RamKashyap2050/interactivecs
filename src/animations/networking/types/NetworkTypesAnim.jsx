import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Globe, MapPin, Building, Building2, Laptop, 
  Wifi, HardDrive, Shield, Server, ArrowRight,
  Route, Share2, Zap, Clock, DollarSign, Radio, Activity
} from 'lucide-react';

const NetworkTypesAnim = ({ currentStep }) => {
  const renderScene = () => {
    switch (currentStep) {
      case 0: return <IntroScene />;
      case 1: return <LANOverviewScene />;
      case 2: return <LANInfrastructureScene />;
      case 3: return <VLANScene />;
      case 4: return <MANOverviewScene />;
      case 5: return <MANTechScene />;
      case 6: return <WANOverviewScene />;
      case 7: return <WANTechScene />;
      case 8: return <LatencyRealityScene />;
      case 9: return <ComparisonScene />;
      default: return null;
    }
  };

  return (
    <div className="w-full h-full bg-[#050d1a] relative overflow-hidden flex items-center justify-center p-8">
      <AnimatePresence>
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.4 }}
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
  <div className="flex flex-col items-center justify-center h-full text-center gap-12">
    <div className="relative w-full max-w-2xl h-64 flex items-center justify-center">
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" 
      />
      
      <div className="flex items-end gap-16 relative z-10">
        <div className="flex flex-col items-center gap-2">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5 }} className="p-4 bg-blue-500/20 rounded-xl border border-blue-500/40">
            <Laptop className="w-8 h-8 text-blue-400" />
          </motion.div>
          <div className="text-[10px] font-mono text-blue-400 uppercase">LAN</div>
        </div>
        
        <div className="flex flex-col items-center gap-2">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1 }} className="p-8 bg-amber-500/20 rounded-xl border border-amber-500/40">
            <Building2 className="w-12 h-12 text-amber-400" />
          </motion.div>
          <div className="text-[10px] font-mono text-amber-400 uppercase">MAN</div>
        </div>
        
        <div className="flex flex-col items-center gap-2">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.5 }} className="p-12 bg-red-500/20 rounded-xl border border-red-500/40">
            <Globe className="w-16 h-16 text-red-400" />
          </motion.div>
          <div className="text-[10px] font-mono text-red-400 uppercase">WAN</div>
        </div>
      </div>
    </div>
    
    <div className="max-w-xl">
      <h3 className="text-3xl font-space font-bold text-white mb-4">Networks are defined by geography.</h3>
      <p className="text-gray-400 leading-relaxed font-mono text-sm">
        The engineering changes completely based on the distance data must travel.
      </p>
    </div>
  </div>
);

const LANOverviewScene = () => (
  <div className="flex flex-col items-center gap-12 max-w-4xl w-full h-full justify-center">
    <div className="text-center">
      <h3 className="text-2xl font-space font-bold text-white mb-2">LAN: Local Area Network</h3>
      <p className="text-blue-400 font-mono text-sm">Single Building / Campus • {"< 1km"} • sub-1ms Latency</p>
    </div>
    
    <div className="relative w-full h-80 bg-[#0a1526] rounded-3xl border border-white/10 overflow-hidden p-8">
      {/* Office Cross-section */}
      <div className="grid grid-cols-3 grid-rows-2 gap-4 h-full">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="border border-white/5 rounded-xl bg-white/5 p-4 flex flex-col items-center justify-center gap-2 relative group overflow-hidden">
             <Building className="w-8 h-8 text-gray-700 group-hover:text-blue-400 transition-colors" />
             <div className="text-[8px] font-mono text-gray-600">Room {i + 101}</div>
             {i === 2 && <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute top-2 right-2"><Wifi className="w-3 h-3 text-cyan-400" /></motion.div>}
          </div>
        ))}
      </div>
      
      {/* Cables in walls */}
      <svg className="absolute inset-0 pointer-events-none">
        <motion.path 
          d="M 100 100 L 400 100 L 400 300 L 700 300"
          fill="none"
          stroke="#3b82f6"
          strokeWidth="2"
          strokeDasharray="10,10"
          animate={{ strokeDashoffset: [100, 0] }}
          transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
          opacity="0.3"
        />
      </svg>
    </div>
    
    <div className="grid grid-cols-3 gap-6 w-full">
      <div className="bg-white/5 p-4 rounded-xl border border-white/10 text-center">
        <div className="text-xs text-blue-400 font-mono mb-1 uppercase">Speed</div>
        <div className="text-xl font-bold text-white font-space">1-100 Gbps</div>
      </div>
      <div className="bg-white/5 p-4 rounded-xl border border-white/10 text-center">
        <div className="text-xs text-blue-400 font-mono mb-1 uppercase">Latency</div>
        <div className="text-xl font-bold text-white font-space">{"< 1ms"}</div>
      </div>
      <div className="bg-white/5 p-4 rounded-xl border border-white/10 text-center">
        <div className="text-xs text-blue-400 font-mono mb-1 uppercase">Control</div>
        <div className="text-xl font-bold text-white font-space">Total Ownership</div>
      </div>
    </div>
  </div>
);

const LANInfrastructureScene = () => (
  <div className="flex flex-col items-center gap-8 max-w-4xl w-full h-full justify-center">
    <h3 className="text-2xl font-space font-bold text-white">Physical LAN Infrastructure</h3>
    
    <div className="grid grid-cols-2 gap-8 w-full">
      <div className="bg-[#0a1526] rounded-2xl border border-white/10 p-8 flex flex-col items-center gap-8">
        <div className="flex items-center gap-12">
          <div className="flex flex-col items-center gap-2">
            <Laptop className="w-10 h-10 text-blue-400" />
            <span className="text-[10px] text-gray-500 font-mono">Workstation</span>
          </div>
          <motion.div animate={{ x: [0, 20, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
             <Share2 className="w-6 h-6 text-gray-600" />
          </motion.div>
          <div className="flex flex-col items-center gap-2">
            <Server className="w-10 h-10 text-amber-400" />
            <span className="text-[10px] text-gray-500 font-mono">File Server</span>
          </div>
        </div>
        
        <div className="w-full space-y-4">
          <div className="flex items-center justify-between text-[10px] font-mono text-gray-500">
            <span>CAT6 ETHERNET</span>
            <span className="text-amber-400">10 Gbps peak</span>
          </div>
          <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div animate={{ width: ["0%", "100%"] }} transition={{ duration: 1.5, repeat: Infinity }} className="h-full bg-amber-400" />
          </div>
          <p className="text-[10px] text-gray-500 text-center">"10GB file transfers in seconds without ever touching the internet."</p>
        </div>
      </div>
      
      <div className="space-y-4">
        {[
          { icon: <Zap />, title: "Ethernet (802.3)", desc: "Hardwired reliability via Cat6/Cat7 cabling." },
          { icon: <Wifi />, title: "WiFi 6 (802.11ax)", desc: "High-density wireless access points." },
          { icon: <HardDrive />, title: "Core Switches", desc: "The brain of the LAN, connecting all floors." }
        ].map((item, i) => (
          <motion.div key={item.title} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.2 }} className="flex gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="text-blue-400">{item.icon}</div>
            <div>
              <div className="text-sm font-bold text-white">{item.title}</div>
              <div className="text-xs text-gray-500">{item.desc}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

const VLANScene = () => {
  const ports = [
    { id: 1, vlan: "Finance", color: "#ef4444" },
    { id: 2, vlan: "Engineering", color: "#3b82f6" },
    { id: 3, vlan: "HR", color: "#22c55e" },
    { id: 4, vlan: "Finance", color: "#ef4444" },
    { id: 5, vlan: "Engineering", color: "#3b82f6" },
    { id: 6, vlan: "HR", color: "#22c55e" }
  ];

  return (
    <div className="flex flex-col items-center gap-12 max-w-4xl w-full h-full justify-center">
      <div className="text-center">
        <h3 className="text-2xl font-space font-bold text-white mb-2">VLAN: Virtual Segmentation</h3>
        <p className="text-gray-400 text-sm">"One switch, multiple isolated networks. Security without physical separation."</p>
      </div>
      
      <div className="bg-[#0a1526] p-8 rounded-3xl border border-white/10 w-full">
        <div className="text-[10px] font-mono text-gray-500 mb-4 uppercase tracking-widest">Enterprise Core Switch</div>
        <div className="grid grid-cols-6 gap-4">
          {ports.map((port) => (
            <div key={port.id} className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded border-2 border-white/10 flex flex-center items-center justify-center relative bg-white/5">
                <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: port.color }} />
                <motion.div 
                   animate={{ opacity: [0.2, 0.8, 0.2] }} 
                   transition={{ repeat: Infinity, duration: 1.5, delay: port.id * 0.2 }}
                   className="absolute top-1 right-1 w-1 h-1 rounded-full bg-white" 
                />
              </div>
              <div className="text-[8px] font-mono" style={{ color: port.color }}>{port.vlan}</div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="flex gap-8 text-xs">
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-red-500" /> Finance VLAN</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-blue-500" /> Engineering VLAN</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-green-500" /> HR VLAN</div>
      </div>
    </div>
  );
};

const MANOverviewScene = () => (
  <div className="flex flex-col items-center gap-12 max-w-4xl w-full h-full justify-center">
    <div className="text-center">
      <h3 className="text-2xl font-space font-bold text-white mb-2">MAN: Metropolitan Area Network</h3>
      <p className="text-amber-400 font-mono text-sm">City-wide • {"< 50km"} • 5-20ms Latency</p>
    </div>
    
    <div className="relative w-full h-80 bg-[#0a1526] rounded-3xl border border-white/10 overflow-hidden flex items-center justify-center">
       <Globe className="absolute w-[600px] h-[600px] text-white/5 -bottom-1/2" />
       
       <div className="grid grid-cols-4 gap-12 relative z-10">
          {[
            { icon: <Building2 />, label: "Hospital" },
            { icon: <Building />, label: "University" },
            { icon: <Building2 />, label: "Gov HQ" },
            { icon: <Building />, label: "Corporate" }
          ].map((b, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
               <div className="p-4 bg-amber-500/10 rounded-xl border border-amber-500/30">
                  <div className="text-amber-400">{b.icon}</div>
               </div>
               <div className="text-[10px] font-mono text-gray-500">{b.label}</div>
            </div>
          ))}
       </div>
       
       {/* Connecting fiber lines */}
       <svg className="absolute inset-0 pointer-events-none">
          <motion.path 
            d="M 150 150 Q 400 250 650 150"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="1"
            strokeDasharray="5,5"
            animate={{ strokeDashoffset: [50, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          />
          <motion.path 
            d="M 150 150 Q 400 50 650 150"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="1"
            strokeDasharray="5,5"
            animate={{ strokeDashoffset: [50, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
          />
       </svg>
    </div>
    
    <p className="text-gray-400 text-sm max-w-lg text-center">
      "Metro fiber rings under the streets connect major institutions as if they were on a single floor."
    </p>
  </div>
);

const MANTechScene = () => (
  <div className="flex flex-col items-center gap-12 max-w-4xl w-full h-full justify-center">
    <h3 className="text-2xl font-space font-bold text-white">MAN Technologies</h3>
    <div className="grid grid-cols-2 gap-8 w-full">
      <div className="bg-[#0a1526] rounded-2xl border border-white/10 p-8 flex flex-col gap-6 relative overflow-hidden">
        <div className="text-xs text-amber-400 font-mono uppercase tracking-widest">Dark Fiber Concept</div>
        <div className="flex-1 flex flex-col justify-center gap-4">
           <div className="h-4 w-full bg-gray-800 rounded-full relative overflow-hidden">
              <div className="absolute inset-0 bg-white/5" />
              <motion.div 
                 animate={{ opacity: [0, 1, 0] }}
                 transition={{ duration: 2, repeat: Infinity }}
                 className="absolute inset-0 bg-amber-400/20" 
              />
           </div>
           <p className="text-xs text-gray-400">"Dark fiber" is pre-installed fiber waiting for a company to "light" it with their own equipment.</p>
        </div>
        <Zap className="absolute bottom-4 right-4 w-6 h-6 text-amber-400 animate-pulse" />
      </div>
      
      <div className="space-y-4">
        {[
          { icon: <Zap />, title: "Carrier Ethernet", desc: "Standard Ethernet protocols scaled for city distances." },
          { icon: <Activity />, title: "Metro Fiber Rings", desc: "Self-healing fiber loops surrounding city centers." },
          { icon: <Wifi />, title: "WiMAX / 5G", desc: "Wireless metropolitan access for buildings and mobile users." }
        ].map((tech) => (
          <div key={tech.title} className="flex gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="text-amber-400">{tech.icon}</div>
            <div>
              <div className="text-sm font-bold text-white mb-1">{tech.title}</div>
              <div className="text-xs text-gray-500">{tech.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const WANOverviewScene = () => (
  <div className="flex flex-col items-center gap-12 max-w-4xl w-full h-full justify-center">
    <div className="text-center">
      <h3 className="text-2xl font-space font-bold text-white mb-2">WAN: Wide Area Network</h3>
      <p className="text-red-400 font-mono text-sm">Global • Unlimited Distance • 50-300ms Latency</p>
    </div>
    
    <div className="relative w-full h-80 bg-[#0a1526] rounded-3xl border border-white/10 overflow-hidden flex items-center justify-center">
       <Globe className="w-64 h-64 text-white/5 animate-spin-slow" />
       
       <div className="absolute inset-0 flex items-center justify-between px-20">
          <div className="flex flex-col items-center gap-2">
             <MapPin className="w-6 h-6 text-red-500" />
             <div className="text-[10px] font-mono text-white">Toronto</div>
          </div>
          <div className="flex flex-col items-center gap-2">
             <MapPin className="w-6 h-6 text-red-500" />
             <div className="text-[10px] font-mono text-white">London</div>
          </div>
       </div>
       
       <svg className="absolute inset-0 pointer-events-none">
          <motion.path 
            d="M 220 200 Q 400 100 600 200"
            fill="none"
            stroke="#ef4444"
            strokeWidth="1"
            strokeDasharray="5,5"
            animate={{ strokeDashoffset: [50, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
          />
          {/* Satellite */}
          <motion.circle 
             r="4" fill="#ef4444"
             animate={{ offsetDistance: ["0%", "100%"] }}
             transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          >
             <motion.path 
                id="orbit"
                d="M 100 100 Q 400 -50 700 100"
                fill="none"
                opacity="0"
             />
          </motion.circle>
       </svg>
    </div>
    
    <p className="text-gray-400 text-sm max-w-lg text-center">
      "Connected via undersea fiber, satellites, and microwave links across oceans and continents."
    </p>
  </div>
);

const WANTechScene = () => (
  <div className="flex flex-col items-center gap-8 max-w-4xl w-full h-full justify-center">
    <h3 className="text-2xl font-space font-bold text-white">Enterprise WAN Architecture</h3>
    <div className="grid grid-cols-2 gap-8 w-full">
      <div className="bg-[#0a1526] rounded-2xl border border-white/10 p-6 space-y-6">
        <div className="text-xs text-red-400 font-mono uppercase tracking-widest">Leased Lines vs VPN</div>
        <div className="space-y-4">
           <div className="p-3 bg-red-500/10 rounded-lg border border-red-500/20">
              <div className="text-xs font-bold text-white mb-1">Dedicated Leased Line</div>
              <div className="text-[10px] text-gray-500">Private, guaranteed latency, high cost.</div>
           </div>
           <div className="p-3 bg-white/5 rounded-lg border border-white/20">
              <div className="text-xs font-bold text-white mb-1">Internet VPN</div>
              <div className="text-[10px] text-gray-500">Shared infrastructure, encrypted tunnel, lower cost.</div>
           </div>
        </div>
      </div>
      
      <div className="bg-[#0a1526] rounded-2xl border border-white/10 p-6 space-y-6">
        <div className="text-xs text-cyan-400 font-mono uppercase tracking-widest">SD-WAN Intelligence</div>
        <div className="flex flex-col gap-3">
           {[
             { label: "Video Call", path: "MPLS", color: "#3b82f6" },
             { label: "Large File", path: "Broadband", color: "#22c55e" },
             { label: "Backup", path: "4G LTE", color: "#ef4444" }
           ].map(s => (
             <div key={s.label} className="flex items-center justify-between p-2 bg-white/5 rounded border border-white/5">
                <span className="text-[10px] text-white">{s.label}</span>
                <span className="text-[10px] font-mono" style={{ color: s.color }}>{s.path}</span>
             </div>
           ))}
        </div>
        <p className="text-[10px] text-gray-500 italic">"Intelligent routing selects the best pipe for the traffic."</p>
      </div>
    </div>
  </div>
);

const LatencyRealityScene = () => (
  <div className="flex flex-col items-center gap-12 max-w-4xl w-full h-full justify-center">
    <h3 className="text-2xl font-space font-bold text-white">The Speed of Light Limitation</h3>
    <div className="w-full space-y-12">
      {[
        { route: "Toronto → London", dist: "5,500 km", lat: "~70ms", p: 25 },
        { route: "Toronto → Tokyo", dist: "10,400 km", lat: "~120ms", p: 45 },
        { route: "Toronto → Sydney", dist: "15,500 km", lat: "~200ms", p: 70 }
      ].map(r => (
        <div key={r.route} className="space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white font-bold">{r.route} ({r.dist})</span>
            <span className="text-red-400">{r.lat}</span>
          </div>
          <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden relative">
            <motion.div 
               initial={{ width: 0 }}
               animate={{ width: `${r.p}%` }}
               transition={{ duration: 2 }}
               className="h-full bg-red-500" 
            />
            <motion.div 
               animate={{ x: ["0%", "100%"] }}
               transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
               className="absolute top-0 h-full w-4 bg-white/40 blur-sm"
            />
          </div>
        </div>
      ))}
    </div>
    <p className="text-gray-400 text-sm max-w-lg text-center font-mono">
       Toronto to London theoretical min: <span className="text-white">27ms</span>. <br />
       Real world: <span className="text-white">~70ms</span> due to routing, processing, and fiber paths.
    </p>
  </div>
);

const ComparisonScene = () => (
  <div className="flex flex-col items-center gap-8 max-w-5xl w-full h-full justify-center overflow-auto py-8">
    <h3 className="text-2xl font-space font-bold text-white">Network Comparison Matrix</h3>
    
    <div className="grid grid-cols-1 gap-6 w-full">
      {/* Scale */}
      <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono text-gray-500 uppercase tracking-widest"><Globe className="w-4 h-4" /> Geographic Scale</div>
        <div className="space-y-3">
          <div className="flex items-center gap-4">
             <div className="w-20 text-[10px] text-blue-400 font-mono">LAN</div>
             <div className="h-2 w-12 bg-blue-500 rounded-full" />
             <span className="text-[10px] text-gray-500 italic">Building</span>
          </div>
          <div className="flex items-center gap-4">
             <div className="w-20 text-[10px] text-amber-400 font-mono">MAN</div>
             <div className="h-2 w-32 bg-amber-500 rounded-full" />
             <span className="text-[10px] text-gray-500 italic">City</span>
          </div>
          <div className="flex items-center gap-4">
             <div className="w-20 text-[10px] text-red-400 font-mono">WAN</div>
             <div className="h-2 w-full bg-red-500 rounded-full" />
             <span className="text-[10px] text-gray-500 italic">World</span>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-6">
        {/* Latency */}
        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-gray-500 uppercase tracking-widest"><Clock className="w-4 h-4" /> Latency</div>
          <div className="space-y-4 flex flex-col justify-center">
             <div className="text-xs font-bold text-blue-400">LAN: {"<1ms"}</div>
             <div className="text-xs font-bold text-amber-400">MAN: 5-20ms</div>
             <div className="text-xs font-bold text-red-400">WAN: 50-300ms</div>
          </div>
        </div>
        
        {/* Speed */}
        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-gray-500 uppercase tracking-widest"><Zap className="w-4 h-4" /> Speed</div>
          <div className="space-y-4 flex flex-col justify-center">
             <div className="text-xs font-bold text-blue-400">LAN: 1-100 Gbps</div>
             <div className="text-xs font-bold text-amber-400">MAN: 100M-10G</div>
             <div className="text-xs font-bold text-red-400">WAN: Variable</div>
          </div>
        </div>
        
        {/* Cost */}
        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-gray-500 uppercase tracking-widest"><DollarSign className="w-4 h-4" /> Cost per Mbps</div>
          <div className="space-y-4 flex flex-col justify-center">
             <div className="text-xs font-bold text-blue-400">LAN: Lowest</div>
             <div className="text-xs font-bold text-amber-400">MAN: Medium</div>
             <div className="text-xs font-bold text-red-400">WAN: Highest</div>
          </div>
        </div>
      </div>
    </div>
    
    <div className="bg-cyan-500/10 border border-cyan-500/20 p-6 rounded-xl text-center max-w-2xl">
       <p className="text-white font-mono text-sm leading-relaxed">
          "The fundamental principle: Closer = faster, cheaper, more control. Farther = slower, more expensive, less control."
       </p>
    </div>
  </div>
);

export default NetworkTypesAnim;
