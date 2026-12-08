import { useState } from "react";
import { ArrowRight, ArrowLeftRight, Layers, Cpu } from "lucide-react";

const nodes = [
  {
    id: 0,
    title: "AI Vision Node",
    location: "Stationary Base Station",
    role: "Overhead hazard perception & metric localization",
    items: [
      "TP-Link Tapo C200 1080p surveillance stream",
      "PyTorch flame CNN classifier for real-time fire confirmation",
      "Keras life detection for human presence and fallen casualty recognition",
      "ArUco 3D solvePnP projecting pixel coordinates to metric ground coordinates (X, Y)",
    ],
    output: "Publishes target coordinates to MQTT topic ambers/robot/navigation/target",
  },
  {
    id: 1,
    title: "Robot Edge Node",
    location: "Raspberry Pi 4",
    role: "ROS 2 autonomous navigation & hardware actuation",
    items: [
      "ROS 2 Nav2 dynamic path planning and obstacle avoidance",
      "SLAM Toolbox online asynchronous arena mapping",
      "rf2o planar laser odometry eliminating skid-steer wheel slip",
      "Local Mosquitto MQTT broker for offline edge communication",
      "BTS7960 drive H-bridges, 2-DOF pan-tilt servos, and 24V pump relay",
    ],
    output: "Maintains a 0.30 m thermal standoff lock protecting onboard electronics",
  },
  {
    id: 2,
    title: "Operator Command HUD",
    location: "Web Client",
    role: "Low-latency telemetry & manual override",
    items: [
      "Zero-install web interface running in desktop and mobile browsers",
      "MQTT over WebSockets (ws://<PI_IP>:9001/mqtt) on local Wi-Fi",
      "Dual-stream view: overhead surveillance feed + forward robot FPV",
      "Virtual D-Pad driving and hold-to-spray safety interlock",
    ],
    output: "Instant handoff between full Autonomous Mode and Manual Override",
  },
];

const hardwareSpecs = [
  {
    title: "Okdo LD06 TOF LiDAR",
    category: "Sensing",
    spec: "360° scan, 12 m radius, 4500 Hz",
    desc: "Feeds rf2o planar odometry and Nav2 costmaps for obstacle avoidance and live mapping.",
  },
  {
    title: "24V High-Pressure Pump",
    category: "Suppression",
    spec: "Self-priming diaphragm pump",
    desc: "Optically isolated relay triggered through a hold-to-spray interlock for targeted suppression.",
  },
  {
    title: "2-DOF Pan-Tilt Turret",
    category: "Actuation",
    spec: "360° pan, 180° tilt",
    desc: "Dual high-torque servos driven by DMA-backed hardware PWM (pigpio) to eliminate jitter.",
  },
  {
    title: "4-Wheel Skid-Steer Drive",
    category: "Locomotion",
    spec: "4x 12V DC motors (300 RPM)",
    desc: "Two BTS7960 (43A) H-bridges with velocity interpolation stabilized by laser odometry.",
  },
  {
    title: "Raspberry Pi 4 Model B",
    category: "Edge compute",
    spec: "Quad-core ARM Cortex-A72 @ 1.5 GHz",
    desc: "Hosts ROS 2, Nav2, SLAM Toolbox, GPIO drivers, and the local Mosquitto MQTT broker.",
  },
  {
    title: "ArUco Reference Marker",
    category: "Localization",
    spec: "Planar PnP calibration",
    desc: "Enables the overhead vision node to solve Perspective-n-Point geometry in millimeters.",
  },
];

