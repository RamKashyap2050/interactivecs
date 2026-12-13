import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Network, Server, Laptop, Share2, 
  Box, AlertTriangle, CheckCircle, XCircle,
  Activity, Layers, GitBranch, Layout,
  Zap, Shield, Globe, Database, Cpu, Radio, ArrowRight
} from 'lucide-react';

const TopologiesAnim = ({ currentStep }) => {
  const renderScene = () => {
    switch (currentStep) {
      case 0: return <IntroScene />;
      case 1: return <BusOverviewScene />;
      case 2: return <BusCollisionScene />;
      case 3: return <BusFailureScene />;
      case 4: return <RingTokenScene />;
      case 5: return <RingDualScene />;
      case 6: return <StarSwitchScene />;
      case 7: return <StarFailureScene />;
      case 8: return <StarHierarchyScene />;
      case 9: return <MeshScaleScene />;
      case 10: return <MeshInternetScene />;
      case 11: return <TreeSTPScene />;
      case 12: return <HybridRealWorldScene />;
      case 13: return <ComparisonMatrixScene />;
      default: return null;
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
          transition={{ duration: 0.4 }}
          className="absolute inset-0 flex items-center justify-center p-8"
        >
          {renderScene()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

// --- Utilities ---
const SpecTable = ({ rows }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="mt-8 bg-white/5 border border-white/10 rounded-xl overflow-hidden max-w-xl w-full"
  >
    <table className="w-full text-xs font-mono">
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className="border-b border-white/5 last:border-0">
            <td className="p-3 text-gray-500 uppercase tracking-widest bg-white/5 w-1/3">{row.label}</td>
            <td className="p-3 text-white">{row.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </motion.div>
);

// --- Sub-Scene Components ---

const IntroScene = () => {
  const [dots, setDots] = useState([]);
  
  useEffect(() => {
    const newDots = Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10,
    }));
    setDots(newDots);
  }, []);

  return (
    <div className="flex flex-col items-center text-center gap-12 w-full h-full justify-center">
      <div className="relative w-full h-64">
        {dots.map((dot, i) => (
          <motion.div
            key={dot.id}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="absolute w-3 h-3 bg-cyan-400 rounded-full"
            style={{ left: `${dot.x}%`, top: `${dot.y}%` }}
          />
        ))}
        <svg className="absolute inset-0 w-full h-full opacity-20">
          {dots.map((dot, i) => (
            dots.slice(i + 1, i + 3).map((target, j) => (
              <motion.line
                key={`${i}-${j}`}
                x1={`${dot.x}%`} y1={`${dot.y}%`}
                x2={`${target.x}%`} y2={`${target.y}%`}
                stroke="white" strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 1 + i * 0.1 }}
              />
            ))
          ))}
        </svg>
      </div>
      <div className="max-w-xl relative z-10">
        <h3 className="text-3xl font-space font-bold text-white mb-4">Connect these computers.</h3>
        <p className="text-gray-400 font-mono text-sm leading-relaxed">
          The pattern you choose determines performance, cost, and failure resistance.
        </p>
      </div>
    </div>
  );
};

const BusOverviewScene = () => (
  <div className="flex flex-col items-center gap-12 w-full max-w-4xl">
    <h3 className="text-2xl font-space font-bold text-white">Bus Topology Overview</h3>
    <div className="relative w-full h-64 flex items-center justify-center">
      {/* The Bus */}
      <div className="w-full h-1.5 bg-gray-700 rounded-full relative">
        <motion.div 
          animate={{ x: ["0%", "100%", "0%"] }}
          transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
          className="absolute top-0 h-full w-20 bg-gradient-to-r from-transparent via-cyan-400 to-transparent blur-sm"
        />
      </div>
      
      {/* Nodes dropping down */}
      <div className="absolute inset-0 flex justify-between px-12 items-center">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex flex-col items-center gap-2 relative">
             <div className="w-0.5 h-12 bg-gray-600" />
             <motion.div 
               initial={{ y: -50, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ delay: i * 0.3 }}
               className="bg-[#0a1526] p-2 rounded-lg border border-white/10"
             >
                <Laptop className={`w-8 h-8 ${i === 1 ? 'text-cyan-400' : i === 3 ? 'text-amber-400' : 'text-gray-400'}`} />
             </motion.div>
             <div className="text-[8px] font-mono text-gray-500 uppercase">Node {String.fromCharCode(64 + i)}</div>
             
             {/* Data transmission pulse from A to C */}
             {i === 1 && (
               <motion.div 
                 animate={{ scale: [1, 1.5, 1], opacity: [0, 1, 0] }}
                 transition={{ repeat: Infinity, duration: 2 }}
                 className="absolute -top-2 w-4 h-4 bg-cyan-400 rounded-full blur-md"
               />
             )}
          </div>
        ))}
      </div>
    </div>
    
    <div className="bg-white/5 p-6 rounded-xl border border-white/10 max-w-2xl text-center">
      <p className="text-sm text-gray-400 font-mono italic">
        "Node A sends data. Signal travels along ENTIRE bus in both directions. ALL nodes receive it. Node C keeps it; others discard."
      </p>
    </div>
    
    <SpecTable rows={[
      { label: 'Cost', value: 'Very low (one cable)' },
      { label: 'Performance', value: 'Degrades with more nodes' },
      { label: 'Failure mode', value: 'Single break = total failure' },
      { label: 'Real usage', value: 'Early Ethernet (10BASE2/5)' },
      { label: 'Status', value: 'Obsolete' },
    ]} />
  </div>
);

