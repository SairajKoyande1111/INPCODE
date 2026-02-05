import { Handle, Position, NodeProps } from '@xyflow/react';
import { clsx } from 'clsx';
import { memo } from 'react';
import reservoirIcon from '@/assets/icons/reservoir.png';
import nodeIcon from '@/assets/icons/node.png';
import junctionIcon from '@/assets/icons/junction.png';
import surgeTankIcon from '@/assets/icons/surge-tank.png';

// Common handle styles
const HandleStyle = "w-2 h-2 bg-primary border border-white opacity-0 group-hover:opacity-100 transition-opacity";

// Reservoir Node
export const ReservoirNode = memo(({ data, selected }: NodeProps) => {
  return (
    <div className={clsx(
      "w-[50px] h-[50px] transition-all group relative",
      selected ? "drop-shadow-[0_0_8px_rgba(59,130,246,0.5)] scale-110" : "hover:scale-105",
    )}>
      <Handle type="target" id="t-top" position={Position.Top} className={HandleStyle} />
      <Handle type="source" id="s-top" position={Position.Top} className={HandleStyle} />
      <Handle type="target" id="t-bottom" position={Position.Bottom} className={HandleStyle} />
      <Handle type="source" id="s-bottom" position={Position.Bottom} className={HandleStyle} />
      <Handle type="target" id="t-left" position={Position.Left} className={HandleStyle} />
      <Handle type="source" id="s-left" position={Position.Left} className={HandleStyle} />
      <Handle type="target" id="t-right" position={Position.Right} className={HandleStyle} />
      <Handle type="source" id="s-right" position={Position.Right} className={HandleStyle} />
      
      <img 
        src={reservoirIcon} 
        alt="Reservoir" 
        className={clsx(
          "w-full h-full object-contain",
          selected ? "brightness-110" : ""
        )} 
      />
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-medium text-blue-900 whitespace-nowrap bg-white/80 px-1 rounded">
        {String(data.label)}
      </div>
    </div>
  );
});

// Basic Node
export const SimpleNode = memo(({ data, selected }: NodeProps) => {
  return (
    <div className={clsx(
      "w-6 h-6 transition-all relative group flex items-center justify-center",
      selected ? "scale-110 drop-shadow-[0_0_5px_rgba(100,116,139,0.5)]" : "hover:scale-105"
    )}>
      <Handle type="target" id="t-top" position={Position.Top} className={HandleStyle} />
      <Handle type="source" id="s-top" position={Position.Top} className={HandleStyle} />
      <Handle type="target" id="t-bottom" position={Position.Bottom} className={HandleStyle} />
      <Handle type="source" id="s-bottom" position={Position.Bottom} className={HandleStyle} />
      <Handle type="target" id="t-left" position={Position.Left} className={HandleStyle} />
      <Handle type="source" id="s-left" position={Position.Left} className={HandleStyle} />
      <Handle type="target" id="t-right" position={Position.Right} className={HandleStyle} />
      <Handle type="source" id="s-right" position={Position.Right} className={HandleStyle} />
      
      <img 
        src={nodeIcon} 
        alt="Node" 
        className="w-full h-full object-contain"
      />
      
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-800 text-white text-[10px] px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
        Node {String(data.nodeNumber)}
      </div>
    </div>
  );
});

// Junction Node
export const JunctionNode = memo(({ data, selected }: NodeProps) => {
  return (
    <div className={clsx(
      "w-8 h-8 transition-all relative group flex items-center justify-center",
      selected ? "scale-110 drop-shadow-[0_0_5px_rgba(239,68,68,0.5)]" : "hover:scale-105"
    )}>
      <Handle type="target" id="t-top" position={Position.Top} className={clsx(HandleStyle, "!bg-red-500")} />
      <Handle type="source" id="s-top" position={Position.Top} className={clsx(HandleStyle, "!bg-red-500")} />
      <Handle type="target" id="t-bottom" position={Position.Bottom} className={clsx(HandleStyle, "!bg-red-500")} />
      <Handle type="source" id="s-bottom" position={Position.Bottom} className={clsx(HandleStyle, "!bg-red-500")} />
      <Handle type="target" id="t-left" position={Position.Left} className={clsx(HandleStyle, "!bg-red-500")} />
      <Handle type="source" id="s-left" position={Position.Left} className={clsx(HandleStyle, "!bg-red-500")} />
      <Handle type="target" id="t-right" position={Position.Right} className={clsx(HandleStyle, "!bg-red-500")} />
      <Handle type="source" id="s-right" position={Position.Right} className={clsx(HandleStyle, "!bg-red-500")} />
      
      <img 
        src={junctionIcon} 
        alt="Junction" 
        className="w-full h-full object-contain"
      />
      
      <div className="absolute -bottom-4 text-[8px] font-bold text-red-600">{String(data.nodeNumber)}</div>
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-800 text-white text-[10px] px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
        Node {String(data.nodeNumber)}
        {data.type === 'junction' && ' (Junction)'}
      </div>
    </div>
  );
});

