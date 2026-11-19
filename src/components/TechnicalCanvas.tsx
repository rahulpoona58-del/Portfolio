"use client";

import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  radius: number;
  label?: string;
  type: "core" | "data" | "tensor" | "io";
  color: string;
}

interface Packet {
  sourceIndex: number;
  targetIndex: number;
  progress: number;
  speed: number;
  color: string;
}

export default function TechnicalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    const mouse = {
      x: -1000,
      y: -1000,
      radius: 140,
    };

    let nodes: Node[] = [];
    let packets: Packet[] = [];
    const connections: [number, number][] = [];

    const labels = ["TENSOR", "PIPELINE", "API", "GRAPH", "MODEL", "STREAM", "CLUSTER", "QUERY"];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.parentElement?.clientHeight || window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);
      init();
    };

    const init = () => {
      nodes = [];
      packets = [];
      connections.length = 0;

      // Adjust node count based on screen size
      const count = width < 768 ? 20 : 36;
      const margin = 50;

      // Create nodes in structured technical topology
      for (let i = 0; i < count; i++) {
        const x = margin + Math.random() * (width - margin * 2);
        const y = margin + Math.random() * (height - margin * 2);
        const isLabeled = i % 4 === 0;
        const isAccent = Math.random() > 0.6;
        const isViolet = isAccent && Math.random() > 0.5;

        nodes.push({
          x,
          y,
          originX: x,
          originY: y,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          radius: isLabeled ? 3.5 : Math.random() * 2 + 1.5,
          label: isLabeled ? labels[i % labels.length] : undefined,
          type: isLabeled ? "core" : isAccent ? "tensor" : "data",
          color: isViolet
            ? "rgba(129, 140, 248, 0.7)"
            : isAccent
            ? "rgba(56, 189, 248, 0.7)"
            : "rgba(255, 255, 255, 0.35)",
        });
      }

      // Build static connections between neighbors
      const maxDistance = width < 768 ? 120 : 160;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            connections.push([i, j]);
          }
        }
      }

      // Initialize technical signal packets travelling across connections
      const packetCount = Math.min(connections.length, 12);
      for (let k = 0; k < packetCount; k++) {
        const connIndex = Math.floor(Math.random() * connections.length);
        const [source, target] = connections[connIndex] || [0, 1];
        packets.push({
          sourceIndex: source,
          targetIndex: target,
          progress: Math.random(),
          speed: 0.004 + Math.random() * 0.006,
          color: Math.random() > 0.5 ? "rgba(56, 189, 248, 0.85)" : "rgba(129, 140, 248, 0.85)",
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    resize();

    // Main animation loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle coordinate marks
      ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
      ctx.lineWidth = 1;

      // Update and draw nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        // Drift motion
        n.originX += n.vx;
        n.originY += n.vy;

        // Bounce within bounding area
        if (n.originX < 30 || n.originX > width - 30) n.vx = -n.vx;
        if (n.originY < 30 || n.originY > height - 30) n.vy = -n.vy;

        // Mouse reaction (subtle spring repulsion)
        const dx = mouse.x - n.originX;
        const dy = mouse.y - n.originY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          n.x = n.originX - Math.cos(angle) * force * 24;
          n.y = n.originY - Math.sin(angle) * force * 24;
        } else {
          n.x += (n.originX - n.x) * 0.1;
          n.y += (n.originY - n.y) * 0.1;
        }

        // Draw node
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.fill();

        // Core node subtle ring
        if (n.type === "core") {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius + 4, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(56, 189, 248, 0.25)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Micro technical label
        if (n.label) {
          ctx.font = "9px var(--font-jetbrains-mono), monospace";
          ctx.fillStyle = "rgba(161, 161, 170, 0.55)";
          ctx.fillText(n.label, n.x + 8, n.y + 3);
        }
      }

      // Draw connections
      ctx.lineWidth = 0.75;
      for (let k = 0; k < connections.length; k++) {
        const [i, j] = connections[k];
        const n1 = nodes[i];
        const n2 = nodes[j];
        if (!n1 || !n2) continue;

        const dx = n1.x - n2.x;
        const dy = n1.y - n2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        const maxDist = width < 768 ? 120 : 160;
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.18;
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          ctx.lineTo(n2.x, n2.y);
          ctx.stroke();
        }
      }

      // Draw and update signal packets
      for (let p = 0; p < packets.length; p++) {
        const packet = packets[p];
        const source = nodes[packet.sourceIndex];
        const target = nodes[packet.targetIndex];

        if (source && target) {
          packet.progress += packet.speed;

          if (packet.progress >= 1) {
            packet.progress = 0;
            // Switch to a new random connection
            const newConn = connections[Math.floor(Math.random() * connections.length)];
            if (newConn) {
              packet.sourceIndex = newConn[0];
              packet.targetIndex = newConn[1];
            }
          }

          const px = source.x + (target.x - source.x) * packet.progress;
          const py = source.y + (target.y - source.y) * packet.progress;

          ctx.beginPath();
          ctx.arc(px, py, 1.8, 0, Math.PI * 2);
          ctx.fillStyle = packet.color;
          ctx.shadowBlur = 6;
          ctx.shadowColor = packet.color;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none select-none z-0 opacity-80"
      aria-hidden="true"
    />
  );
}