const BusCollisionScene = () => (
  <div className="flex flex-col items-center gap-12 w-full max-w-4xl">
    <h3 className="text-2xl font-space font-bold text-white uppercase tracking-widest">CSMA/CD: Collision Detection</h3>
    <div className="relative w-full h-48 flex items-center justify-center">
      <div className="w-full h-1.5 bg-gray-700 rounded-full" />
      
      {/* Nodes A and D */}
      <div className="absolute inset-0 flex justify-between px-20 items-center">
        <div className="flex flex-col items-center gap-2">
          <Laptop className="w-10 h-10 text-cyan-400" />
          <div className="text-[10px] text-white">Node A</div>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Laptop className="w-10 h-10 text-amber-400" />
          <div className="text-[10px] text-white">Node D</div>
        </div>
      </div>
      
      {/* Collision Pulses */}
      <motion.div 
        animate={{ x: ["-400%", "0%"], opacity: [0, 1, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
        className="absolute w-6 h-6 bg-cyan-400 rounded-full blur-md"
      />
      <motion.div 
        animate={{ x: ["400%", "0%"], opacity: [0, 1, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
        className="absolute w-6 h-6 bg-amber-400 rounded-full blur-md"
      />
      
      {/* Explosion effect */}
      <motion.div 
        animate={{ scale: [0, 2.5, 0], opacity: [0, 1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3, delay: 1.5 }}
        className="absolute w-20 h-20 bg-red-500 rounded-full blur-2xl z-30"
      />
      
      {/* Backoff timers */}
      <div className="absolute top-0 left-20">
         <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 4, delay: 2 }} className="text-xs font-mono text-cyan-400">Backoff: 12ms</motion.div>
      </div>
      <div className="absolute top-0 right-20">
         <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 4, delay: 2.5 }} className="text-xs font-mono text-amber-400">Backoff: 47ms</motion.div>
      </div>
    </div>
    
    <div className="flex flex-col gap-4 text-center max-w-xl">
      <div className="text-red-500 font-bold uppercase text-lg">Collision Detected!</div>
      <p className="text-sm text-gray-400">
        Both nodes transmit, signals meet, and collide. Both nodes back off and retransmit after different random delays.
      </p>
    </div>
  </div>
);

const BusFailureScene = () => (
  <div className="flex flex-col items-center gap-12 w-full max-w-4xl">
    <h3 className="text-2xl font-space font-bold text-white">Failure & Termination</h3>
    <div className="relative w-full h-48 flex items-center justify-center">
      {/* Broken Bus */}
      <div className="w-full h-1.5 flex gap-8">
        <div className="flex-1 h-full bg-red-500/20 relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-8 bg-gray-500 rounded flex items-center justify-center text-[8px] font-bold text-white">50Ω</div>
        </div>
        <div className="w-4 h-full bg-red-500 shadow-[0_0_20px_rgba(239,68,68,0.5)]" />
        <div className="flex-1 h-full bg-red-500/20 relative">
           <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-8 bg-gray-500 rounded flex items-center justify-center text-[8px] font-bold text-white">50Ω</div>
        </div>
      </div>
      
      <div className="absolute inset-0 flex justify-around items-center">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="flex flex-col items-center gap-4 relative">
             <Laptop className="w-12 h-12 text-gray-600" />
             <XCircle className="absolute top-0 right-0 w-6 h-6 text-red-500" />
          </div>
        ))}
      </div>
      
      <motion.div 
        animate={{ opacity: [0, 1] }} 
        className="absolute top-0 bg-red-500/10 border border-red-500 text-red-500 px-4 py-2 rounded-full font-bold text-sm"
      >
        SINGLE CABLE BREAK = TOTAL FAILURE
      </motion.div>
    </div>
    
    <div className="bg-amber-500/10 border border-amber-500/20 p-6 rounded-xl max-w-2xl text-center">
      <div className="text-amber-400 font-bold mb-2 uppercase tracking-widest text-xs">Terminator Resistors</div>
      <p className="text-xs text-gray-400 leading-relaxed">
        Without 50Ω terminators at both ends, signals would reflect back into the cable, causing phantom collisions and data corruption.
      </p>
    </div>
  </div>
);

