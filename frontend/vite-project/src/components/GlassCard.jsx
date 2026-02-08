import { getRandomGradient } from "../utils/gradients";

export default function GlassCard({ text }) {
  return (
    <div
      className="glass-card"
      style={{ background: getRandomGradient() }}
    >
      {text}
    </div>
  );
}
