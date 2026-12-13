import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LAYERS = [
  { id: 7, name: 'APPLICATION',  color: '#3b82f6', short: 'App' },
  { id: 6, name: 'PRESENTATION', color: '#8b5cf6', short: 'Pres' },
  { id: 5, name: 'SESSION',      color: '#06b6d4', short: 'Sess' },
  { id: 4, name: 'TRANSPORT',    color: '#10b981', short: 'Trans' },
  { id: 3, name: 'NETWORK',      color: '#f59e0b', short: 'Net' },
  { id: 2, name: 'DATA LINK',    color: '#f43f5e', short: 'DL' },
  { id: 1, name: 'PHYSICAL',     color: '#6b7280', short: 'Phys' },
];

const STEPS = [
  { layer: 7, side: 'left',  title: 'Layer 7 — Application', subtitle: 'Browser generates HTTP request + DNS lookup', protocols: ['HTTP/HTTPS','FTP','SMTP','IMAP','DNS','SSH','WebSocket','DHCP'], annotation: 'The layer you actually see. HTTP, SMTP, FTP — these are the protocols your applications speak. Before the HTTP request: DNS translates "www.google.com" → 142.250.80.46. Your browser cannot send to a name — it must send to an IP address.' },
  { layer: 6, side: 'left',  title: 'Layer 6 — Presentation', subtitle: 'Encryption (TLS 1.3) + Compression (gzip) + Encoding (UTF-8)', protocols: ['SSL/TLS','gzip','JPEG/PNG','ASCII/UTF-8','MIME'], annotation: 'The translator and security guard. Encrypts (HTTPS = HTTP + TLS), compresses (2,847 bytes → 1,203 bytes), encodes (UTF-8). The padlock in your browser is Layer 6.' },
  { layer: 5, side: 'left',  title: 'Layer 5 — Session', subtitle: 'Three-way handshake: SYN → SYN-ACK → ACK', protocols: ['NetBIOS','RPC','PPTP','SIP','H.245'], annotation: 'The session manager. Opens conversations, maintains them, closes them. Session checkpointing: a 2GB transfer that fails at 1.8GB resumes from last checkpoint, not zero.' },
  { layer: 4, side: 'left',  title: 'Layer 4 — Transport', subtitle: 'Segmentation + TCP headers + ports (54231→443)', protocols: ['TCP','UDP','QUIC','SCTP'], annotation: 'The reliability engineer. Breaks data into segments, numbers them, waits for ACKs, resends if lost. TCP: reliable, ordered. UDP: fast, fire-and-forget. Ports are apartment numbers — IP is the building.' },
  { layer: 3, side: 'left',  title: 'Layer 3 — Network', subtitle: 'IP header added · TTL=64 · Routing table lookup', protocols: ['IPv4','IPv6','ICMP','OSPF','BGP','ARP'], annotation: 'The postal system. Routers read destination IP, check routing table (longest prefix match), forward to next hop. TTL decrements at each router — hits 0, packet dies. BGP connects 70,000+ networks.' },
  { layer: 2, side: 'left',  title: 'Layer 2 — Data Link', subtitle: 'Ethernet frame: MAC header + FCS trailer + ARP', protocols: ['Ethernet','WiFi 802.11','PPP','HDLC'], annotation: 'Local delivery. MAC addresses change at every hop but IP stays end-to-end. ARP broadcasts "who has this IP?" to discover MAC addresses. Switches learn MAC→port; hubs broadcast everything.' },
  { layer: 1, side: 'left',  title: 'Layer 1 — Physical', subtitle: 'Binary → electrical (copper) / light (fiber) / radio (WiFi)', protocols: ['1000BASE-T','1000BASE-LX','802.11ax WiFi6','5G NR','DSL','DOCSIS'], annotation: 'The physics layer. Everything above is software — Layer 1 is reality. Voltage changes on copper. Light pulses in glass. Electromagnetic waves through air. Shannon\'s theorem sets the ceiling.' },
  { layer: 0, side: 'cross', title: 'Signal crosses the physical medium', subtitle: 'Routers hop: TTL 64→63→62→61 · Traceroute', protocols: [], annotation: '14 milliseconds. 5 router hops. Each router reads destination IP, updates TTL, forwards.' },
  { layer: 1, side: 'right', title: 'Layer 1 — Physical (Receiver)', subtitle: 'Electrical/light/radio signal → binary bits', protocols: [], annotation: 'Server\'s NIC receives the signal and converts it back to binary bits — the Frame Check Sequence is verified.' },
  { layer: 2, side: 'right', title: 'Layer 2 — Data Link (Receiver)', subtitle: 'Frame received · FCS verified · MAC stripped', protocols: [], annotation: 'Server\'s switch delivers the frame to the right port. FCS checked — if mismatch, frame dropped silently. MAC header stripped.' },
  { layer: 3, side: 'right', title: 'Layer 3 — Network (Receiver)', subtitle: 'IP header read · destination verified · IP stripped', protocols: [], annotation: 'Server reads destination IP, confirms it matches. IP header removed. TCP segment handed upward.' },
  { layer: 4, side: 'right', title: 'Layer 4 — Transport (Receiver)', subtitle: 'Segments reassembled in order · ACKs sent back', protocols: [], annotation: 'TCP reassembles segments in sequence-number order. Sends ACK for each received segment. Missing segments: retransmit request sent.' },
  { layer: 5, side: 'right', title: 'Layer 5 — Session (Receiver)', subtitle: 'Session ID matched · checkpoint recorded', protocols: [], annotation: 'Session layer matches incoming data to the correct session ID. If a session was interrupted and resumed, the checkpoint prevents restarting from zero.' },
  { layer: 6, side: 'right', title: 'Layer 6 — Presentation (Receiver)', subtitle: 'TLS decrypt · gzip decompress · UTF-8 decode', protocols: [], annotation: 'Presentation layer decrypts with the shared TLS session key, decompresses gzip, and decodes UTF-8 bytes back to human-readable text.' },
  { layer: 7, side: 'right', title: 'Layer 7 — Application (Receiver)', subtitle: 'HTTP request parsed · response begins', protocols: [], annotation: '"GET /search?q=networking HTTP/1.1" — server reads the request, generates the HTML response, and the same 14-step journey begins in reverse.' },
  { layer: -1, side: 'both', title: 'OSI vs TCP/IP Model', subtitle: 'Reference model vs real-world implementation', protocols: [], annotation: 'OSI: 7 layers — theoretical, precise. TCP/IP: 4 layers — practical, what actually runs. Layers 5-6-7 collapse into Application in TCP/IP. The internet runs TCP/IP. Engineers learn OSI.' },
];