export function PhoenixSystemArchitecture() {
  const [activeView, setActiveView] = useState<"topology" | "hardware">("topology");
  const [selectedNode, setSelectedNode] = useState<number>(1);

  return (
    <div className="rounded border border-white/15 bg-[#12161f] p-5 sm:p-7 text-[#efece6]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#efece6]">
            System architecture
          </h3>
          <p className="mt-1 text-sm text-[#9aa1ae] max-w-[58ch]">
            A distributed 3-node topology connecting off-board AI vision, on-board ROS 2 navigation,
            and human-in-the-loop web control.
          </p>
        </div>

        <div
          role="group"
          aria-label="Architecture detail view"
          className="inline-flex rounded border border-white/15 p-0.5 bg-[#0b0e14] self-start sm:self-auto"
        >
          <button
            type="button"
            aria-pressed={activeView === "topology"}
            onClick={() => setActiveView("topology")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-medium transition-colors ${
              activeView === "topology"
                ? "bg-[#efece6] text-[#0b0d11]"
                : "text-[#9aa1ae] hover:text-[#efece6]"
            }`}
          >
            <Layers size={13} aria-hidden="true" />
            <span>3-Node topology</span>
          </button>
          <button
            type="button"
            aria-pressed={activeView === "hardware"}
            onClick={() => setActiveView("hardware")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-medium transition-colors ${
              activeView === "hardware"
                ? "bg-[#efece6] text-[#0b0d11]"
                : "text-[#9aa1ae] hover:text-[#efece6]"
            }`}
          >
            <Cpu size={13} aria-hidden="true" />
            <span>Hardware BOM</span>
          </button>
        </div>
      </div>

      {activeView === "topology" ? (
        <div className="mt-6 space-y-5">
          {/* Clean data-flow strip */}
          <div className="hidden lg:grid grid-cols-11 gap-2 items-center px-4 py-3 rounded bg-[#0b0e14] border border-white/10 font-mono2 text-xs text-center">
            <div className="col-span-3 text-[#c9a04f]">AI Vision Node (Base Station)</div>
            <div className="col-span-1 flex justify-center text-[#8e95a2]">
              <ArrowRight size={15} aria-hidden="true" />
            </div>
            <div className="col-span-3 text-[#e06b3b]">Robot Edge (ROS 2 + MQTT)</div>
            <div className="col-span-1 flex justify-center text-[#8e95a2]">
              <ArrowLeftRight size={15} aria-hidden="true" />
            </div>
            <div className="col-span-3 text-[#efece6]">Operator Web HUD</div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {nodes.map((node) => {
              const isSelected = selectedNode === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedNode(node.id)}
                  className={`text-left rounded p-5 border transition-colors flex flex-col justify-between ${
                    isSelected
                      ? "bg-[#171c28] border-[#e06b3b]"
                      : "bg-[#0e121a] border-white/10 hover:border-white/25"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono2 text-[11px] text-[#c9a04f]">
                        Node 0{node.id + 1}
                      </span>
                      <span className="font-mono2 text-[11px] text-[#8e95a2]">
                        {node.location}
                      </span>
                    </div>

                    <h4 className="mt-2 font-display text-lg font-bold text-[#efece6]">
                      {node.title}
                    </h4>
                    <p className="mt-1 text-xs text-[#e06b3b]">{node.role}</p>

                    <ul className="mt-4 space-y-2 text-xs text-[#b5bac4]">
                      {node.items.map((item) => (
                        <li
                          key={item}
                          className="leading-relaxed pl-3.5 relative before:content-[''] before:absolute before:left-0 before:top-[0.65em] before:w-1.5 before:h-px before:bg-white/35"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-5 pt-3.5 border-t border-white/10 font-mono2 text-[11px] text-[#8e95a2] leading-relaxed">
                    {node.output}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="mt-6 grid lg:grid-cols-12 gap-6 items-start">
          <figure className="lg:col-span-5 rounded overflow-hidden bg-[#07090d] border border-white/10">
            <img
              src="/Phoenix_Overview.png"
              alt="Phoenix autonomous firefighting robot hardware overview"
              className="w-full h-auto object-cover"
            />
            <figcaption className="px-4 py-2.5 font-mono2 text-[11px] text-[#8e95a2] border-t border-white/10">
              Phoenix physical build — component layout
            </figcaption>
          </figure>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
            {hardwareSpecs.map((c) => (
              <div
                key={c.title}
                className="p-4 rounded bg-[#0e121a] border border-white/10"
              >
                <div className="flex items-center justify-between gap-2 font-mono2 text-[11px]">
                  <span className="text-[#e06b3b] font-medium">{c.title}</span>
                  <span className="text-[#8e95a2]">{c.category}</span>
                </div>
                <p className="mt-1.5 text-xs font-medium text-[#efece6]">{c.spec}</p>
                <p className="mt-1.5 text-xs text-[#9aa1ae] leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
