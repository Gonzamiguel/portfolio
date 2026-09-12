"use client";

import ShapeGrid from "@/components/ShapeGrid";

export function BackgroundGrid() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden
    >
      <ShapeGrid
        speed={0.27}
        squareSize={40}
        direction="diagonal"
        borderColor="#e4e4e7"
        hoverFillColor="#f48f49"
        shape="square"
        hoverTrailAmount={2}
        vignetteColor="#fafafa"
        followPointer
        className="pointer-events-none"
      />
    </div>
  );
}
