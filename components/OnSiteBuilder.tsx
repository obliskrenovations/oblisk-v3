
import React, { useState, useRef, useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { Project, BusinessDetails, LineItemType, Section, RoomState, PlacedElement, ViewMode, ElementCategory, ElementType, WallSide } from '../types';
import { generateId } from '../utils';
import { 
  X, ArrowRight, Box, LayoutTemplate, Monitor, MousePointer2,
  Trash2, RotateCw, ZoomIn, ZoomOut, Move, Grid, CheckCircle2, ChevronRight, Maximize,
  Bath, Utensils, Sofa, BedDouble
} from 'lucide-react';

interface OnSiteBuilderProps {
  businessDetails: BusinessDetails;
  existingProject?: Project;
  onSave: (project: Project) => void;
  onClose: () => void;
}

// --- Constants & Config ---

const WALL_HEIGHT = 2.5; // meters
const WALL_THICKNESS = 0.2; // meters
const PPM = 80; // Pixels per Meter for 2D View (Increased for visual impact)

// --- SVG Block Components ---

const SvgBlock = ({ type, width, depth, color }: { type: ElementType, width: number, depth: number, color: string }) => {
    const style = { width: '100%', height: '100%', fill: 'none', stroke: '#374151', strokeWidth: '1.5' };
    
    switch (type) {
        case 'Toilet':
            return (
                <svg viewBox="0 0 100 100" style={style}>
                    <rect x="5" y="5" width="90" height="25" fill={color} />
                    <ellipse cx="50" cy="60" rx="35" ry="35" fill={color} />
                </svg>
            );
        case 'Basin':
            return (
                <svg viewBox="0 0 100 100" style={style}>
                    <path d="M10,10 Q50,90 90,10" fill={color} />
                    <circle cx="50" cy="30" r="5" fill="#374151" stroke="none"/>
                </svg>
            );
        case 'Bath':
            return (
                <svg viewBox="0 0 100 100" style={style}>
                    <rect x="5" y="5" width="90" height="90" rx="10" fill={color} />
                    <rect x="15" y="15" width="70" height="70" rx="20" stroke="#374151" />
                    <circle cx="50" cy="25" r="3" fill="#374151" stroke="none" />
                </svg>
            );
        case 'Shower':
            return (
                <svg viewBox="0 0 100 100" style={style}>
                    <rect x="2" y="2" width="96" height="96" fill={color} />
                    <line x1="2" y1="2" x2="98" y2="98" />
                    <line x1="98" y1="2" x2="2" y2="98" />
                    <circle cx="50" cy="50" r="5" stroke="#374151" />
                </svg>
            );
        case 'KitchenUnit':
            return (
                <svg viewBox="0 0 100 100" style={style}>
                    <rect x="0" y="0" width="100" height="100" fill={color} />
                    <line x1="0" y1="90" x2="100" y2="90" strokeDasharray="4" />
                </svg>
            );
        case 'Door':
            return (
                <svg viewBox="0 0 100 100" style={{...style, strokeWidth: '3'}}>
                    <path d="M0,100 A100,100 0 0,1 100,0 L100,100 Z" fill="none" stroke="#374151" strokeDasharray="4"/>
                    <line x1="0" y1="100" x2="100" y2="0" />
                </svg>
            );
        case 'Window':
            return (
                <svg viewBox="0 0 100 100" style={style}>
                    <rect x="0" y="40" width="100" height="20" fill="white" stroke="#374151" />
                    <line x1="0" y1="50" x2="100" y2="50" />
                </svg>
            );
        default:
            return (
                <svg viewBox="0 0 100 100" style={style}>
                    <rect x="2" y="2" width="96" height="96" fill={color} />
                    <line x1="2" y1="2" x2="98" y2="98" />
                    <line x1="98" y1="2" x2="2" y2="98" />
                </svg>
            );
    }
};

const ELEMENT_CONFIG: Record<ElementType, { category: ElementCategory, w: number, d: number, h: number, defZ: number, label: string, color: string }> = {
  Toilet: { category: 'Sanitary', w: 0.4, d: 0.65, h: 0.45, defZ: 0.225, label: 'WC', color: '#ffffff' }, 
  Basin: { category: 'Sanitary', w: 0.6, d: 0.45, h: 0.15, defZ: 0.85, label: 'Basin', color: '#ffffff' }, 
  Bath: { category: 'Sanitary', w: 1.7, d: 0.75, h: 0.55, defZ: 0.275, label: 'Bath', color: '#ffffff' },
  Shower: { category: 'Sanitary', w: 0.9, d: 0.9, h: 0.05, defZ: 0.025, label: 'Shower Tray', color: '#f3f4f6' },
  Vanity: { category: 'Furniture', w: 0.8, d: 0.45, h: 0.6, defZ: 0.5, label: 'Vanity Unit', color: '#d1d5db' },
  TallBoy: { category: 'Furniture', w: 0.4, d: 0.35, h: 1.6, defZ: 0.8, label: 'Tall Storage', color: '#9ca3af' },
  KitchenUnit: { category: 'Furniture', w: 0.6, d: 0.6, h: 0.9, defZ: 0.45, label: 'Base Unit', color: '#d1d5db' },
  Mirror: { category: 'Furniture', w: 0.6, d: 0.02, h: 0.8, defZ: 1.5, label: 'Mirror', color: '#bfdbfe' },
  Radiator: { category: 'Structural', w: 0.8, d: 0.05, h: 0.6, defZ: 0.4, label: 'Radiator', color: '#ffffff' },
  Boiler: { category: 'Structural', w: 0.45, d: 0.35, h: 0.8, defZ: 1.2, label: 'Boiler', color: '#ffffff' },
  Window: { category: 'Structural', w: 1.2, d: 0.15, h: 1.2, defZ: 1.4, label: 'Window', color: '#93c5fd' }, 
  Door: { category: 'Structural', w: 0.9, d: 0.15, h: 2.1, defZ: 1.05, label: 'Door', color: '#f9fafb' }, 
  Partition: { category: 'Structural', w: 1.0, d: 0.1, h: 2.4, defZ: 1.2, label: 'Partition', color: '#e5e7eb' },
  Niche: { category: 'Structural', w: 0.4, d: 0.1, h: 0.3, defZ: 1.2, label: 'Niche', color: '#374151' },
  Socket: { category: 'Electrical', w: 0.08, d: 0.01, h: 0.08, defZ: 0.45, label: 'Socket', color: '#ffffff' },
  Switch: { category: 'Electrical', w: 0.08, d: 0.01, h: 0.08, defZ: 1.1, label: 'Switch', color: '#ffffff' },
  Spotlight: { category: 'Electrical', w: 0.1, d: 0.1, h: 0.02, defZ: 2.4, label: 'Spot', color: '#fef08a' }, 
};

// --- Dimension Component ---
const DimensionLine = ({ start, end, offset, text, vertical = false }: { start: number, end: number, offset: number, text: string, vertical?: boolean }) => {
    const p1 = vertical ? { x: offset, y: start } : { x: start, y: offset };
    const p2 = vertical ? { x: offset, y: end } : { x: end, y: offset };
    const mid = (start + end) / 2;
    const textPos = vertical ? { x: offset - 20, y: mid } : { x: mid, y: offset - 15 };
    
    // Tick marks
    const tickLen = 5;
    
    return (
        <div className="absolute pointer-events-none" style={{ left: 0, top: 0, width: '100%', height: '100%' }}>
            {/* Main Line */}
            <div className="absolute bg-gray-400" 
                 style={{ 
                     left: vertical ? p1.x : Math.min(p1.x, p2.x), 
                     top: vertical ? Math.min(p1.y, p2.y) : p1.y, 
                     width: vertical ? 1 : Math.abs(p2.x - p1.x), 
                     height: vertical ? Math.abs(p2.y - p1.y) : 1 
                 }} />
                 
            {/* Ticks */}
            <div className="absolute bg-gray-400" 
                 style={{ 
                     left: vertical ? p1.x - tickLen/2 : p1.x, 
                     top: vertical ? p1.y : p1.y - tickLen/2, 
                     width: vertical ? tickLen : 1, 
                     height: vertical ? 1 : tickLen 
                 }} />
            <div className="absolute bg-gray-400" 
                 style={{ 
                     left: vertical ? p2.x - tickLen/2 : p2.x, 
                     top: vertical ? p2.y : p2.y - tickLen/2, 
                     width: vertical ? tickLen : 1, 
                     height: vertical ? 1 : tickLen 
                 }} />
                 
            {/* Text */}
            <div className="absolute text-[10px] font-mono font-bold text-gray-600 flex items-center justify-center bg-white/80 px-1 rounded transform -translate-x-1/2 -translate-y-1/2"
                 style={{ left: textPos.x, top: textPos.y, transform: vertical ? 'translate(-50%, -50%) rotate(-90deg)' : 'translate(-50%, -50%)' }}>
                {text}
            </div>
        </div>
    );
};

// --- Three.js Engine Component ---

const ThreeView = ({ room, activeElementId }: { room: RoomState, activeElementId: string | null }) => {
    const mountRef = useRef<HTMLDivElement>(null);
    const sceneRef = useRef<THREE.Scene | null>(null);
    const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
    const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
    const controlsRef = useRef<OrbitControls | null>(null);
    const meshesRef = useRef<Map<string, THREE.Mesh>>(new Map());

    useEffect(() => {
        if (!mountRef.current) return;

        const width = mountRef.current.clientWidth;
        const height = mountRef.current.clientHeight;
        
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0xf5f5f5);
        scene.fog = new THREE.Fog(0xf5f5f5, 5, 20);

        const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
        camera.position.set(5, 8, 8);
        camera.lookAt(0, 0, 0);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(width, height);
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        mountRef.current.appendChild(renderer.domElement);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.maxPolarAngle = Math.PI / 2 - 0.1;

        const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
        scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
        dirLight.position.set(5, 10, 5);
        dirLight.castShadow = true;
        dirLight.shadow.mapSize.width = 2048;
        dirLight.shadow.mapSize.height = 2048;
        dirLight.shadow.bias = -0.0001;
        scene.add(dirLight);

        const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.3);
        scene.add(hemiLight);

        const gridHelper = new THREE.GridHelper(20, 20, 0xddd, 0xeeeeee);
        scene.add(gridHelper);

        const planeGeo = new THREE.PlaneGeometry(20, 20);
        const planeMat = new THREE.ShadowMaterial({ opacity: 0.1 });
        const plane = new THREE.Mesh(planeGeo, planeMat);
        plane.rotation.x = -Math.PI / 2;
        plane.position.y = -0.01;
        plane.receiveShadow = true;
        scene.add(plane);

        sceneRef.current = scene;
        rendererRef.current = renderer;
        cameraRef.current = camera;
        controlsRef.current = controls;

        const animate = () => {
            requestAnimationFrame(animate);
            controls.update();
            renderer.render(scene, camera);
        };
        animate();

        return () => {
            if (mountRef.current) {
                mountRef.current.removeChild(renderer.domElement);
            }
            renderer.dispose();
        };
    }, []);

    useEffect(() => {
        if (!sceneRef.current) return;
        const scene = sceneRef.current;

        meshesRef.current.forEach(mesh => scene.remove(mesh));
        meshesRef.current.clear();

        const roomW = room.maxX - room.minX;
        const roomD = room.maxY - room.minY;
        const centerX = room.minX + roomW / 2;
        const centerZ = room.minY + roomD / 2;

        const floorGeo = new THREE.BoxGeometry(roomW, 0.1, roomD);
        const floorMat = new THREE.MeshStandardMaterial({ 
            color: 0xffffff,
            roughness: 0.8,
            metalness: 0.1
        });
        const floor = new THREE.Mesh(floorGeo, floorMat);
        floor.position.set(centerX, -0.05, centerZ); 
        floor.receiveShadow = true;
        scene.add(floor);
        meshesRef.current.set('floor', floor);

        const wallMat = new THREE.MeshStandardMaterial({ color: 0xf3f4f6, roughness: 0.5 });
        const cutWallMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 1 });

        const createWall = (w: number, d: number, x: number, z: number, isCut: boolean) => {
            const h = isCut ? WALL_HEIGHT * 0.3 : WALL_HEIGHT;
            const geo = new THREE.BoxGeometry(w, h, d);
            const mesh = new THREE.Mesh(geo, isCut ? cutWallMat : wallMat);
            mesh.position.set(x, h/2, z);
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            scene.add(mesh);
            meshesRef.current.set(`wall-${x}-${z}`, mesh);
        };

        createWall(roomW + WALL_THICKNESS*2, WALL_THICKNESS, centerX, room.minY - WALL_THICKNESS/2, false);
        createWall(roomW + WALL_THICKNESS*2, WALL_THICKNESS, centerX, room.maxY + WALL_THICKNESS/2, true);
        createWall(WALL_THICKNESS, roomD, room.minX - WALL_THICKNESS/2, centerZ, false);
        createWall(WALL_THICKNESS, roomD, room.maxX + WALL_THICKNESS/2, centerZ, true);

        room.elements.forEach(el => {
            const cfg = ELEMENT_CONFIG[el.type];
            const elGeo = new THREE.BoxGeometry(cfg.w, cfg.h, cfg.d);
            const elMat = new THREE.MeshStandardMaterial({ 
                color: activeElementId === el.id ? 0x3b82f6 : cfg.color, 
                roughness: 0.3,
                metalness: 0.1
            });
            const mesh = new THREE.Mesh(elGeo, elMat);
            mesh.position.set(el.x, el.z, el.y); 
            mesh.rotation.y = -el.rotation * (Math.PI / 180); 
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            scene.add(mesh);
            meshesRef.current.set(el.id, mesh);
        });

    }, [room, activeElementId]);

    useEffect(() => {
        const handleResize = () => {
            if (!mountRef.current || !cameraRef.current || !rendererRef.current) return;
            const width = mountRef.current.clientWidth;
            const height = mountRef.current.clientHeight;
            cameraRef.current.aspect = width / height;
            cameraRef.current.updateProjectionMatrix();
            rendererRef.current.setSize(width, height);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return <div ref={mountRef} className="w-full h-full cursor-move" />;
};

// --- Elevation Component ---

const ElevationView = ({ room }: { room: RoomState }) => {
    const PPM_ELEV = 50; // Pixels per meter for elevation view
    const roomW = room.maxX - room.minX;
    const roomD = room.maxY - room.minY;
    const roomH = room.height;

    // Helper to project elements onto a wall plane
    const renderWallElevation = (side: WallSide) => {
        let width = 0;
        let getX = (el: PlacedElement) => 0;
        let getApparentWidth = (el: PlacedElement, cfg: any) => 0;
        
        if (side === 'North') { width = roomW; getX = (el) => el.x - room.minX; }
        else if (side === 'South') { width = roomW; getX = (el) => el.x - room.minX; } // Typically mirrored or same x-axis
        else if (side === 'West') { width = roomD; getX = (el) => el.y - room.minY; }
        else if (side === 'East') { width = roomD; getX = (el) => el.y - room.minY; }

        return (
            <div className="bg-white border border-gray-200 relative shadow-sm overflow-hidden" style={{ width: width * PPM_ELEV, height: roomH * PPM_ELEV }}>
                {/* Wall Label */}
                <div className="absolute top-2 left-2 text-xs font-bold text-gray-300 uppercase">{side} Elevation</div>
                
                {/* Grid Lines */}
                <div className="absolute inset-0 pointer-events-none opacity-10" style={{ backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`, backgroundSize: `${PPM_ELEV/2}px ${PPM_ELEV/2}px` }}></div>

                {/* Dimensions */}
                <div className="absolute bottom-0 left-0 w-full border-t border-gray-800 h-1"></div>
                <div className="absolute top-0 left-0 h-full border-l border-gray-800 w-1"></div>
                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] font-mono">{width.toFixed(2)}m</div>
                <div className="absolute top-1/2 -left-5 -translate-y-1/2 -rotate-90 text-[10px] font-mono">{roomH.toFixed(2)}m</div>

                {/* Projected Elements */}
                {room.elements.map(el => {
                    const cfg = ELEMENT_CONFIG[el.type];
                    // Simple projection logic:
                    // If North/South, use X and Z.
                    // If East/West, use Y and Z.
                    // We check rotation to determine width in projection.
                    
                    let projWidth = cfg.w;
                    // Adjust width based on rotation relative to view.
                    // Simplified: if rotation is roughly 0 or 180, width is w. If 90 or 270, width is d.
                    const isSideOn = Math.abs(el.rotation - 90) < 45 || Math.abs(el.rotation - 270) < 45;
                    if (side === 'North' || side === 'South') {
                        projWidth = isSideOn ? cfg.d : cfg.w;
                    } else {
                        projWidth = isSideOn ? cfg.w : cfg.d;
                    }

                    const xPos = getX(el);
                    const zPos = el.z;

                    // Skip if completely out of bounds (shouldn't happen in valid room)
                    if (xPos < -1 || xPos > width + 1) return null;

                    return (
                        <div 
                            key={el.id}
                            className="absolute border-2 border-gray-800 bg-white/80 flex flex-col items-center justify-center text-[8px] font-bold text-gray-600 hover:bg-blue-50 transition-colors cursor-pointer"
                            style={{
                                left: (xPos - (projWidth/2)) * PPM_ELEV,
                                bottom: (zPos - (cfg.h/2)) * PPM_ELEV, // z is center z
                                width: projWidth * PPM_ELEV,
                                height: cfg.h * PPM_ELEV
                            }}
                            title={`${cfg.label} (${projWidth}m x ${cfg.h}m)`}
                        >
                            <span>{cfg.label}</span>
                            <span className="text-[6px] opacity-60">{projWidth}m</span>
                        </div>
                    );
                })}
            </div>
        );
    };

    return (
        <div className="w-full h-full overflow-auto bg-gray-50 p-8 flex flex-col items-center gap-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Internal Elevations</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="flex flex-col items-center gap-2">
                    {renderWallElevation('North')}
                </div>
                <div className="flex flex-col items-center gap-2">
                    {renderWallElevation('South')}
                </div>
                <div className="flex flex-col items-center gap-2">
                    {renderWallElevation('West')}
                </div>
                <div className="flex flex-col items-center gap-2">
                    {renderWallElevation('East')}
                </div>
            </div>
        </div>
    );
};

// --- Helper: Convert Quote to Room ---
const parseQuoteToRoom = (project: Project): RoomState => {
    const roomW = 4;
    const roomD = 4;
    const room: RoomState = {
        id: generateId(),
        name: 'Visualized Quote',
        minX: 0, maxX: roomW,
        minY: 0, maxY: roomD,
        height: 2.5,
        elements: [],
        floorFinish: 'Tile',
        wallFinish: 'Paint'
    };

    const addedTypesCount: Record<string, number> = {};
    const elements: PlacedElement[] = [];

    // Helper to get position
    const getPos = () => {
        const count = elements.length;
        const cols = 4;
        const row = Math.floor(count / cols);
        const col = count % cols;
        // Space them out in a grid with some margin
        const spacing = 0.8;
        const margin = 0.5;
        const x = margin + (col * spacing);
        const y = margin + (row * spacing);
        
        // Wrap if exceeds room dimensions (simple logic)
        return { 
            x: Math.min(x, roomW - 0.5), 
            y: Math.min(y, roomD - 0.5) 
        };
    };

    const checkAndAdd = (desc: string) => {
        const lowerDesc = desc.toLowerCase();
        let matchedType: ElementType | null = null;

        // Keyword Matching
        if (lowerDesc.includes('toilet') || lowerDesc.includes('wc')) matchedType = 'Toilet';
        else if (lowerDesc.includes('basin') || lowerDesc.includes('sink')) matchedType = 'Basin';
        else if (lowerDesc.includes('bath')) matchedType = 'Bath';
        else if (lowerDesc.includes('shower') || lowerDesc.includes('tray')) matchedType = 'Shower';
        else if (lowerDesc.includes('kitchen') || lowerDesc.includes('unit') || lowerDesc.includes('cabinet')) matchedType = 'KitchenUnit';
        else if (lowerDesc.includes('radiator') || lowerDesc.includes('towel')) matchedType = 'Radiator';
        else if (lowerDesc.includes('boiler')) matchedType = 'Boiler';
        else if (lowerDesc.includes('window')) matchedType = 'Window';
        else if (lowerDesc.includes('door')) matchedType = 'Door';
        else if (lowerDesc.includes('socket')) matchedType = 'Socket';
        else if (lowerDesc.includes('switch')) matchedType = 'Switch';
        else if (lowerDesc.includes('spot') || lowerDesc.includes('downlight')) matchedType = 'Spotlight';
        else if (lowerDesc.includes('vanity')) matchedType = 'Vanity';
        else if (lowerDesc.includes('mirror')) matchedType = 'Mirror';
        else if (lowerDesc.includes('niche')) matchedType = 'Niche';

        if (matchedType) {
            const cfg = ELEMENT_CONFIG[matchedType];
            const pos = getPos();
            elements.push({
                id: generateId(),
                type: matchedType,
                x: pos.x,
                y: pos.y,
                z: cfg.defZ,
                rotation: 0,
                width: cfg.w,
                depth: cfg.d,
                height: cfg.h
            });
        }
    };

    // Iterate through sections/items
    project.sections.forEach(section => {
        section.items.forEach(item => {
            // Add based on quantity (capped at 10 reasonable limit per item to prevent explosion)
            const qty = Math.min(item.quantity, 5); 
            for(let i=0; i<qty; i++) {
                checkAndAdd(item.description);
            }
        });
    });

    room.elements = elements;
    return room;
};

// --- Main App Component ---

const OnSiteBuilder: React.FC<OnSiteBuilderProps> = ({ businessDetails, existingProject, onSave, onClose }) => {
  const [activeRoom, setActiveRoom] = useState<RoomState | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('2D');
  const [activeElementId, setActiveElementId] = useState<string | null>(null);
  const [projectName, setProjectName] = useState("New Quote");
  const [activeCategory, setActiveCategory] = useState<ElementCategory>('Sanitary');
  const [roomType, setRoomType] = useState('Bathroom');
  
  // 2D Interaction State
  const [dragState, setDragState] = useState<{ type: 'WALL' | 'ELEMENT' | 'PAN', id?: string, side?: WallSide, startX: number, startY: number, initVal?: any } | null>(null);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const canvasRef = useRef<HTMLDivElement>(null);

  // Init
  useEffect(() => {
      if (existingProject?.roomData) {
          setActiveRoom(existingProject.roomData);
          setProjectName(existingProject.clientName);
      } else if (existingProject) {
          // If project exists but no room data, reverse engineer it
          const generatedRoom = parseQuoteToRoom(existingProject);
          setActiveRoom(generatedRoom);
          setProjectName(existingProject.clientName);
      } else if (!activeRoom) {
          initializeRoom('Bathroom');
      }
  }, [existingProject]);

  // Center room logic
  useEffect(() => {
      if (activeRoom && canvasRef.current) {
          // Center of room in world coords:
          const cx = (activeRoom.minX + activeRoom.maxX) / 2 * PPM;
          const cy = (activeRoom.minY + activeRoom.maxY) / 2 * PPM;
          setPan({ x: -cx, y: -cy });
      }
  }, [activeRoom?.id]); // Only re-center on room init/switch

  const initializeRoom = (type: string) => {
      setRoomType(type);
      const id = generateId();
      let room: RoomState = { id, name: type, minX: 0, maxX: 4, minY: 0, maxY: 3, height: 2.5, elements: [], floorFinish: 'Tile', wallFinish: 'Paint' };
      
      if (type === 'Bathroom') {
          room.maxX = 3; room.maxY = 2.5;
          room.elements = [
              { id: generateId(), type: 'Shower', x: 0.5, y: 0.5, z: 0.025, rotation: 0, width: 0.9, depth: 0.9, height: 0.05 },
              { id: generateId(), type: 'Toilet', x: 1.5, y: 0.4, z: 0.225, rotation: 0, width: 0.4, depth: 0.65, height: 0.45 },
              { id: generateId(), type: 'Basin', x: 2.5, y: 0.3, z: 0.85, rotation: 0, width: 0.6, depth: 0.45, height: 0.15 }
          ];
      } else if (type === 'Kitchen') {
          room.maxX = 4; room.maxY = 3;
          room.elements = [
              { id: generateId(), type: 'KitchenUnit', x: 0.3, y: 0.3, z: 0.45, rotation: 0, width: 0.6, depth: 0.6, height: 0.9 },
              { id: generateId(), type: 'KitchenUnit', x: 0.9, y: 0.3, z: 0.45, rotation: 0, width: 0.6, depth: 0.6, height: 0.9 },
              { id: generateId(), type: 'KitchenUnit', x: 1.5, y: 0.3, z: 0.45, rotation: 0, width: 0.6, depth: 0.6, height: 0.9 }
          ];
      } else {
          room.maxX = 4; room.maxY = 4;
          room.elements = [];
      }
      setActiveRoom(room);
  };

  // --- Logic ---

  const addElement = (type: ElementType) => {
      if (!activeRoom) return;
      const cfg = ELEMENT_CONFIG[type];
      const roomW = activeRoom.maxX - activeRoom.minX;
      const roomD = activeRoom.maxY - activeRoom.minY;
      
      const newEl: PlacedElement = {
          id: generateId(),
          type,
          x: activeRoom.minX + roomW/2,
          y: activeRoom.minY + roomD/2,
          z: cfg.defZ, // Height from floor center
          rotation: 0,
          width: cfg.w, depth: cfg.d, height: cfg.h
      };
      setActiveRoom(prev => prev ? { ...prev, elements: [...prev.elements, newEl] } : null);
      setActiveElementId(newEl.id);
  };

  const updateElement = (id: string, updates: Partial<PlacedElement>) => {
      setActiveRoom(prev => prev ? { ...prev, elements: prev.elements.map(e => e.id === id ? { ...e, ...updates } : e) } : null);
  };

  const deleteElement = () => {
      if(activeElementId) {
          setActiveRoom(prev => prev ? { ...prev, elements: prev.elements.filter(e => e.id !== activeElementId) } : null);
          setActiveElementId(null);
      }
  };

  // --- 2D Interaction Handlers ---

  const handlePointerDown = (e: React.PointerEvent, type: 'WALL' | 'ELEMENT' | 'PAN', idOrSide?: string) => {
      e.stopPropagation();
      e.preventDefault();
      
      if (type === 'ELEMENT' && idOrSide) {
          setActiveElementId(idOrSide);
          const el = activeRoom?.elements.find(e => e.id === idOrSide);
          if (el) setDragState({ type, id: idOrSide, startX: e.clientX, startY: e.clientY, initVal: { x: el.x, y: el.y } });
      } else if (type === 'WALL' && idOrSide) {
          let initVal = 0;
          if (idOrSide === 'North') initVal = activeRoom!.minY;
          if (idOrSide === 'South') initVal = activeRoom!.maxY;
          if (idOrSide === 'West') initVal = activeRoom!.minX;
          if (idOrSide === 'East') initVal = activeRoom!.maxX;
          setDragState({ type, side: idOrSide as WallSide, startX: e.clientX, startY: e.clientY, initVal });
      } else if (type === 'PAN') {
          setDragState({ type, startX: e.clientX, startY: e.clientY, initVal: { ...pan } });
      }
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
      if (!dragState || !activeRoom) return;
      const scale = PPM * zoom;
      const deltaX = (e.clientX - dragState.startX) / scale;
      const deltaY = (e.clientY - dragState.startY) / scale;

      if (dragState.type === 'WALL' && dragState.side) {
          let updates: Partial<RoomState> = {};
          if (dragState.side === 'North') updates.minY = Math.min(activeRoom.maxY - 0.5, dragState.initVal + deltaY);
          if (dragState.side === 'South') updates.maxY = Math.max(activeRoom.minY + 0.5, dragState.initVal + deltaY);
          if (dragState.side === 'West') updates.minX = Math.min(activeRoom.maxX - 0.5, dragState.initVal + deltaX);
          if (dragState.side === 'East') updates.maxX = Math.max(activeRoom.minX + 0.5, dragState.initVal + deltaX);
          setActiveRoom({ ...activeRoom, ...updates });
      } else if (dragState.type === 'ELEMENT' && dragState.id) {
          let newX = dragState.initVal.x + deltaX;
          let newY = dragState.initVal.y + deltaY;
          // Simple wall snapping
          const snap = 0.2;
          if (Math.abs(newX - activeRoom.minX) < snap) newX = activeRoom.minX;
          if (Math.abs(newX - activeRoom.maxX) < snap) newX = activeRoom.maxX;
          if (Math.abs(newY - activeRoom.minY) < snap) newY = activeRoom.minY;
          if (Math.abs(newY - activeRoom.maxY) < snap) newY = activeRoom.maxY;
          
          updateElement(dragState.id, { x: newX, y: newY });
      } else if (dragState.type === 'PAN') {
          setPan({ x: dragState.initVal.x + (e.clientX - dragState.startX), y: dragState.initVal.y + (e.clientY - dragState.startY) });
      }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
      setDragState(null);
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
  };

  // --- Quote Generation ---

  const generateProject = () => {
      if (!activeRoom) return;
      const w = activeRoom.maxX - activeRoom.minX;
      const l = activeRoom.maxY - activeRoom.minY;
      const area = w * l;
      
      const items: any[] = [];
      // 1. Prelims
      items.push({ id: generateId(), description: `Room Preparation (${area.toFixed(1)}m2)`, quantity: area, unit: 'm2', unitCost: 35, markupPercent: 20, type: LineItemType.LABOR });
      
      // 2. Elements
      activeRoom.elements.forEach(el => {
          const cfg = ELEMENT_CONFIG[el.type];
          if (cfg.category === 'Sanitary') {
              items.push({ id: generateId(), description: `Install ${cfg.label}`, quantity: 1, unit: 'item', unitCost: 450, markupPercent: 20, type: LineItemType.LABOR });
              items.push({ id: generateId(), description: `Supply ${cfg.label}`, quantity: 1, unit: 'item', unitCost: 250, markupPercent: 20, type: LineItemType.MATERIAL });
          } else if (cfg.category === 'Electrical') {
              items.push({ id: generateId(), description: `Install ${cfg.label}`, quantity: 1, unit: 'item', unitCost: 65, markupPercent: 20, type: LineItemType.SUBCONTRACTOR });
          } else if (cfg.category === 'Furniture') {
              items.push({ id: generateId(), description: `Install ${cfg.label}`, quantity: 1, unit: 'item', unitCost: 150, markupPercent: 20, type: LineItemType.LABOR });
          }
      });

      const section: Section = { id: generateId(), name: 'Main Scope (Design)', description: 'Generated from 3D Design', items };
      
      // If updating, merge into existing
      let newProject: Project;
      
      if (existingProject) {
          // Remove old "Main Scope (Design)" sections to avoid dupes or update logic
          const otherSections = existingProject.sections.filter(s => s.name !== 'Main Scope (Design)');
          newProject = {
              ...existingProject,
              clientName: projectName, // Allow renaming
              lastModified: new Date(),
              sections: [section, ...otherSections],
              roomData: activeRoom,
              source: 'OnSiteBuilder'
          };
      } else {
          newProject = {
              id: generateId(),
              clientName: projectName,
              address: '',
              description: `Design: ${activeRoom.name}`,
              status: 'Draft',
              lastModified: new Date(),
              sections: [section],
              currencySymbol: businessDetails.country === 'ES' ? '€' : '£',
              vatRate: 20,
              country: businessDetails.country,
              quoteDate: new Date().toISOString(),
              salesManager: businessDetails.defaultSalesManager || '',
              projectNotes: '',
              additionalNotes: '',
              labourRates: [],
              profitMargins: {material: 20, labor: 20, plant: 15, subcontractor: 15},
              clientDetails: { name: '', phone: '', email: '', addressLine1: '', addressLine2: '', townCity: '', county: '', postcode: '' },
              accessCost: 0, accessCostDescription: '', locationCost: 0, locationCostDescription: '', attachments: [],
              source: 'OnSiteBuilder',
              roomData: activeRoom
          };
      }
      
      onSave(newProject);
      onClose();
  };

  const renderRoomTypeButton = (type: string, icon: React.ReactNode) => (
      <button
          key={type}
          onClick={() => initializeRoom(type)}
          className={`flex flex-col items-center justify-center p-3 rounded-lg border transition-all ${roomType === type ? 'bg-black text-white border-black shadow-md scale-[1.02]' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400 hover:bg-gray-50'}`}
      >
          {icon}
          <span className="text-[9px] font-bold mt-1.5 uppercase tracking-wide">{type}</span>
      </button>
  );

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col font-sans select-none overflow-hidden animate-in fade-in duration-300">
       
       {/* --- Top Bar --- */}
       <div className="h-16 border-b border-gray-200 flex items-center justify-between px-6 bg-white z-30 shadow-sm">
           <div className="flex items-center gap-6">
               <h1 className="text-xl font-bold tracking-widest text-gray-900 flex items-center gap-2">
                   <Box className="text-black" strokeWidth={2}/> OBLISK <span className="font-light text-gray-400">VISUAL QUOTE</span>
               </h1>
               <div className="h-8 w-px bg-gray-200"></div>
               <div className="flex bg-gray-100 p-1 rounded-lg">
                   <button onClick={() => setViewMode('2D')} className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-xs font-bold transition-all ${viewMode === '2D' ? 'bg-white shadow text-black' : 'text-gray-500 hover:text-gray-900'}`}><LayoutTemplate size={14}/> 2D PLAN</button>
                   <button onClick={() => setViewMode('3D')} className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-xs font-bold transition-all ${viewMode === '3D' ? 'bg-white shadow text-black' : 'text-gray-500 hover:text-gray-900'}`}><Box size={14}/> 3D VIEW</button>
                   <button onClick={() => setViewMode('ELEVATION')} className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-xs font-bold transition-all ${viewMode === 'ELEVATION' ? 'bg-white shadow text-black' : 'text-gray-500 hover:text-gray-900'}`}><Monitor size={14}/> ELEVATION</button>
               </div>
           </div>
           
           <div className="flex items-center gap-4">
               <input value={projectName} onChange={(e) => setProjectName(e.target.value)} className="text-right font-bold text-sm border-none bg-transparent focus:ring-0 placeholder-gray-300 p-0 w-40" placeholder="Quote Name" />
               <button onClick={generateProject} className="bg-black hover:bg-gray-800 text-white px-6 py-2 rounded-lg font-bold text-xs shadow-lg transition-transform hover:scale-105 flex items-center gap-2">{existingProject ? 'Update Quote' : 'Create Quote'} <ArrowRight size={14}/></button>
               <button onClick={onClose} className="p-2 hover:bg-red-50 text-gray-400 hover:text-red-500 rounded-full transition-colors"><X size={20}/></button>
           </div>
       </div>

       <div className="flex-1 flex overflow-hidden">
           
           {/* --- Wide Left Sidebar (Library) - Reduced width to w-64 --- */}
           <div className="w-64 bg-white border-r border-gray-200 flex flex-col z-20 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
               
               {/* Room Type Selector Section */}
               <div className="p-4 border-b border-gray-100 bg-gray-50">
                   <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Select Room Type</h3>
                   <div className="grid grid-cols-2 gap-2">
                       {renderRoomTypeButton('Bathroom', <Bath size={18} />)}
                       {renderRoomTypeButton('Kitchen', <Utensils size={18} />)}
                       {renderRoomTypeButton('Living Room', <Sofa size={18} />)}
                       {renderRoomTypeButton('Bedroom', <BedDouble size={18} />)}
                       {renderRoomTypeButton('Empty Room', <LayoutTemplate size={18} />)}
                   </div>
               </div>

               <div className="p-4 border-b border-gray-100 bg-white">
                   <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Item Library</h3>
                   <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                       {['Sanitary', 'Furniture', 'Structural', 'Electrical'].map(cat => (
                           <button 
                               key={cat} 
                               onClick={() => setActiveCategory(cat as ElementCategory)}
                               className={`px-3 py-1.5 rounded-md text-[10px] font-bold uppercase whitespace-nowrap transition-colors border ${activeCategory === cat ? 'bg-black text-white border-black' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'}`}
                           >
                               {cat}
                           </button>
                       ))}
                   </div>
               </div>
               
               <div className="flex-1 overflow-y-auto p-4 bg-white">
                   <div className="grid grid-cols-2 gap-3">
                       {Object.entries(ELEMENT_CONFIG).filter(([_, cfg]) => cfg.category === activeCategory).map(([type, cfg]) => (
                           <button 
                                key={type} 
                                onClick={() => addElement(type as ElementType)} 
                                className="flex flex-col items-center p-3 rounded-xl border border-gray-200 bg-white hover:border-black hover:shadow-md transition-all group text-center relative overflow-hidden"
                           >
                               <div className="w-12 h-12 mb-2 flex items-center justify-center group-hover:scale-110 transition-transform">
                                   <SvgBlock type={type as ElementType} width={40} depth={40} color="#e5e7eb" />
                               </div>
                               <span className="text-[10px] font-bold text-gray-700 group-hover:text-black leading-tight">{cfg.label}</span>
                               <div className="text-[9px] text-gray-400 mt-0.5">{cfg.w}x{cfg.d}m</div>
                           </button>
                       ))}
                   </div>
               </div>
           </div>

           {/* --- Main Viewport --- */}
           <div className="flex-1 relative bg-[#f9fafb] overflow-hidden" ref={canvasRef}>
               
               {/* 2D Mode */}
               {viewMode === '2D' && activeRoom && (
                   <div 
                        className="w-full h-full relative cursor-crosshair overflow-hidden"
                        onPointerDown={(e) => handlePointerDown(e, 'PAN')}
                        onPointerMove={handlePointerMove}
                        onPointerUp={handlePointerUp}
                   >
                       {/* Grid Background - Engineering style */}
                       <div className="absolute inset-[-4000px] opacity-20 pointer-events-none" 
                            style={{ 
                                backgroundImage: `linear-gradient(#cbd5e1 1px, transparent 1px), linear-gradient(90deg, #cbd5e1 1px, transparent 1px)`, 
                                backgroundSize: `${PPM}px ${PPM}px`, // 1m grid
                                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`
                            }} 
                       />
                       
                       {/* Center Wrapper */}
                       <div className="absolute left-1/2 top-1/2 transition-transform duration-75 ease-out" style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom}) translate(-50%, -50%)` }}>
                           
                           {/* CAD Dimensions */}
                           <div className="absolute pointer-events-none" style={{ top: -50, left: activeRoom.minX * PPM, width: (activeRoom.maxX - activeRoom.minX) * PPM, height: 40 }}>
                               <DimensionLine start={0} end={(activeRoom.maxX - activeRoom.minX) * PPM} offset={20} text={`${(activeRoom.maxX - activeRoom.minX).toFixed(2)}m`} />
                           </div>
                           <div className="absolute pointer-events-none" style={{ top: activeRoom.minY * PPM, left: (activeRoom.minX * PPM) - 50, width: 40, height: (activeRoom.maxY - activeRoom.minY) * PPM }}>
                               <DimensionLine start={0} end={(activeRoom.maxY - activeRoom.minY) * PPM} offset={20} text={`${(activeRoom.maxY - activeRoom.minY).toFixed(2)}m`} vertical />
                           </div>

                           {/* Floor */}
                           <div className="absolute bg-white border border-gray-300 shadow-sm"
                                style={{
                                    left: activeRoom.minX * PPM, top: activeRoom.minY * PPM,
                                    width: (activeRoom.maxX - activeRoom.minX) * PPM,
                                    height: (activeRoom.maxY - activeRoom.minY) * PPM,
                                }}
                           >
                               {/* Hatch Pattern */}
                               {activeRoom.floorFinish === 'Tile' && <div className="absolute inset-0 opacity-10" style={{backgroundImage: `radial-gradient(#000 1px, transparent 1px)`, backgroundSize: '10px 10px'}}></div>}
                           </div>

                           {/* Walls (Rayon Style: Poché / Solid Fill) */}
                           <div className="pointer-events-none">
                               {/* North */}
                               <div className="absolute bg-[#1a1a1a] pointer-events-auto cursor-ns-resize hover:bg-blue-600 transition-colors"
                                    style={{ left: activeRoom.minX * PPM, top: (activeRoom.minY - WALL_THICKNESS) * PPM, width: (activeRoom.maxX - activeRoom.minX) * PPM, height: WALL_THICKNESS * PPM }}
                                    onPointerDown={(e) => handlePointerDown(e, 'WALL', 'North')} />
                               {/* South */}
                               <div className="absolute bg-[#1a1a1a] pointer-events-auto cursor-ns-resize hover:bg-blue-600 transition-colors"
                                    style={{ left: activeRoom.minX * PPM, top: activeRoom.maxY * PPM, width: (activeRoom.maxX - activeRoom.minX) * PPM, height: WALL_THICKNESS * PPM }}
                                    onPointerDown={(e) => handlePointerDown(e, 'WALL', 'South')} />
                               {/* West */}
                               <div className="absolute bg-[#1a1a1a] pointer-events-auto cursor-ew-resize hover:bg-blue-600 transition-colors"
                                    style={{ left: (activeRoom.minX - WALL_THICKNESS) * PPM, top: (activeRoom.minY - WALL_THICKNESS) * PPM, width: WALL_THICKNESS * PPM, height: ((activeRoom.maxY - activeRoom.minY) + (WALL_THICKNESS*2)) * PPM }}
                                    onPointerDown={(e) => handlePointerDown(e, 'WALL', 'West')} />
                               {/* East */}
                               <div className="absolute bg-[#1a1a1a] pointer-events-auto cursor-ew-resize hover:bg-blue-600 transition-colors"
                                    style={{ left: activeRoom.maxX * PPM, top: (activeRoom.minY - WALL_THICKNESS) * PPM, width: WALL_THICKNESS * PPM, height: ((activeRoom.maxY - activeRoom.minY) + (WALL_THICKNESS*2)) * PPM }}
                                    onPointerDown={(e) => handlePointerDown(e, 'WALL', 'East')} />
                           </div>

                           {/* Elements */}
                           {activeRoom.elements.map(el => {
                               const cfg = ELEMENT_CONFIG[el.type];
                               const isSelected = activeElementId === el.id;
                               return (
                                   <div
                                       key={el.id}
                                       className={`absolute z-20 flex items-center justify-center cursor-move transition-all group ${isSelected ? 'ring-2 ring-blue-500 shadow-xl' : 'hover:shadow-md'}`}
                                       style={{
                                           left: el.x * PPM, top: el.y * PPM,
                                           width: cfg.w * PPM, height: cfg.d * PPM,
                                           transform: `translate(-50%, -50%) rotate(${el.rotation}deg)`,
                                       }}
                                       onPointerDown={(e) => handlePointerDown(e, 'ELEMENT', el.id)}
                                   >
                                       {/* Use SVG Block */}
                                       <SvgBlock type={el.type} width={cfg.w * PPM} depth={cfg.d * PPM} color={isSelected ? "#eff6ff" : cfg.color} />
                                       
                                       {isSelected && (
                                           <div className="absolute -top-8 bg-gray-900 text-white p-1.5 rounded-md cursor-pointer hover:bg-black shadow-sm z-50 flex gap-1"
                                                onClick={(e) => e.stopPropagation()}>
                                               <RotateCw size={12} onClick={() => updateElement(el.id, { rotation: (el.rotation + 90) % 360 })}/>
                                               <Trash2 size={12} className="text-red-300 hover:text-red-500 ml-1" onClick={deleteElement}/>
                                           </div>
                                       )}
                                   </div>
                               );
                           })}
                       </div>
                       
                       {/* 2D Controls */}
                       <div className="absolute bottom-8 right-8 flex gap-2 pointer-events-auto bg-white p-1.5 rounded-lg shadow-lg border border-gray-100">
                           <button onClick={() => setZoom(1)} className="p-2 hover:bg-gray-100 rounded text-gray-600 border-r border-gray-100" title="Reset Zoom"><Maximize size={18}/></button>
                           <button onClick={() => setZoom(z => Math.max(0.5, z - 0.1))} className="p-2 hover:bg-gray-100 rounded text-gray-600"><ZoomOut size={18}/></button>
                           <button onClick={() => setZoom(z => Math.min(2, z + 0.1))} className="p-2 hover:bg-gray-100 rounded text-gray-600"><ZoomIn size={18}/></button>
                       </div>
                   </div>
               )}

               {/* 3D Mode */}
               {viewMode === '3D' && activeRoom && (
                   <ThreeView room={activeRoom} activeElementId={activeElementId} />
               )}

               {/* Elevation Mode (Detailed) */}
               {viewMode === 'ELEVATION' && activeRoom && (
                   <ElevationView room={activeRoom} />
               )}

           </div>

           {/* --- Right Properties Panel (Only if selected) --- */}
           {activeElementId && activeRoom && (() => {
               const el = activeRoom.elements.find(e => e.id === activeElementId);
               if(!el) return null;
               const cfg = ELEMENT_CONFIG[el.type];
               
               return (
                   <div className="w-72 bg-white border-l border-gray-200 z-20 flex flex-col shadow-2xl animate-in slide-in-from-right duration-200">
                       <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-white">
                           <div>
                               <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide">{cfg.label}</h3>
                               <p className="text-[10px] text-gray-500 font-medium">{cfg.category}</p>
                           </div>
                           <button onClick={() => setActiveElementId(null)} className="text-gray-400 hover:text-black"><X size={16} /></button>
                       </div>
                       
                       <div className="p-5 space-y-6 overflow-y-auto">
                           {/* Inputs with White Backgrounds as requested */}
                           <div>
                               <label className="text-[10px] font-bold text-gray-400 uppercase block mb-3 tracking-wider">Position</label>
                               <div className="grid grid-cols-2 gap-3">
                                   <div><label className="text-[9px] text-gray-400 block mb-1 font-semibold">X (m)</label><input type="number" step="0.1" value={el.x.toFixed(2)} onChange={(e) => updateElement(el.id, { x: parseFloat(e.target.value) })} className="w-full border border-gray-200 rounded p-2 text-xs font-medium bg-white focus:ring-2 focus:ring-black outline-none transition-all"/></div>
                                   <div><label className="text-[9px] text-gray-400 block mb-1 font-semibold">Y (m)</label><input type="number" step="0.1" value={el.y.toFixed(2)} onChange={(e) => updateElement(el.id, { y: parseFloat(e.target.value) })} className="w-full border border-gray-200 rounded p-2 text-xs font-medium bg-white focus:ring-2 focus:ring-black outline-none transition-all"/></div>
                                   <div><label className="text-[9px] text-gray-400 block mb-1 font-semibold">Elevation</label><input type="number" step="0.1" value={el.z.toFixed(2)} onChange={(e) => updateElement(el.id, { z: parseFloat(e.target.value) })} className="w-full border border-gray-200 rounded p-2 text-xs font-medium bg-white focus:ring-2 focus:ring-black outline-none transition-all"/></div>
                                   <div><label className="text-[9px] text-gray-400 block mb-1 font-semibold">Rotate</label><button onClick={() => updateElement(el.id, { rotation: (el.rotation + 90)%360 })} className="w-full border border-gray-200 rounded p-2 text-xs font-medium bg-white hover:bg-gray-50 flex justify-center items-center gap-2"><RotateCw size={12}/> {el.rotation}°</button></div>
                               </div>
                           </div>

                           <hr className="border-gray-100"/>

                           <div className="space-y-3">
                               <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1 tracking-wider">Configuration</label>
                               <label className="flex items-center gap-3 text-xs font-medium text-gray-700 cursor-pointer p-2.5 hover:bg-gray-50 rounded-lg border border-transparent hover:border-gray-200 transition-colors">
                                   <input type="checkbox" checked={el.relocatePipes || false} onChange={(e) => updateElement(el.id, { relocatePipes: e.target.checked })} className="rounded text-black focus:ring-0 w-4 h-4 border-gray-300"/>
                                   Relocate Plumbing
                               </label>
                               <label className="flex items-center gap-3 text-xs font-medium text-gray-700 cursor-pointer p-2.5 hover:bg-gray-50 rounded-lg border border-transparent hover:border-gray-200 transition-colors">
                                   <input type="checkbox" checked={el.newSupply || false} onChange={(e) => updateElement(el.id, { newSupply: e.target.checked })} className="rounded text-black focus:ring-0 w-4 h-4 border-gray-300"/>
                                   Run New Supplies
                               </label>
                           </div>

                           <button onClick={deleteElement} className="w-full mt-4 py-3 bg-white border border-red-200 text-red-600 rounded-lg text-xs font-bold hover:bg-red-50 flex items-center justify-center gap-2 transition-colors shadow-sm uppercase tracking-wide">
                               <Trash2 size={14}/> Remove Item
                           </button>
                       </div>
                   </div>
               );
           })()}

       </div>
    </div>
  );
};

export default OnSiteBuilder;