// Surge Tank
export const SurgeTankNode = memo(({ data, selected }: NodeProps) => {
  return (
    <div className={clsx(
      "w-[60px] h-[60px] transition-all group relative flex items-center justify-center",
      selected ? "drop-shadow-[0_0_8px_rgba(249,115,22,0.5)] scale-110" : "hover:scale-105"
    )}>
      <Handle type="target" id="t-top" position={Position.Top} className={clsx(HandleStyle, "!bg-orange-500")} />
      <Handle type="source" id="s-top" position={Position.Top} className={clsx(HandleStyle, "!bg-orange-500")} />
      <Handle type="target" id="t-bottom" position={Position.Bottom} className={clsx(HandleStyle, "!bg-orange-500")} />
      <Handle type="source" id="s-bottom" position={Position.Bottom} className={clsx(HandleStyle, "!bg-orange-500")} />
      <Handle type="target" id="t-left" position={Position.Left} className={clsx(HandleStyle, "!bg-orange-500")} />
      <Handle type="source" id="s-left" position={Position.Left} className={clsx(HandleStyle, "!bg-orange-500")} />
      <Handle type="target" id="t-right" position={Position.Right} className={clsx(HandleStyle, "!bg-orange-500")} />
      <Handle type="source" id="s-right" position={Position.Right} className={clsx(HandleStyle, "!bg-orange-500")} />
      
      <img 
        src={surgeTankIcon} 
        alt="Surge Tank" 
        className="w-full h-full object-contain"
      />
      
      <div className="absolute -top-6 text-xs font-bold text-orange-800 bg-white/80 px-1 rounded whitespace-nowrap">{String(data.label)}</div>
    </div>
  );
});

// Flow Boundary
export const FlowBoundaryNode = memo(({ data, selected }: NodeProps) => {
  return (
    <div className={clsx(
      "p-2 rounded border shadow-sm flex items-center gap-2 transition-all bg-green-50 group",
      selected ? "border-green-500 ring-1 ring-green-500/30" : "border-green-400"
    )}>
      <Handle type="target" id="t-top" position={Position.Top} className={clsx(HandleStyle, "!bg-green-500")} />
      <Handle type="source" id="s-top" position={Position.Top} className={clsx(HandleStyle, "!bg-green-500")} />
      <Handle type="target" id="t-bottom" position={Position.Bottom} className={clsx(HandleStyle, "!bg-green-500")} />
      <Handle type="source" id="s-bottom" position={Position.Bottom} className={clsx(HandleStyle, "!bg-green-500")} />
      <Handle type="target" id="t-left" position={Position.Left} className={clsx(HandleStyle, "!bg-green-500")} />
      <Handle type="source" id="s-left" position={Position.Left} className={clsx(HandleStyle, "!bg-green-500")} />
      <Handle type="target" id="t-right" position={Position.Right} className={clsx(HandleStyle, "!bg-green-500")} />
      <Handle type="source" id="s-right" position={Position.Right} className={clsx(HandleStyle, "!bg-green-500")} />
      <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-green-600 border-b-[6px] border-b-transparent"></div>
      <div>
        <div className="text-xs font-bold text-green-800">{String(data.label)}</div>
        <div className="text-[10px] text-green-600">Q-Sched: {String(data.scheduleNumber)}</div>
      </div>
    </div>
  );
});