// Packet block component
const PacketBlock = ({ label, color, width = 'auto' }) => (
  <motion.div
    initial={{ scaleX: 0, opacity: 0 }}
    animate={{ scaleX: 1, opacity: 1 }}
    transition={{ duration: 0.4, type: 'spring' }}
    className="flex items-center justify-center text-white font-mono text-[9px] font-bold rounded px-1 py-0.5 shrink-0"
    style={{ backgroundColor: color, width, transformOrigin: 'left' }}
  >
    {label}
  </motion.div>
);

// Layer stack column
const LayerStack = ({ activeLayers, highlightLayer, side }) => (
  <div className="flex flex-col w-44 border border-gray-700 rounded-lg overflow-hidden shadow-2xl">
    {LAYERS.map((l) => {
      const isActive = l.id === highlightLayer;
      const isPassed = activeLayers.includes(l.id);
      return (
        <motion.div
          key={l.id}
          animate={{
            backgroundColor: isActive ? l.color : isPassed ? l.color + '44' : '#0a152688',
            boxShadow: isActive ? `0 0 24px ${l.color}99` : 'none',
          }}
          transition={{ duration: 0.4 }}
          className="flex items-center justify-between px-3 py-2 border-b border-gray-800/60 cursor-default select-none"
        >
          <span className={`text-[11px] font-space font-bold transition-colors ${isActive ? 'text-white' : isPassed ? 'text-gray-300' : 'text-gray-600'}`}>
            {l.id}. {l.name}
          </span>
          {isActive && (
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="w-2 h-2 rounded-full bg-white"
            />
          )}
        </motion.div>
      );
    })}
  </div>
);

// DNS sub-animation
const DNSAnim = () => (
  <div className="bg-[#050d1a] border border-[#3b82f6]/40 rounded-lg p-3 mt-2 font-mono text-xs">
    <div className="text-[#3b82f6] mb-1">DNS Resolution</div>
    {['"www.google.com"', '→ DNS Query', '← 142.250.80.46'].map((t, i) => (
      <motion.div key={t} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.6 }} className="text-gray-300">{t}</motion.div>
    ))}
  </div>
);