const RingTokenScene = () => (
  <div className="flex flex-col items-center gap-12 w-full max-w-4xl">
    <h3 className="text-2xl font-space font-bold text-white">Ring Topology: Token Passing</h3>
    <div className="relative w-80 h-80 flex items-center justify-center">
      {/* The Ring */}
      <div className="absolute inset-0 border-4 border-white/10 rounded-full" />
      
      {/* Nodes */}
      {[0, 60, 120, 180, 240, 300].map((angle, i) => (
        <div key={angle} className="absolute inset-0 flex items-center justify-center">
          <div 
            className={`flex flex-col items-center gap-1 p-3 rounded-2xl border ${i === 0 ? 'border-cyan-500 bg-cyan-500/10' : i === 3 ? 'border-amber-500 bg-amber-500/10' : 'border-white/5 bg-[#0a1526]'}`}
            style={{ transform: `rotate(${angle}deg) translateX(158px) rotate(-${angle}deg)` }}
          >
             <Box className="w-6 h-6 text-white" />
             <span className="text-[8px] font-mono text-gray-500">Node {String.fromCharCode(65 + i)}</span>
          </div>
        </div>
      ))}
      
      {/* Token Animation */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 pointer-events-none"
      >
        <motion.div 
           className="absolute top-0 left-1/2 -translate-x-1/2 -mt-6 w-12 h-12 flex items-center justify-center"
        >
          <div className="w-8 h-8 rounded-full border-2 border-cyan-400 shadow-[0_0_15px_#22d3ee] flex items-center justify-center bg-cyan-900/50">
            <Zap className="w-4 h-4 text-cyan-400" />
          </div>
        </motion.div>
      </motion.div>
      
      {/* Data Travel Path */}
      <motion.div 
        animate={{ opacity: [0, 1, 0], scale: [0.8, 1.2, 0.8] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute text-[10px] font-mono text-cyan-400"
      >
        A → B → C → D (Recv)
      </motion.div>
    </div>
    
    <div className="bg-white/5 p-6 rounded-xl border border-white/10 max-w-lg text-center">
      <p className="text-sm text-gray-400">
        "Orderly but fragile. Token passing eliminates collisions — only the node holding the token can transmit. Predictable latency."
      </p>
    </div>
    
    <SpecTable rows={[
      { label: 'Cost', value: 'Moderate' },
      { label: 'Performance', value: 'Predictable (no collisions)' },
      { label: 'Failure mode', value: 'Single failure = Down' },
      { label: 'Real usage', value: 'Token Ring, FDDI, SONET' },
      { label: 'Status', value: 'Replaced by Switched Ethernet' },
    ]} />
  </div>
);

const RingDualScene = () => (
  <div className="flex flex-col items-center gap-12 w-full max-w-4xl">
    <h3 className="text-2xl font-space font-bold text-white">FDDI: Dual-Ring Self-Healing</h3>
    <div className="relative w-80 h-80 flex items-center justify-center">
      {/* Outer Ring */}
      <div className="absolute inset-0 border-4 border-cyan-500/20 rounded-full" />
      {/* Inner Ring */}
      <div className="absolute inset-8 border-4 border-purple-500/20 rounded-full" />
      
      {/* Nodes */}
      {[0, 60, 120, 180, 240, 300].map((angle, i) => (
        <div key={angle} className="absolute inset-0 flex items-center justify-center">
          {i === 3 ? (
            <div 
              className="flex flex-col items-center gap-1 p-3 rounded-2xl border-2 border-red-500 bg-red-500/20"
              style={{ transform: `rotate(${angle}deg) translateX(158px) rotate(-${angle}deg)` }}
            >
               <AlertTriangle className="w-6 h-6 text-red-500" />
               <span className="text-[8px] font-mono text-red-500">FAULT</span>
            </div>
          ) : (
            <div 
              className="flex flex-col items-center gap-1 p-3 rounded-2xl border border-white/10 bg-[#0a1526]"
              style={{ transform: `rotate(${angle}deg) translateX(158px) rotate(-${angle}deg)` }}
            >
               <Box className="w-6 h-6 text-gray-400" />
            </div>
          )}
        </div>
      ))}
      
      {/* Wrap-around paths */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <motion.path 
           d="M 280 160 Q 300 160 300 140" fill="none" stroke="#ef4444" strokeWidth="3" strokeDasharray="5,5"
           animate={{ strokeDashoffset: [20, 0] }} transition={{ repeat: Infinity, duration: 1 }}
           className="translate-x-[-120px] translate-y-[20px] rotate-[180deg] origin-center"
        />
      </svg>
      
      <motion.div 
        animate={{ opacity: [0, 1] }}
        className="absolute bottom-0 text-xs font-mono text-cyan-400 bg-cyan-900/30 px-3 py-1 rounded-full border border-cyan-500/50"
      >
        RECOVERY: SECONDARY RING ACTIVATED
      </motion.div>
    </div>
    
    <div className="bg-purple-500/10 border border-purple-500/20 p-6 rounded-xl max-w-2xl text-center">
      <div className="text-purple-400 font-bold mb-2 uppercase tracking-widest text-xs">Self-Healing Animation</div>
      <p className="text-xs text-gray-400 leading-relaxed">
        FDDI uses two counter-rotating rings. When a node fails, the network "wraps" the two rings together at the failure points, keeping all other nodes connected.
      </p>
    </div>
  </div>
);

const StarSwitchScene = () => (
  <div className="flex flex-col items-center gap-12 w-full max-w-4xl">
    <h3 className="text-2xl font-space font-bold text-white">Star Topology: Switch vs Hub</h3>
    <div className="grid grid-cols-2 gap-12 w-full">
      {/* Hub (Broadcast) */}
      <div className="bg-[#0a1526] p-8 rounded-3xl border border-white/10 flex flex-col items-center gap-8 relative">
        <div className="text-xs text-gray-500 font-mono uppercase tracking-widest">Hub (Dumb)</div>
        <div className="relative w-40 h-40 flex items-center justify-center">
          <div className="w-12 h-12 bg-gray-700 rounded border border-white/20 z-10 flex items-center justify-center"><Layers className="w-6 h-6 text-gray-400" /></div>
          {[0, 90, 180, 270].map(a => (
            <div key={a} className="absolute inset-0 flex items-center justify-center">
               <motion.div 
                 animate={{ opacity: [0, 1, 0], scaleX: [0, 1] }}
                 transition={{ repeat: Infinity, duration: 2 }}
                 className="w-16 h-0.5 bg-amber-400 origin-left" style={{ transform: `rotate(${a}deg) translateX(24px)` }}
               />
               <div style={{ transform: `rotate(${a}deg) translateX(50px)` }}><Laptop className="w-6 h-6 text-gray-600" /></div>
            </div>
          ))}
        </div>
        <div className="text-[10px] text-amber-400 font-mono text-center">BROADCASTS TO ALL PORTS</div>
      </div>
      
      {/* Switch (Unicast) */}
      <div className="bg-[#0a1526] p-8 rounded-3xl border border-blue-500/20 flex flex-col items-center gap-8 relative">
        <div className="text-xs text-blue-400 font-mono uppercase tracking-widest">Switch (Intelligent)</div>
        <div className="relative w-40 h-40 flex items-center justify-center">
          <div className="w-12 h-12 bg-blue-900/20 border border-blue-500 rounded z-10 flex items-center justify-center shadow-[0_0_20px_#3b82f644]"><Share2 className="w-6 h-6 text-blue-400" /></div>
          {[0, 90, 180, 270].map(a => (
            <div key={a} className="absolute inset-0 flex items-center justify-center">
               {a === 0 && (
                 <motion.div 
                   animate={{ opacity: [0, 1, 0], scaleX: [0, 1] }}
                   transition={{ repeat: Infinity, duration: 2 }}
                   className="w-16 h-0.5 bg-blue-400 origin-left" style={{ transform: `rotate(${a}deg) translateX(24px)` }}
                 />
               )}
               <div style={{ transform: `rotate(${a}deg) translateX(50px)` }}><Laptop className={`w-6 h-6 ${a === 0 ? 'text-blue-400' : 'text-gray-600'}`} /></div>
            </div>
          ))}
        </div>
        <div className="text-[10px] text-blue-400 font-mono text-center">FORWARDS ONLY TO DESTINATION</div>
      </div>
    </div>
    
    <div className="bg-white/5 p-6 rounded-xl border border-white/10 max-w-2xl text-center">
      <p className="text-sm text-gray-400">
        "Hub = broadcast to everyone (wasteful, insecure). Switch = learned MAC table (efficient, secure). Same physical star pattern, different logical behavior."
      </p>
    </div>
  </div>
);

const StarFailureScene = () => (
  <div className="flex flex-col items-center gap-12 w-full max-w-4xl">
    <h3 className="text-2xl font-space font-bold text-white">Failure Scenarios in Star</h3>
    <div className="grid grid-cols-2 gap-12 w-full">
      {/* Node Failure */}
      <div className="bg-white/5 p-8 rounded-3xl border border-white/10 flex flex-col items-center gap-8">
        <div className="text-xs text-gray-500 font-mono uppercase tracking-widest">Node Failure</div>
        <div className="relative w-40 h-40 flex items-center justify-center">
          <div className="w-12 h-12 bg-blue-900/20 border border-blue-500 rounded flex items-center justify-center"><Share2 className="w-6 h-6 text-blue-400" /></div>
          {[0, 90, 180, 270].map(a => (
            <div key={a} className="absolute inset-0 flex items-center justify-center">
               <div style={{ transform: `rotate(${a}deg) translateX(50px)` }}>
                  {a === 90 ? <AlertTriangle className="w-6 h-6 text-red-500" /> : <Laptop className="w-6 h-6 text-green-500" />}
               </div>
            </div>
          ))}
        </div>
        <div className="text-[10px] text-green-500 font-mono text-center">REST OF NETWORK UNAFFECTED</div>
      </div>
      
      {/* Switch Failure */}
      <div className="bg-white/5 p-8 rounded-3xl border border-white/10 flex flex-col items-center gap-8">
        <div className="text-xs text-gray-500 font-mono uppercase tracking-widest">Switch Failure</div>
        <div className="relative w-40 h-40 flex items-center justify-center">
          <motion.div 
            animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 0.2 }}
            className="w-12 h-12 bg-red-900/20 border border-red-500 rounded flex items-center justify-center"
          >
             <XCircle className="w-6 h-6 text-red-500" />
          </motion.div>
          {[0, 90, 180, 270].map(a => (
            <div key={a} className="absolute inset-0 flex items-center justify-center">
               <div style={{ transform: `rotate(${a}deg) translateX(50px)` }}><Laptop className="w-6 h-6 text-red-500 opacity-50" /></div>
            </div>
          ))}
        </div>
        <div className="text-[10px] text-red-500 font-mono text-center uppercase font-bold">TOTAL NETWORK DOWN</div>
      </div>
    </div>
    
    <SpecTable rows={[
      { label: 'Cost', value: 'Moderate (switch required)' },
      { label: 'Performance', value: 'Excellent (dedicated paths)' },
      { label: 'Failure mode', value: 'Switch = single point of failure' },
      { label: 'Real usage', value: 'ALL modern LANs' },
      { label: 'Status', value: 'Dominant Topology' },
    ]} />
  </div>
);

const StarHierarchyScene = () => (
  <div className="flex flex-col items-center gap-8 w-full max-w-4xl h-full justify-center">
    <h3 className="text-2xl font-space font-bold text-white">Hierarchical Star (Enterprise)</h3>
    <div className="relative w-full flex-1 flex flex-col items-center justify-between py-12">
       {/* Core Layer */}
       <div className="flex gap-16 relative z-10">
          {[1, 2].map(i => (
            <div key={i} className="flex flex-col items-center gap-2 p-4 bg-red-500/10 border-2 border-red-500 rounded-2xl">
               <Database className="w-12 h-12 text-red-400" />
               <span className="text-[10px] font-mono text-red-400 uppercase font-bold">Core Switch</span>
            </div>
          ))}
       </div>
       
       {/* Distribution Layer */}
       <div className="flex gap-12 relative z-10">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex flex-col items-center gap-2 p-3 bg-blue-500/10 border-2 border-blue-500 rounded-xl">
               <Layers className="w-8 h-8 text-blue-400" />
               <span className="text-[8px] font-mono text-blue-400 uppercase">Distribution</span>
            </div>
          ))}
       </div>
       
       {/* Access Layer */}
       <div className="flex gap-8 relative z-10">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="flex flex-col items-center gap-1 p-2 bg-white/5 border border-white/20 rounded-lg">
               <Share2 className="w-4 h-4 text-gray-400" />
               <span className="text-[6px] font-mono text-gray-500">Access</span>
            </div>
          ))}
       </div>
       
       {/* Connection Lines (High Density) */}
       <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none">
          <path d="M 500 100 L 250 250 M 500 100 L 500 250 M 500 100 L 750 250" stroke="white" strokeWidth="2" />
          <path d="M 250 280 L 100 450 M 250 280 L 200 450 M 500 280 L 400 450 M 500 280 L 600 450" stroke="white" strokeWidth="1" />
       </svg>
    </div>
    <p className="text-xs text-gray-500 max-w-lg text-center">
      "Core → Distribution → Access. This cascaded star pattern allows enterprise networks to scale to thousands of devices while maintaining control."
    </p>
  </div>
);

