import GlowingCards, { GlowingCard } from "@/components/lightswind/glowing-cards";
import React from "react";

type HeaderCardProps = {
  title: React.ReactNode;
  description: React.ReactNode;
};

export default function HeaderCard({
  title,
  description,
}: HeaderCardProps) {
  return (
    <GlowingCards
      enableGlow
      glowRadius={20}
      glowOpacity={10}
      animationDuration={500}
      gap="3rem"
      responsive
    >
      <GlowingCard
        glowColor="#1DE650"
        className="bg-white/40 p-6 rounded-lg shadow-sm border-2 border-blue-500/40"
      >
        <div>
          <h1 className="text-4xl font-bold text-gray-500 mb-2">
            {title}
          </h1>

          <p className="text-gray-700">
            {description}
          </p>
        </div>
      </GlowingCard>
    </GlowingCards>
  );
}