// TLS sub-animation
const TLSAnim = () => (
  <div className="bg-[#050d1a] border border-[#8b5cf6]/40 rounded-lg p-3 mt-2 font-mono text-xs space-y-1">
    <div className="text-[#8b5cf6] mb-1">Presentation Transforms</div>
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0 }} className="text-green-400">① TLS 1.3 Encrypt: "GET /search…" → "xK9@#mPqR7…" 🔒</motion.div>
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="text-yellow-400">② gzip compress: 2,847 bytes → 1,203 bytes (−58%)</motion.div>
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }} className="text-cyan-400">③ UTF-8 encode: "你好" → 0xE4 0xBD 0xA0 0xE5 0xA5 0xBD</motion.div>
  </div>
);

// Session handshake animation
const SessionAnim = () => (
  <div className="bg-[#050d1a] border border-[#06b6d4]/40 rounded-lg p-3 mt-2 font-mono text-xs space-y-1">
    <div className="text-[#06b6d4] mb-1">Three-Way Handshake</div>
    {[{ t: 0, dir: '→', label: 'SYN', color: '#06b6d4' }, { t: 0.7, dir: '←', label: 'SYN-ACK', color: '#10b981' }, { t: 1.4, dir: '→', label: 'ACK  ✓ Connected', color: '#3b82f6' }].map(({ t, dir, label, color }) => (
      <motion.div key={label} initial={{ opacity: 0, x: dir === '→' ? -20 : 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: t }} className="flex items-center gap-2" style={{ color }}>
        <span>{dir}</span><span>{label}</span>
      </motion.div>
    ))}
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }} className="text-gray-400 text-[10px] mt-1">SESSION_ID: a7f3k2m9p1</motion.div>
  </div>
);

// TCP segmentation animation
const TCPAnim = () => (
  <div className="bg-[#050d1a] border border-[#10b981]/40 rounded-lg p-3 mt-2 font-mono text-xs">
    <div className="text-[#10b981] mb-2">TCP Segmentation + Header</div>
    <div className="flex gap-1 flex-wrap mb-2">
      {[1,2,3,4,5,6].map(i => (
        <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }} className="bg-[#10b981]/20 border border-[#10b981]/40 rounded px-2 py-0.5 text-[#10b981] text-[10px]">SEQ:{i}</motion.div>
      ))}
    </div>
    <div className="grid grid-cols-2 gap-1 text-[10px] text-gray-400">
      <div className="bg-gray-800 rounded p-1">Src Port: <span className="text-white">54231</span></div>
      <div className="bg-gray-800 rounded p-1">Dst Port: <span className="text-white">443</span></div>
      <div className="bg-gray-800 rounded p-1">SEQ#: <span className="text-white">1234567890</span></div>
      <div className="bg-gray-800 rounded p-1">Flags: <span className="text-white">SYN</span></div>
    </div>
    <div className="mt-2 flex gap-4 text-[10px]">
      <div className="text-blue-400">TCP: ACK ✓ reliable</div>
      <div className="text-amber-400">UDP: no ACK ⚡ fast</div>
    </div>
  </div>
);

// IP routing animation
const IPAnim = () => (
  <div className="bg-[#050d1a] border border-[#f59e0b]/40 rounded-lg p-3 mt-2 font-mono text-xs">
    <div className="text-[#f59e0b] mb-2">IP Header + Routing</div>
    <div className="grid grid-cols-2 gap-1 text-[10px] mb-2">
      <div className="bg-gray-800 rounded p-1">Src IP: <span className="text-white">192.168.1.105</span></div>
      <div className="bg-gray-800 rounded p-1">Dst IP: <span className="text-white">142.250.80.46</span></div>
      <div className="bg-gray-800 rounded p-1">TTL: <span className="text-amber-400">64</span></div>
      <div className="bg-gray-800 rounded p-1">Protocol: <span className="text-white">TCP (6)</span></div>
    </div>
    <div className="text-[10px] text-gray-400 mb-1">Routing hops (TTL decrement):</div>
    {['192.168.1.1 →64', '10.0.0.1 →63', '172.16.0.1 →62', '142.250.80.46 ✓'].map((hop, i) => (
      <motion.div key={hop} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.4 }} className="text-[10px] text-gray-300">Hop {i + 1}: {hop}</motion.div>
    ))}
  </div>
);

