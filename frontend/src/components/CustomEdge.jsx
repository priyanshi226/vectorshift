// CustomEdge.jsx
// Reusable custom edge: smooth bezier curve + clean arrowhead + dashed stroke.
// Registered as the 'smoothstep' type so store.js needs no changes.

import { getBezierPath, BaseEdge } from 'reactflow';

const STROKE       = '#B0B7C3';
const STROKE_WIDTH = 2;
const DASH         = '6 6';
const ARROW_COLOR  = '#B0B7C3';

// Arrow dimensions in absolute canvas units (markerUnits="userSpaceOnUse").
const ARROW_W = 9;
const ARROW_H = 9;

export const CustomEdge = ({
  id,
  sourceX, sourceY, sourcePosition,
  targetX, targetY, targetPosition,
  style,
}) => {
  const [edgePath] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  // Unique marker ID per edge — required so edges don't share/overwrite markers.
  const markerId = `cf-arrow-${id}`;

  return (
    <>
      <defs>
        <marker
          id={markerId}
          markerWidth={ARROW_W}
          markerHeight={ARROW_H}
          refX={ARROW_W - 0.5}
          refY={ARROW_H / 2}
          orient="auto"
          markerUnits="userSpaceOnUse"
        >
          <path
            d={`M0,0 L${ARROW_W},${ARROW_H / 2} L0,${ARROW_H} Z`}
            fill={ARROW_COLOR}
          />
        </marker>
      </defs>

      <BaseEdge
        id={id}
        path={edgePath}
        markerEnd={`url(#${markerId})`}
        style={{
          stroke: STROKE,
          strokeWidth: STROKE_WIDTH,
          strokeDasharray: DASH,
          ...style,
        }}
      />
    </>
  );
};
