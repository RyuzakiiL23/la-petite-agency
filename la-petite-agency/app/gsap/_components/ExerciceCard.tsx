"use client";

import GlowingCards, {
  GlowingCard,
} from "@/components/lightswind/glowing-cards";
import { Dumbbell, Link2, FileText, AlertCircle } from "lucide-react";
import React from "react";

export default function ExerciceCard({
  exercice,
  link,
  notes,
  important,
}: {
  exercice: string;
  link: string;
  notes: string;
  important: string;
}) {
  return (
    <div className="">
      <GlowingCards
        className="w-[770px]"
        enableGlow={true}
        glowRadius={40}
        glowOpacity={10}
        animationDuration={500}
        gap="3rem"
        responsive={true}
      >
        <GlowingCard
          glowColor="#6366f1"
          className="bg-white p-6 rounded-lg shadow-sm"
        >
          <div className="flex flex-col gap-3">
            <div className="flex items-start gap-3 p-4 bg-gray-50/20 rounded-lg border border-gray-100">
              <div className="p-2 bg-indigo-100 rounded-md">
                <Dumbbell className="w-4 h-4 text-indigo-600" />
              </div>
              <div className="flex-1">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Exercise</span>
                <p className="text-base text-gray-900 mt-1">{exercice}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-gray-50/20 rounded-lg border border-gray-100">
              <div className="p-2 bg-blue-100 rounded-md">
                <Link2 className="w-4 h-4 text-blue-600" />
              </div>
              <div className="flex-1">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Link</span>
                <a href={link} target="_blank" rel="noopener noreferrer" className="text-base text-blue-600 hover:text-blue-700 underline mt-1 block break-all">
                  {link}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-gray-50/20 rounded-lg border border-gray-100">
              <div className="p-2 bg-slate-100 rounded-md">
                <FileText className="w-4 h-4 text-slate-600" />
              </div>
              <div className="flex-1">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Notes</span>
                <p className="text-base text-gray-900 mt-1">{notes}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-amber-50/20 rounded-lg border border-amber-100">
              <div className="p-2 bg-amber-100/20 rounded-md">
                <AlertCircle className="w-4 h-4 text-amber-600" />
              </div>
              <div className="flex-1">
                <span className="text-xs font-semibold text-amber-700 uppercase tracking-wide">Important</span>
                <p className="text-base text-gray-900 font-medium mt-1">{important}</p>
              </div>
            </div>
          </div>
        </GlowingCard>
      </GlowingCards>
    </div>
  );
}