// Data Link ARP animation
const DLAnim = () => (
  <div className="bg-[#050d1a] border border-[#f43f5e]/40 rounded-lg p-3 mt-2 font-mono text-xs">
    <div className="text-[#f43f5e] mb-2">Ethernet Frame + ARP</div>
    <div className="flex gap-0.5 text-[9px] mb-2 flex-wrap">
      {[{ l: 'DST MAC', c: '#f43f5e' }, { l: 'SRC MAC', c: '#f43f5e90' }, { l: 'IP PACKET', c: '#f59e0b90' }, { l: 'FCS', c: '#6b7280' }].map(({ l, c }) => (
        <motion.div key={l} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.3 }} className="rounded px-1 py-0.5 text-white font-bold" style={{ backgroundColor: c }}>{l}</motion.div>
      ))}
    </div>
    <div className="text-[10px] text-gray-400 mb-1">ARP Broadcast:</div>
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-[10px] text-amber-400">"WHO HAS 192.168.1.1? TELL 192.168.1.105"</motion.div>
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="text-[10px] text-green-400">"192.168.1.1 IS AT aa:bb:cc:dd:ee:ff" ✓</motion.div>
  </div>
);

// Physical layer animation
const PhysAnim = () => {
  const bits = '10101010 11001100 00110011 11110000';
  return (
    <div className="bg-[#050d1a] border border-gray-600/40 rounded-lg p-3 mt-2 font-mono text-xs">
      <div className="text-gray-300 mb-2">Binary → Signal</div>
      <div className="text-green-400 text-[10px] mb-2 tracking-widest">{bits}</div>
      <div className="flex gap-1 mb-2">
        {bits.replace(/ /g, '').split('').map((b, i) => (
          <motion.div key={i} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: i * 0.03 }} className={`w-2 rounded-sm ${b === '1' ? 'bg-green-400 h-5' : 'bg-gray-600 h-1'}`} style={{ transformOrigin: 'bottom' }} />
        ))}
      </div>
      <div className="flex gap-4 text-[10px]">
        <span className="text-blue-400">⚡ Copper: voltage</span>
        <span className="text-purple-400">💡 Fiber: light pulse</span>
        <span className="text-yellow-400">📡 WiFi: radio wave</span>
      </div>
    </div>
  );
};

// OSI vs TCPIP comparison
const OSIvsTCP = () => (
  <div className="flex gap-6 justify-center">
    <div>
      <div className="text-center text-white font-space font-bold text-sm mb-2">OSI Model (7 layers)</div>
      <div className="flex flex-col gap-px">
        {LAYERS.map(l => (
          <div key={l.id} className="px-3 py-1.5 text-white text-xs font-mono rounded" style={{ backgroundColor: l.color + 'aa' }}>{l.id}. {l.name}</div>
        ))}
      </div>
    </div>
    <div className="flex flex-col justify-center gap-1">
      {['↔','↔','↔','↔','↔','↔','↔'].map((a, i) => <div key={i} className="text-gray-500 text-center">{a}</div>)}
    </div>
    <div>
      <div className="text-center text-white font-space font-bold text-sm mb-2">TCP/IP Model (4 layers)</div>
      <div className="flex flex-col gap-px">
        {[{ label: 'Application (5+6+7)', color: '#3b82f6', rows: 3 }, { label: 'Transport (TCP/UDP)', color: '#10b981', rows: 1 }, { label: 'Internet (IP/ICMP)', color: '#f59e0b', rows: 1 }, { label: 'Network Access (1+2)', color: '#f43f5e', rows: 2 }].map(({ label, color, rows }) => (
          <div key={label} className="px-3 text-white text-xs font-mono rounded flex items-center" style={{ backgroundColor: color + 'aa', minHeight: `${rows * 36}px` }}>{label}</div>
        ))}
      </div>
    </div>
  </div>
);