const MeshScaleScene = () => (
  <div className="flex flex-col items-center gap-12 w-full max-w-4xl h-full justify-center">
    <h3 className="text-2xl font-space font-bold text-white">Full vs Partial Mesh</h3>
    <div className="grid grid-cols-2 gap-12 w-full h-80">
      {/* Partial Mesh */}
      <div className="bg-[#0a1526] p-8 rounded-3xl border border-white/10 flex flex-col items-center justify-center gap-4 relative">
        <div className="text-xs text-gray-500 font-mono uppercase tracking-widest absolute top-6">Partial Mesh</div>
        <div className="relative w-48 h-48">
          {[0, 72, 144, 216, 288].map((a, i) => (
             <div key={a} className="absolute inset-0 flex items-center justify-center">
                <div style={{ transform: `rotate(${a}deg) translateX(80px)` }} className="w-8 h-8 bg-gray-800 border border-white/20 rounded-lg flex items-center justify-center"><Server className="w-4 h-4 text-gray-400" /></div>
             </div>
          ))}
          <svg className="absolute inset-0 w-full h-full opacity-30">
            <line x1="50%" y1="20%" x2="50%" y2="80%" stroke="white" />
            <line x1="20%" y1="40%" x2="80%" y2="40%" stroke="white" />
            <line x1="20%" y1="40%" x2="50%" y2="80%" stroke="white" />
          </svg>
        </div>
        <div className="text-[10px] text-gray-500">Engineering Compromise</div>
      </div>
      
      {/* Full Mesh */}
      <div className="bg-[#0a1526] p-8 rounded-3xl border border-cyan-500/20 flex flex-col items-center justify-center gap-4 relative">
        <div className="text-xs text-cyan-400 font-mono uppercase tracking-widest absolute top-6">Full Mesh</div>
        <div className="relative w-48 h-48">
           <svg className="absolute inset-0 w-full h-full opacity-40">
             {[0, 72, 144, 216, 288].map((a1, i) => (
                [0, 72, 144, 216, 288].map((a2, j) => {
                  if (i >= j) return null;
                  const x1 = 96 + 80 * Math.cos(a1 * Math.PI / 180);
                  const y1 = 96 + 80 * Math.sin(a1 * Math.PI / 180);
                  const x2 = 96 + 80 * Math.cos(a2 * Math.PI / 180);
                  const y2 = 96 + 80 * Math.sin(a2 * Math.PI / 180);
                  return <motion.line key={`${i}-${j}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#22d3ee" strokeWidth="1" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />;
                })
             ))}
           </svg>
           {[0, 72, 144, 216, 288].map((a, i) => (
             <div key={a} className="absolute inset-0 flex items-center justify-center">
                <div style={{ transform: `rotate(${a}deg) translateX(80px)` }} className="w-8 h-8 bg-cyan-900 border-2 border-cyan-400 rounded-lg flex items-center justify-center shadow-[0_0_10px_#22d3ee44]"><Server className="w-4 h-4 text-cyan-400" /></div>
             </div>
          ))}
        </div>
        <div className="text-[10px] text-cyan-400 font-mono">n(n-1)/2 connections</div>
      </div>
    </div>
    
    <div className="w-full max-w-xl bg-white/5 p-6 rounded-2xl border border-white/10 flex justify-between items-center px-12">
       <div className="text-center">
          <div className="text-3xl font-bold text-white">45</div>
          <div className="text-[8px] font-mono text-gray-500 uppercase">Lines (10 nodes)</div>
       </div>
       <ArrowRight className="text-gray-700" />
       <div className="text-center">
          <div className="text-3xl font-bold text-red-500">499,500</div>
          <div className="text-[8px] font-mono text-red-400 uppercase">Lines (1000 nodes)</div>
       </div>
       <div className="text-right max-w-[150px]">
          <div className="text-[10px] text-red-400 font-mono">"Full mesh does not scale."</div>
       </div>
    </div>
  </div>
);

const MeshInternetScene = () => (
  <div className="flex flex-col items-center gap-12 w-full max-w-4xl h-full justify-center">
    <h3 className="text-2xl font-space font-bold text-white">The Internet as a Mesh</h3>
    <div className="relative w-full h-80 bg-[#0a1526] rounded-3xl border border-white/10 overflow-hidden flex items-center justify-center p-8">
       <Globe className="absolute w-[500px] h-[500px] text-white/5" />
       
       <div className="relative z-10 w-full h-full flex items-center justify-center">
          {/* AS Nodes */}
          {[1, 2, 3, 4, 5, 6, 7].map(i => (
            <motion.div 
              key={i}
              className={`absolute p-4 border-2 rounded-2xl flex flex-col items-center gap-2 ${i === 3 || i === 5 ? 'border-red-500/50 bg-red-900/10' : 'border-cyan-500/50 bg-cyan-900/10'}`}
              style={{ left: `${15 + (i * 12)}%`, top: `${20 + (i % 2 * 40)}%` }}
            >
               <Database className={`w-8 h-8 ${i === 3 || i === 5 ? 'text-red-500' : 'text-cyan-400'}`} />
               <span className="text-[8px] font-mono text-white opacity-50">AS {i * 100}</span>
               {(i === 3 || i === 5) && <XCircle className="absolute -top-2 -right-2 w-6 h-6 text-red-500" />}
            </motion.div>
          ))}
          
          {/* Rerouting lines */}
          <svg className="absolute inset-0 w-full h-full">
            <motion.path 
               d="M 150 150 L 300 350 L 500 150 L 700 350" fill="none" stroke="#22d3ee" strokeWidth="2" strokeDasharray="10,10"
               animate={{ strokeDashoffset: [100, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            />
          </svg>
       </div>
       
       <div className="absolute top-4 right-4 bg-cyan-500/10 border border-cyan-500/50 px-4 py-2 rounded-full text-[10px] font-mono text-cyan-400">
          BGP REROUTING: ACTIVE
       </div>
    </div>
    
    <div className="bg-cyan-500/10 border border-cyan-500/20 p-6 rounded-2xl w-full text-center max-w-2xl">
      <p className="text-sm text-white font-mono leading-relaxed">
        "The internet survived being designed to survive nuclear war because it is a mesh. Cut one cable, and traffic finds another path automatically."
      </p>
    </div>
  </div>
);

const TreeSTPScene = () => (
  <div className="flex flex-col items-center gap-12 w-full max-w-4xl h-full justify-center">
    <h3 className="text-2xl font-space font-bold text-white uppercase tracking-widest">STP: Spanning Tree Protocol</h3>
    <div className="relative w-full h-80 flex items-center justify-center">
       {/* 3-Tier Hierarchy */}
       <div className="flex flex-col items-center gap-16 w-full">
          {/* Core */}
          <div className="p-4 bg-red-900/20 border-2 border-red-500 rounded-xl relative z-10">
             <Cpu className="w-10 h-10 text-red-500" />
             <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[8px] font-mono text-red-500 uppercase">Core</div>
          </div>
          
          {/* Dist */}
          <div className="flex gap-40 relative z-10">
             {[1, 2].map(i => (
               <div key={i} className="p-3 bg-blue-900/20 border-2 border-blue-500 rounded-xl relative">
                  <Layers className="w-8 h-8 text-blue-500" />
                  <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[8px] font-mono text-blue-500 uppercase">Distribution</div>
                  
                  {/* Loop Line to other dist */}
                  {i === 1 && (
                    <div className="absolute left-full top-1/2 w-40 h-px border-b border-dashed border-red-500/50 flex items-center justify-center">
                       <Shield className="w-4 h-4 text-red-500 bg-[#050d1a]" />
                       <span className="absolute -top-4 text-[6px] text-red-500 uppercase font-bold">STP Blocked</span>
                    </div>
                  )}
               </div>
             ))}
          </div>
       </div>
       
       <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none">
          <path d="M 500 100 L 300 250 M 500 100 L 700 250" stroke="white" strokeWidth="2" />
       </svg>
       
       {/* Broadcast storm visualization */}
       <motion.div 
         animate={{ scale: [1, 1.1, 1], opacity: [0, 0.5, 0] }}
         transition={{ repeat: Infinity, duration: 1 }}
         className="absolute w-64 h-64 border-4 border-red-500/20 rounded-full blur-xl"
       />
    </div>
    
    <div className="grid grid-cols-2 gap-4 w-full">
       <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl text-center">
          <div className="text-red-500 font-bold text-xs uppercase mb-1">Broadcast Storm</div>
          <p className="text-[10px] text-gray-500">Without STP, a single frame can loop endlessly, saturating the network in seconds.</p>
       </div>
       <div className="bg-green-500/10 border border-green-500/20 p-4 rounded-xl text-center">
          <div className="text-green-500 font-bold text-xs uppercase mb-1">STP Loop Prevention</div>
          <p className="text-[10px] text-gray-500">STP blocks redundant ports to create a single loop-free path. Failover is automatic if a link breaks.</p>
       </div>
    </div>
  </div>
);

const HybridRealWorldScene = () => (
  <div className="flex flex-col items-center gap-12 w-full max-w-5xl h-full justify-center">
    <h3 className="text-2xl font-space font-bold text-white">Hybrid Topology: The Real World</h3>
    <div className="relative w-full h-[400px] bg-[#0a1526] rounded-3xl border border-white/10 p-12 overflow-hidden">
       {/* Complex Hybrid Diagram */}
       <div className="grid grid-cols-3 gap-8 h-full">
          {/* Branch Office Star */}
          <div className="border border-blue-500/20 rounded-2xl p-4 flex flex-col items-center gap-4 bg-blue-900/5">
             <div className="text-[10px] font-mono text-blue-400 mb-2">BRANCH OFFICE (STAR)</div>
             <div className="relative w-24 h-24 flex items-center justify-center">
                <div className="w-8 h-8 bg-blue-500/20 border border-blue-500 rounded flex items-center justify-center"><Share2 className="w-4 h-4 text-blue-400" /></div>
                {[0, 120, 240].map(a => (
                  <div key={a} className="absolute" style={{ transform: `rotate(${a}deg) translateX(40px)` }}><Laptop className="w-4 h-4 text-gray-700" /></div>
                ))}
             </div>
          </div>
          
          {/* WAN MESH */}
          <div className="flex flex-col items-center justify-center gap-4 relative">
             <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 4, repeat: Infinity }}>
                <Globe className="w-20 h-20 text-cyan-400/20" />
             </motion.div>
             <div className="text-[10px] font-mono text-cyan-400 bg-cyan-900/30 px-3 py-1 rounded-full border border-cyan-500/50">WAN (PARTIAL MESH)</div>
             {/* Dynamic lines */}
             <svg className="absolute inset-0 w-full h-full opacity-20">
                <line x1="0%" y1="50%" x2="40%" y2="50%" stroke="white" strokeWidth="2" />
                <line x1="60%" y1="50%" x2="100%" y2="50%" stroke="white" strokeWidth="2" />
             </svg>
          </div>
          
          {/* HQ Tree */}
          <div className="border border-red-500/20 rounded-2xl p-4 flex flex-col items-center gap-4 bg-red-900/5">
             <div className="text-[10px] font-mono text-red-400 mb-2">HQ (HIERARCHICAL TREE)</div>
             <div className="flex flex-col items-center gap-4 scale-75">
                <Database className="w-8 h-8 text-red-500" />
                <div className="flex gap-8">
                   <Layers className="w-6 h-6 text-red-400" />
                   <Layers className="w-6 h-6 text-red-400" />
                </div>
                <div className="flex gap-4">
                   <div className="w-4 h-4 bg-gray-800 rounded" />
                   <div className="w-4 h-4 bg-gray-800 rounded" />
                   <div className="w-4 h-4 bg-gray-800 rounded" />
                </div>
             </div>
          </div>
       </div>
       
       {/* Legacy Bus Segment */}
       <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-4 opacity-50 grayscale">
          <div className="w-40 h-0.5 bg-gray-500" />
          <span className="text-[8px] font-mono text-gray-500">LEGACY BUS SEGMENT</span>
       </div>
    </div>
    
    <div className="bg-white/5 p-6 rounded-2xl border border-white/10 text-center max-w-3xl">
      <p className="text-xs text-gray-400 leading-relaxed">
        "Every real network is a hybrid. Real networks combine topologies based on cost, performance, and redundancy requirements for each segment. Building blocks working in concert."
      </p>
    </div>
  </div>
);

const ComparisonMatrixScene = () => (
  <div className="flex flex-col items-center gap-4 w-full max-w-5xl h-full justify-center overflow-auto py-8">
    <h3 className="text-2xl font-space font-bold text-white mb-4 uppercase tracking-widest">Final Topology Comparison</h3>
    
    <div className="grid grid-cols-5 gap-4 w-full">
      {[
        { name: "BUS", cost: "Very Low", fault: "Total", scale: "Poor", status: "Obsolete", color: "gray" },
        { name: "RING", cost: "Moderate", fault: "High", scale: "Moderate", status: "Legacy", color: "purple" },
        { name: "STAR", cost: "Moderate", fault: "Isolated", scale: "Good", status: "Standard", color: "blue" },
        { name: "MESH", cost: "High", fault: "Zero", scale: "Variable", status: "Backbone", color: "cyan" },
        { name: "TREE", cost: "Moderate", fault: "Subtree", scale: "Excellent", status: "Enterprise", color: "red" }
      ].map((t, i) => (
        <motion.div 
          key={t.name}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.1 }}
          className="bg-[#0a1526] p-6 rounded-2xl border border-white/10 flex flex-col items-center gap-6 group hover:border-white/20 transition-all"
        >
          <div className="text-xl font-space font-bold text-white">{t.name}</div>
          <div className="w-full space-y-4">
            <div className="flex flex-col gap-1">
              <span className="text-[8px] text-gray-500 uppercase font-mono">Cost</span>
              <span className="text-xs text-white">{t.cost}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[8px] text-gray-500 uppercase font-mono">Failure</span>
              <span className="text-xs text-white">{t.fault}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[8px] text-gray-500 uppercase font-mono">Scale</span>
              <span className="text-xs text-white">{t.scale}</span>
            </div>
          </div>
          <div className={`mt-auto text-[8px] font-bold text-white px-3 py-1 rounded-full uppercase tracking-widest`} style={{ backgroundColor: `var(--color-${t.color}-500, #3b82f6)` }}>{t.status}</div>
        </motion.div>
      ))}
    </div>
    
    <div className="mt-8 bg-cyan-500/10 border border-cyan-500/20 p-6 rounded-xl text-center max-w-2xl">
       <p className="text-white font-mono text-sm leading-relaxed">
          "Topologies are the DNA of networking. Choosing the right pattern is the first and most critical decision in network design."
       </p>
    </div>
  </div>
);

export default TopologiesAnim;
