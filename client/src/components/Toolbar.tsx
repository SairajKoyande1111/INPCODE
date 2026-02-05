import { 
  PlusCircle, 
  Circle, 
  GitCommitHorizontal, 
  Cylinder, 
  ArrowRightCircle, 
  Trash2, 
  RotateCcw, 
  Download, 
  Save, 
  Upload, 
  MousePointer2,
  Settings2,
  ListVideo,
  FileText,
  Edit2,
  Plus,
  Wrench,
  Undo2,
  Redo2,
  Scissors,
  Copy,
  Clipboard,
  Type,
  Share2,
  DownloadCloud,
  Eraser
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNetworkStore } from '@/lib/store';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

import reservoirIcon from '@/assets/icons/reservoir.png';
import nodeIcon from '@/assets/icons/node.png';
import junctionIcon from '@/assets/icons/junction.png';
import surgeTankIcon from '@/assets/icons/surge-tank.png';

import openFolderIcon from '@assets/open-folder_1770273326188.png';

export function Toolbar({ onExport, onSave, onLoad }: { onExport: () => void, onSave: () => void, onLoad: () => void }) {
  const { 
    addNode, 
    clearNetwork, 
    nodes, 
    edges, 
    computationalParams, 
    updateComputationalParams,
    outputRequests,
    addOutputRequest,
    removeOutputRequest
  } = useNetworkStore();

  const [localParams, setLocalParams] = useState(computationalParams);
  const [selectedElementId, setSelectedElementId] = useState<string>("");
  const [selectedVars, setSelectedVars] = useState<string[]>([]);
  const [projectName, setProjectName] = useState("Whamo Project");
  const [isRenaming, setIsRenaming] = useState(false);

  const handleParamSave = () => {
    updateComputationalParams(localParams);
  };

  const handleAddRequest = () => {
    if (!selectedElementId || selectedVars.length === 0) return;
    
    const node = nodes.find(n => n.id === selectedElementId);
    const edge = edges.find(e => e.id === selectedElementId);
    const type = node ? 'node' : 'edge';

    addOutputRequest({
      elementId: selectedElementId,
      elementType: type,
      variables: selectedVars
    });
    setSelectedElementId("");
    setSelectedVars([]);
  };

  const availableVars = ["Q", "HEAD", "ELEV", "VEL", "PRESS"];

  const insertTools = [
    { label: 'Reservoir', icon: reservoirIcon, action: () => addNode('reservoir', { x: 100, y: 100 }) },
    { label: 'Node', icon: nodeIcon, action: () => addNode('node', { x: 150, y: 150 }) },
    { label: 'Junction', icon: junctionIcon, action: () => addNode('junction', { x: 200, y: 150 }) },
    { label: 'Surge Tank', icon: surgeTankIcon, action: () => addNode('surgeTank', { x: 250, y: 100 }) },
    { label: 'Flow BC', icon: ArrowRightCircle, action: () => addNode('flowBoundary', { x: 50, y: 150 }), lucide: true },
  ];

  return (
    <div className="flex flex-col w-full border-b border-border bg-card shadow-sm z-50">
      {/* Top Title Bar */}
      <div className="flex items-center h-10 px-4 gap-4 border-b border-border/50 bg-muted/20">
        <div className="flex items-center gap-2">
          <img src={openFolderIcon} className="w-5 h-5 object-contain" alt="Project Icon" />
          {isRenaming ? (
            <Input 
              value={projectName} 
              onChange={(e) => setProjectName(e.target.value)}
              onBlur={() => setIsRenaming(false)}
              onKeyDown={(e) => e.key === 'Enter' && setIsRenaming(false)}
              className="h-7 w-48 text-sm font-medium"
              autoFocus
            />
          ) : (
            <span 
              className="text-sm font-medium cursor-pointer hover:bg-muted/50 px-2 py-0.5 rounded"
              onClick={() => setIsRenaming(true)}
            >
              {projectName}
            </span>
          )}
        </div>
      </div>

      {/* Menu Bar */}
      <div className="flex items-center justify-between px-2 h-10">
        <div className="flex items-center">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 text-xs font-normal hover:bg-muted">File</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              <DropdownMenuItem onClick={clearNetwork}>
                <Plus className="mr-2 h-4 w-4" /> New
                <DropdownMenuShortcut>Ctrl+N</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onLoad}>
                <Upload className="mr-2 h-4 w-4" /> Open
                <DropdownMenuShortcut>Ctrl+O</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onSave}>
                <Save className="mr-2 h-4 w-4" /> Save
                <DropdownMenuShortcut>Ctrl+S</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Share2 className="mr-2 h-4 w-4" /> Share
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onExport}>
                <DownloadCloud className="mr-2 h-4 w-4" /> Download .INP
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setIsRenaming(true)}>
                <Type className="mr-2 h-4 w-4" /> Rename
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={clearNetwork} className="text-destructive">
                <Eraser className="mr-2 h-4 w-4" /> Clear All
              </DropdownMenuItem>
              <DropdownMenuItem className="text-destructive">
                <Trash2 className="mr-2 h-4 w-4" /> Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 text-xs font-normal hover:bg-muted">Edit</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              <DropdownMenuItem>
                <Undo2 className="mr-2 h-4 w-4" /> Undo
                <DropdownMenuShortcut>Ctrl+Z</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Redo2 className="mr-2 h-4 w-4" /> Redo
                <DropdownMenuShortcut>Ctrl+Y</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Scissors className="mr-2 h-4 w-4" /> Cut
                <DropdownMenuShortcut>Ctrl+X</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Copy className="mr-2 h-4 w-4" /> Copy
                <DropdownMenuShortcut>Ctrl+C</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Clipboard className="mr-2 h-4 w-4" /> Paste
                <DropdownMenuShortcut>Ctrl+V</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                Select All
                <DropdownMenuShortcut>Ctrl+A</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 text-xs font-normal hover:bg-muted">Insert</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              {insertTools.map((tool) => (
                <DropdownMenuItem key={tool.label} onClick={tool.action}>
                  {tool.lucide ? (
                    <ArrowRightCircle className="mr-2 h-4 w-4 text-green-600" />
                  ) : (
                    <img src={tool.icon as string} alt={tool.label} className="mr-2 h-4 w-4 object-contain" />
                  )}
                  {tool.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 text-xs font-normal hover:bg-muted">Tools</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-64">
              <Dialog>
                <DialogTrigger asChild>
                  <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                    <ListVideo className="mr-2 h-4 w-4 text-blue-600" />
                    Output Request
                  </DropdownMenuItem>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Configure Output Requests</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label>Select Element</Label>
                      <Select value={selectedElementId} onValueChange={setSelectedElementId}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select element..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="_" disabled>Nodes</SelectItem>
                          {nodes.map(n => (
                            <SelectItem key={n.id} value={n.id}>
                              {String(n.data.nodeNumber)}
                            </SelectItem>
                          ))}
                          <SelectItem value="__" disabled>Conduits</SelectItem>
                          {edges.map(e => (
                            <SelectItem key={e.id} value={e.id}>
                              {e.data?.label || `Edge ${e.id}`}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label>Variables</Label>
                      <div className="flex flex-wrap gap-4">
                        {availableVars.map(v => (
                          <div key={v} className="flex items-center gap-2">
                            <Checkbox 
                              id={`var-${v}`} 
                              checked={selectedVars.includes(v)}
                              onCheckedChange={(checked) => {
                                if (checked) setSelectedVars([...selectedVars, v]);
                                else setSelectedVars(selectedVars.filter(sv => sv !== v));
                              }}
                            />
                            <Label htmlFor={`var-${v}`}>{v}</Label>
                          </div>
                        ))}
                      </div>
                    </div>
                    <Button onClick={handleAddRequest}>Add Request</Button>
                    
                    <Separator />
                    
                    <div className="max-h-[200px] overflow-auto">
                      <Label className="mb-2 block">Current Requests</Label>
                      {outputRequests.map(req => {
                        const el = nodes.find(n => n.id === req.elementId) || edges.find(e => e.id === req.elementId);
                        const displayLabel = String(el?.data?.nodeNumber || el?.data?.label || req.elementId);
                        return (
                          <div key={req.id} className="flex items-center justify-between text-sm py-1 border-b">
                            <span>{displayLabel}: {req.variables.join(', ')}</span>
                            <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => removeOutputRequest(req.id)}>
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </DialogContent>
              </Dialog>

              <Dialog>
                <DialogTrigger asChild>
                  <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                    <Settings2 className="mr-2 h-4 w-4 text-orange-600" />
                    Computational Parameters
                  </DropdownMenuItem>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Computational Parameters</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="dtcomp" className="text-right">DTCOMP</Label>
                      <Input 
                        id="dtcomp" 
                        type="number" 
                        step="0.001"
                        className="col-span-3" 
                        value={localParams.dtcomp}
                        onChange={e => setLocalParams({...localParams, dtcomp: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="dtout" className="text-right">DTOUT</Label>
                      <Input 
                        id="dtout" 
                        type="number" 
                        step="0.01"
                        className="col-span-3" 
                        value={localParams.dtout}
                        onChange={e => setLocalParams({...localParams, dtout: parseFloat(e.target.value)})}
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="tmax" className="text-right">TMAX</Label>
                      <Input 
                        id="tmax" 
                        type="number" 
                        className="col-span-3" 
                        value={localParams.tmax}
                        onChange={e => setLocalParams({...localParams, tmax: parseFloat(e.target.value)})}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={handleParamSave}>Save changes</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center pr-4">
          <Button onClick={onExport} size="sm" className="gap-2 shadow-sm">
            <Download className="w-4 h-4" />
            Generate .INP
          </Button>
        </div>
      </div>

      {/* Quick Access Toolbar */}
      <div className="flex items-center px-4 h-12 bg-muted/5 gap-2 border-t border-border/30">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <MousePointer2 className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Select / Move</TooltipContent>
        </Tooltip>
        
        <Separator orientation="vertical" className="h-6 mx-1" />
        
        <div className="flex items-center gap-1">
          {insertTools.map((tool) => (
            <Tooltip key={tool.label}>
              <TooltipTrigger asChild>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={tool.action}
                  className="gap-2 h-9 px-3 hover:bg-muted/50 transition-colors bg-white"
                >
                  {tool.lucide ? (
                    <ArrowRightCircle className="w-4 h-4 text-green-600" />
                  ) : (
                    <img src={tool.icon as string} alt={tool.label} className="w-4 h-4 object-contain" />
                  )}
                  <span className="hidden lg:inline">{tool.label}</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Add {tool.label}</TooltipContent>
            </Tooltip>
          ))}
        </div>

        <Separator orientation="vertical" className="h-6 mx-1" />

        <div className="flex items-center gap-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="icon" className="h-9 w-9 bg-white" onClick={onSave}>
                <Save className="w-4 h-4 text-slate-600" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Quick Save</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="icon" className="h-9 w-9 bg-white" onClick={onLoad}>
                <Upload className="w-4 h-4 text-slate-600" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Quick Load</TooltipContent>
          </Tooltip>
        </div>
      </div>
    </div>
  );
}