// Traveling packet visual (grows as it descends)
const PacketVisual = ({ stepIdx }) => {
  // Steps 0-6 = sender descending (layers 7→1), step 7 = crossing, 8-14 = receiver ascending (1→7)
  const senderStep = Math.min(stepIdx, 6);
  const blocks = [
    { label: 'HTTP DATA', color: '#3b82f6' },
    { label: 'TLS+ENC', color: '#8b5cf6' },
    { label: 'SESSION', color: '#06b6d4' },
    { label: 'TCP HDR', color: '#10b981' },
    { label: 'IP HDR', color: '#f59e0b' },
    { label: 'FRAME', color: '#f43f5e' },
    { label: '01010110', color: '#6b7280' },
  ];

  const showing = stepIdx <= 7
    ? blocks.slice(0, senderStep + 1)
    : blocks.slice(0, Math.max(0, 15 - stepIdx));

  return (
    <div className="flex flex-col gap-0.5 items-center">
      <div className="text-gray-500 text-[10px] font-mono mb-1">{stepIdx <= 7 ? 'Encapsulation ↓' : 'Decapsulation ↑'}</div>
      <AnimatePresence>
        {showing.map(b => (
          <PacketBlock key={b.label} label={b.label} color={b.color} />
        ))}
      </AnimatePresence>
      {stepIdx === 7 && (
        <motion.div animate={{ x: [0, 40, -40, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="text-[#6b7280] text-lg mt-2">→→→</motion.div>
      )}
    </div>
  );
};

const SubAnim = ({ stepIdx }) => {
  switch (stepIdx) {
    case 0: return <DNSAnim />;
    case 1: return <TLSAnim />;
    case 2: return <SessionAnim />;
    case 3: return <TCPAnim />;
    case 4: return <IPAnim />;
    case 5: return <DLAnim />;
    case 6: return <PhysAnim />;
    case 15: return <OSIvsTCP />;
    default: return null;
  }
};

const OSIModelAnim = ({ currentStep }) => {
  const step = STEPS[currentStep] || STEPS[0];

  // Which layers are "passed" on sender side
  const senderPassedLayers = STEPS.slice(0, Math.min(currentStep + 1, 7)).map(s => s.layer).filter(l => l > 0);
  const receiverPassedLayers = currentStep >= 8 ? STEPS.slice(8, currentStep + 1).map(s => s.layer).filter(l => l > 0) : [];

  const senderHighlight = step.side === 'left' ? step.layer : -1;
  const receiverHighlight = step.side === 'right' ? step.layer : -1;

  return (
    <div className="w-full h-full flex flex-col bg-[#020611] overflow-auto">
      {/* Header */}
      <div className="flex items-center justify-center gap-3 py-3 border-b border-gray-800">
        <span className="text-[#3b82f6] font-space font-bold text-lg">OSI Model — 7 Layers</span>
        <span className="text-gray-500 text-xs font-mono">Step {currentStep + 1}/{STEPS.length}</span>
      </div>

      <div className="flex flex-1 gap-4 p-4 overflow-auto">
        {/* Sender stack */}
        <div className="flex flex-col items-center gap-2 shrink-0">
          <div className="w-12 h-12 bg-[#0a1526] rounded-full border border-gray-700 flex items-center justify-center">
            <span className="text-[10px] text-gray-400 font-mono">CLIENT</span>
          </div>
          <LayerStack activeLayers={senderPassedLayers} highlightLayer={senderHighlight} side="left" />
          <div className="text-gray-600 text-xs font-mono">Sender</div>
        </div>

        {/* Center: packet + annotation */}
        <div className="flex-1 flex flex-col gap-3 min-w-0">
          {/* Packet visual */}
          <div className="bg-[#0a1526] border border-gray-800 rounded-xl p-4 flex justify-center">
            <PacketVisual stepIdx={currentStep} />
          </div>

          {/* Annotation card */}
          <AnimatePresence>
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="bg-[#0a1526] border border-gray-800 rounded-xl p-4"
            >
              <div className="text-[#3b82f6] font-space font-bold text-base mb-1">{step.title}</div>
              <div className="text-gray-400 text-xs font-mono mb-2">{step.subtitle}</div>
              <p className="text-gray-300 text-sm leading-relaxed">{step.annotation}</p>

              {/* Protocols */}
              {step.protocols.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {step.protocols.map((p, i) => (
                    <motion.span key={p} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}
                      className="px-2 py-0.5 bg-[#050d1a] border border-gray-700 rounded text-[11px] text-gray-300 font-mono">{p}</motion.span>
                  ))}
                </div>
              )}

              {/* Sub-animation */}
              <SubAnim stepIdx={currentStep} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Receiver stack */}
        <div className="flex flex-col items-center gap-2 shrink-0">
          <div className="w-12 h-12 bg-[#0a1526] rounded-full border border-gray-700 flex items-center justify-center">
            <span className="text-[10px] text-gray-400 font-mono">SERVER</span>
          </div>
          <LayerStack activeLayers={receiverPassedLayers} highlightLayer={receiverHighlight} side="right" />
          <div className="text-gray-600 text-xs font-mono">Receiver</div>
        </div>
      </div>

      {/* Physical medium bar */}
      <div className="mx-4 mb-4 border border-gray-700 rounded-lg px-4 py-2 flex items-center justify-between bg-[#0a1526]/50">
        <div className="text-gray-600 text-[10px] font-mono">Physical Medium</div>
        <motion.div animate={{ backgroundPosition: ['0% 0%', '100% 0%'] }} transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
          className="flex-1 mx-4 h-1 rounded-full bg-gradient-to-r from-gray-700 via-[#6b7280] to-gray-700" />
        <div className="text-gray-600 text-[10px] font-mono">≈14ms end-to-end</div>
      </div>
    </div>
  );
};

export default OSIModelAnim;
