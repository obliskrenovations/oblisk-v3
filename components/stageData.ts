
import { LineItemType, Country } from '../types';

export interface StageInputItem {
  id: string;
  label: string;
  unit: string;
  type: LineItemType;
  defaultValue?: number;
  cost?: number; // Estimated unit cost default
  category?: string;
}

export interface StageConfig {
  [key: string]: {
    complexity?: boolean;
    items: StageInputItem[];
  };
}

const STAGE_CONFIG_UK: StageConfig = {
  "Scaffolding": {
    items: [
      { id: "loading_bay", label: "Loading bay", unit: "each", type: LineItemType.PLANT, cost: 250 },
      { id: "scaffold_len", label: "Scaffold length", unit: "m", type: LineItemType.SUBCONTRACTOR, category: "Scaffolding", cost: 15 },
      { id: "scaffold_lifts", label: "Scaffolding lifts", unit: "lifts", type: LineItemType.SUBCONTRACTOR, category: "Scaffolding", cost: 0 },
      { id: "roof_len", label: "Roof length", unit: "m", type: LineItemType.SUBCONTRACTOR, category: "Temporary roof", cost: 45 },
      { id: "roof_width", label: "Roof width", unit: "m", type: LineItemType.SUBCONTRACTOR, category: "Temporary roof", cost: 0 },
    ]
  },
  "Demolition": {
    items: [
      { id: "demo_garage", label: "Demolish existing brick structure garage/extension", unit: "m2", type: LineItemType.LABOR, cost: 450 },
      { id: "break_slab_100", label: "Break up concrete slab 100mm thick", unit: "m2", type: LineItemType.LABOR, cost: 55 },
      { id: "break_slab_200", label: "Break up concrete slab 200mm thick", unit: "m2", type: LineItemType.LABOR, cost: 85 },
      { id: "break_slab_300", label: "Break up concrete slab 300mm thick", unit: "m2", type: LineItemType.LABOR, cost: 120 },
      { id: "remove_plasterboard", label: "Remove plasterboard and skim", unit: "m2", type: LineItemType.LABOR, cost: 15 },
      { id: "remove_lath", label: "Remove lath and plaster", unit: "m2", type: LineItemType.LABOR, cost: 25 },
      { id: "remove_roof_cov", label: "Remove roof covering", unit: "m2", type: LineItemType.LABOR, cost: 35 },
      { id: "remove_roof_str", label: "Remove roof structure", unit: "m2", type: LineItemType.LABOR, cost: 45 },
      { id: "remove_tiles", label: "Remove ceramic/porcelain tiles", unit: "m2", type: LineItemType.LABOR, cost: 20 },
      { id: "remove_plaster", label: "Remove plaster", unit: "m2", type: LineItemType.LABOR, cost: 18 },
      { id: "opening_single", label: "Form opening/demolish single skin brick wall", unit: "m2", type: LineItemType.LABOR, cost: 140 },
      { id: "opening_double", label: "Form opening/demolish double skin brick wall", unit: "m2", type: LineItemType.LABOR, cost: 240 },
      { id: "remove_stud", label: "Remove stud partition", unit: "m2", type: LineItemType.LABOR, cost: 30 },
      { id: "demo_chimney", label: "Demolish chimney", unit: "stories", type: LineItemType.LABOR, cost: 450 },
      { id: "strip_out", label: "General stripping out", unit: "hours", type: LineItemType.LABOR, cost: 30 },
    ]
  },
  "Foundations": {
    complexity: true,
    items: [
      { id: "excavation_method", label: "Method of excavation (Groundworker & Excavator)", unit: "item", type: LineItemType.PLANT, cost: 0 },
      { id: "spoil_disposal", label: "Method of spoil disposal (Skip)", unit: "item", type: LineItemType.PLANT, cost: 0 },
      { id: "found_run", label: "Foundation run", unit: "m", type: LineItemType.LABOR, cost: 250 },
      { id: "found_width", label: "Foundation width", unit: "mm", type: LineItemType.MATERIAL, cost: 0 },
      { id: "found_depth", label: "Foundation depth", unit: "mm", type: LineItemType.MATERIAL, cost: 0 },
      { id: "earth_support", label: "Include earthwork supports to side of trenches", unit: "item", type: LineItemType.PLANT, cost: 500 },
    ]
  },
  "Ground Floor": {
    complexity: true,
    items: [
      { id: "gf_width", label: "Ground floor width", unit: "m", type: LineItemType.MATERIAL, cost: 0 },
      { id: "gf_length", label: "Ground floor length", unit: "m", type: LineItemType.MATERIAL, cost: 0 },
      { id: "reduce_level", label: "Excavate to reduce levels-depth", unit: "mm", type: LineItemType.LABOR, cost: 0 },
      { id: "gf_type", label: "Ground floor type (Block & beam)", unit: "m2", type: LineItemType.MATERIAL, cost: 120 },
      { id: "gf_insulation", label: "Floor Insulation (70mm celotex)", unit: "m2", type: LineItemType.MATERIAL, cost: 35 },
      { id: "screed", label: "Type of screed (Sand/Cement with fibres)", unit: "m2", type: LineItemType.SUBCONTRACTOR, cost: 25 },
      { id: "mesh", label: "Mesh reinforcement", unit: "m2", type: LineItemType.MATERIAL, cost: 8 },
    ]
  },
  "Walls (Below DPC)": {
    complexity: true,
    items: [
      { id: "cavity_len", label: "Cavity wall length", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "cavity_height", label: "Cavity wall height to DPC", unit: "mm", type: LineItemType.LABOR, cost: 0 },
      { id: "internal_len", label: "Internal wall length", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "internal_height", label: "Internal wall height to DPC", unit: "mm", type: LineItemType.LABOR, cost: 0 },
      { id: "ext_outer", label: "External wall outer skin (Facing brick)", unit: "m2", type: LineItemType.MATERIAL, cost: 65 },
      { id: "ext_cavity", label: "External wall cavity width (100mm)", unit: "m2", type: LineItemType.MATERIAL, cost: 0 },
      { id: "ext_inner", label: "External wall inner skin (Engineering brick)", unit: "m2", type: LineItemType.MATERIAL, cost: 75 },
    ]
  },
  "Walls (Above DPC)": {
    complexity: true,
    items: [
      { id: "wall_len", label: "Wall length", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "wall_height", label: "Wall height", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "wall_starter", label: "Wall starter", unit: "m", type: LineItemType.MATERIAL, cost: 15 },
      { id: "coping", label: "Coping stones", unit: "m", type: LineItemType.MATERIAL, cost: 45 },
      { id: "outer_skin", label: "Outer skin (Facing brick)", unit: "m2", type: LineItemType.MATERIAL, cost: 65 },
      { id: "cavity_ins", label: "Cavity (100mm Dritherm 37)", unit: "m2", type: LineItemType.MATERIAL, cost: 12 },
      { id: "inner_skin", label: "Inner skin (100mm lightweight block)", unit: "m2", type: LineItemType.MATERIAL, cost: 35 },
      { id: "inner_finish", label: "Inner face finish (Dryline + Skim)", unit: "m2", type: LineItemType.SUBCONTRACTOR, cost: 28 },
      { id: "decoration", label: "Add decoration?", unit: "m2", type: LineItemType.LABOR, cost: 15 },
      { id: "chimney", label: "Chimney flue/stack up to 9m high", unit: "chminey(s)", type: LineItemType.LABOR, cost: 1200 },
    ]
  },
  "Internal Stud Walls": {
    items: [
      { id: "stud_len", label: "Wall length", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "stud_height", label: "Wall height", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "stud_face1", label: "Wall face 1 finish (15mm plaster+skim)", unit: "m2", type: LineItemType.SUBCONTRACTOR, cost: 30 },
      { id: "stud_dec1", label: "Add decoration to face 1?", unit: "m2", type: LineItemType.LABOR, cost: 12 },
      { id: "stud_face2", label: "Wall face 2 finish (15mm plaster+skim)", unit: "m2", type: LineItemType.SUBCONTRACTOR, cost: 30 },
      { id: "stud_dec2", label: "Add decoration to face 2?", unit: "m2", type: LineItemType.LABOR, cost: 12 },
    ]
  },
  "Internal Block Walls": {
    items: [
      { id: "block_len", label: "Wall length", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "block_height", label: "Wall height", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "block_type", label: "Blocks (100mm lightweight)", unit: "m2", type: LineItemType.MATERIAL, cost: 35 },
      { id: "block_face1", label: "Wall face 1 finish (15mm plaster+skim)", unit: "m2", type: LineItemType.SUBCONTRACTOR, cost: 30 },
      { id: "block_dec1", label: "Add decoration to face 1?", unit: "m2", type: LineItemType.LABOR, cost: 12 },
      { id: "block_face2", label: "Wall face 2 finish (15mm plaster+skim)", unit: "m2", type: LineItemType.SUBCONTRACTOR, cost: 30 },
      { id: "block_dec2", label: "Add decoration to face 2?", unit: "m2", type: LineItemType.LABOR, cost: 12 },
    ]
  },
  "Pitched Roof": {
    complexity: true,
    items: [
      { id: "roof_width", label: "Roof width (both faces)", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "slope_len", label: "Length of roof slope", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "ridge_len", label: "Length of ridge", unit: "m", type: LineItemType.MATERIAL, cost: 45 },
      { id: "rafter_centres", label: "Rafter centers", unit: "mm", type: LineItemType.LABOR, cost: 0 },
      { id: "double_rafters", label: "Quantity of double rafters", unit: "rafters", type: LineItemType.LABOR, cost: 50 },
      { id: "hips_no", label: "Number of hips", unit: "hips", type: LineItemType.LABOR, cost: 0 },
      { id: "hip_len", label: "Hip length", unit: "m", type: LineItemType.LABOR, cost: 55 },
      { id: "valleys_no", label: "Number of valleys", unit: "valleys", type: LineItemType.LABOR, cost: 0 },
      { id: "valley_len", label: "Valley length", unit: "m", type: LineItemType.LABOR, cost: 65 },
      { id: "lead_len", label: "Length of lead (Flashing & Box Gutter)", unit: "m", type: LineItemType.MATERIAL, cost: 65 },
      { id: "roof_cover", label: "Roof covering (Tiles/Slate)", unit: "m2", type: LineItemType.SUBCONTRACTOR, cost: 65 },
      { id: "roof_sheath", label: "Roof sheathing (18mm ply + battens)", unit: "m2", type: LineItemType.MATERIAL, cost: 28 },
    ]
  },
  "Flat Roof": {
    complexity: true,
    items: [
      { id: "flat_width", label: "Roof width", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "flat_span", label: "Roof span", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "double_joists", label: "Quantity of double joists", unit: "joists", type: LineItemType.LABOR, cost: 40 },
      { id: "joist_centres", label: "Joist centers", unit: "mm", type: LineItemType.LABOR, cost: 0 },
      { id: "decking_layers", label: "Number of decking layers (18mm OSB)", unit: "layers", type: LineItemType.LABOR, cost: 0 },
      { id: "insulation", label: "Roof insulation (150mm celotex)", unit: "m2", type: LineItemType.MATERIAL, cost: 45 },
      { id: "covering", label: "Roof covering (GRP fibreglass)", unit: "m2", type: LineItemType.SUBCONTRACTOR, cost: 90 },
      { id: "lead_len", label: "Length of lead flashing", unit: "m", type: LineItemType.MATERIAL, cost: 45 },
      { id: "plasterboard", label: "Ceiling plasterboard (12.5mm)", unit: "m2", type: LineItemType.SUBCONTRACTOR, cost: 25 },
      { id: "decoration", label: "Add decoration?", unit: "m2", type: LineItemType.LABOR, cost: 12 },
    ]
  },
  "Fascias, Soffits & Guttering": {
    items: [
      { id: "upvc_facia_5m", label: "150mm upvc facia white 5m", unit: "units", type: LineItemType.MATERIAL, cost: 35 },
      { id: "upvc_corner_ext", label: "Upvc facia external corner white", unit: "units", type: LineItemType.MATERIAL, cost: 12 },
      { id: "upvc_corner_int", label: "Upvc facia Internal corner white", unit: "units", type: LineItemType.MATERIAL, cost: 12 },
      { id: "upvc_union", label: "Upvc facia union white", unit: "units", type: LineItemType.MATERIAL, cost: 8 },
      { id: "upvc_soffit_5m", label: "150mm upvc soffit white 5m", unit: "units", type: LineItemType.MATERIAL, cost: 30 },
      { id: "h_section", label: "H section 5m white", unit: "units", type: LineItemType.MATERIAL, cost: 15 },
      { id: "timber_facia", label: "Timber fascias (20x145mm)", unit: "m", type: LineItemType.MATERIAL, cost: 22 },
      { id: "timber_dec", label: "Add decoration to timber fascia?", unit: "m", type: LineItemType.LABOR, cost: 8 },
      { id: "timber_soffit_len", label: "Timber soffit length", unit: "m", type: LineItemType.MATERIAL, cost: 18 },
      { id: "timber_soffit_dec", label: "Add decoration to timber soffit?", unit: "m", type: LineItemType.LABOR, cost: 8 },
      { id: "gutter_4m", label: "1/2 round gutter 112mm x 4m black", unit: "units", type: LineItemType.MATERIAL, cost: 18 },
      { id: "gutter_parts", label: "Gutter fittings allowance (Union, Stopend, etc)", unit: "units", type: LineItemType.MATERIAL, cost: 50 },
      { id: "downpipe_4m", label: "Round downpipe 68mm x 4m black", unit: "units", type: LineItemType.MATERIAL, cost: 15 },
      { id: "downpipe_parts", label: "Downpipe fittings allowance (Offset, Shoe, Clip)", unit: "units", type: LineItemType.MATERIAL, cost: 40 },
    ]
  },
  "Ceilings": {
    complexity: true,
    items: [
      { id: "ceil_len", label: "Length of ceiling", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "ceil_span", label: "Span of ceiling", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "double_joists", label: "Quantity of double joists", unit: "joists", type: LineItemType.LABOR, cost: 40 },
      { id: "joist_centres", label: "Centers of ceiling joists", unit: "mm", type: LineItemType.LABOR, cost: 0 },
      { id: "ceil_type", label: "Type of ceiling (Timber joists 44x100)", unit: "m2", type: LineItemType.MATERIAL, cost: 45 },
      { id: "insulation", label: "Loft insulation (200mm + 100mm)", unit: "m2", type: LineItemType.MATERIAL, cost: 18 },
      { id: "plasterboard", label: "Ceiling plasterboard (12.5mm)", unit: "m2", type: LineItemType.SUBCONTRACTOR, cost: 25 },
      { id: "decoration", label: "Add decoration?", unit: "m2", type: LineItemType.LABOR, cost: 12 },
    ]
  },
  "Floor Joists": {
    complexity: true,
    items: [
      { id: "floor_len", label: "Floor length", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "floor_span", label: "Floor width/span", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "double_joists", label: "Quantity of double joists", unit: "joists", type: LineItemType.LABOR, cost: 40 },
      { id: "joist_centres", label: "Joist centers", unit: "mm", type: LineItemType.LABOR, cost: 0 },
      { id: "flooring_type", label: "Type of flooring (18mm T&G Chipboard)", unit: "m2", type: LineItemType.MATERIAL, cost: 18 },
      { id: "acoustic", label: "Acoustic Insulation (50mm)", unit: "m2", type: LineItemType.MATERIAL, cost: 12 },
      { id: "plasterboard", label: "Floor plasterboarding (12.5mm)", unit: "m2", type: LineItemType.SUBCONTRACTOR, cost: 25 },
      { id: "decoration", label: "Add decoration?", unit: "m2", type: LineItemType.LABOR, cost: 12 },
    ]
  },
  "Joinery": {
    items: [
      { id: "stairs_straight", label: "Straight flight mdf stairs & balustrade", unit: "units", type: LineItemType.SUBCONTRACTOR, cost: 950 },
      { id: "stairs_winder1", label: "Single winder softwood/mdf stairs & balustrade", unit: "units", type: LineItemType.SUBCONTRACTOR, cost: 1400 },
      { id: "stairs_winder2", label: "Double winder softwood/mdf Stairs & balustrade", unit: "units", type: LineItemType.SUBCONTRACTOR, cost: 1800 },
      { id: "balustrade", label: "Additional balustrade", unit: "m", type: LineItemType.LABOR, cost: 120 },
      { id: "door_lining", label: "132mm door lining and stop set softwood", unit: "units", type: LineItemType.MATERIAL, cost: 55 },
      { id: "door_lining_oak", label: "Door lining set oak veneer", unit: "units", type: LineItemType.MATERIAL, cost: 85 },
      { id: "architrave", label: "MDF primed chamfered architrave", unit: "m", type: LineItemType.MATERIAL, cost: 9 },
      { id: "skirting", label: "MDF primed chamfered skirting", unit: "m", type: LineItemType.MATERIAL, cost: 14 },
      { id: "door_4panel", label: "4 panel primed woodgrain internal door", unit: "Units", type: LineItemType.MATERIAL, cost: 45 },
      { id: "door_oak", label: "Oak veneer internal door", unit: "units", type: LineItemType.MATERIAL, cost: 120 },
      { id: "door_fire", label: "4 Panel Primed Woodgrain Internal Fire Door", unit: "units", type: LineItemType.MATERIAL, cost: 85 },
      { id: "door_fire_oak", label: "Oak veneer internal fire door", unit: "units", type: LineItemType.MATERIAL, cost: 145 },
      { id: "ironmongery", label: "Ironmongery Set (Hinges, Handles, Latch)", unit: "units", type: LineItemType.MATERIAL, cost: 45 },
      { id: "bathroom_lock", label: "Bathroom Lock / Turn & Release", unit: "units", type: LineItemType.MATERIAL, cost: 35 },
      { id: "lintel_door_900", label: "Lintel above door 900mm (Concrete)", unit: "units", type: LineItemType.MATERIAL, cost: 15 },
      { id: "lintel_door_1200", label: "Lintel above door 1200mm (Concrete)", unit: "units", type: LineItemType.MATERIAL, cost: 18 },
    ]
  },
  "Lintels and Cavity Closers": {
    items: [
      { id: "lintel_conc", label: "Concrete Lintel (Various Sizes)", unit: "lintels", type: LineItemType.MATERIAL, cost: 25 },
      { id: "lintel_box", label: "Box Lintel (Various Sizes)", unit: "lintels", type: LineItemType.MATERIAL, cost: 80 },
      { id: "lintel_cavity", label: "Cavity Lintel (Standard Duty)", unit: "lintels", type: LineItemType.MATERIAL, cost: 110 },
      { id: "lintel_cavity_hd", label: "Cavity Lintel (Heavy Duty)", unit: "lintels", type: LineItemType.MATERIAL, cost: 160 },
      { id: "cavity_closer", label: "Cavity closer", unit: "m", type: LineItemType.MATERIAL, cost: 12 },
    ]
  },
  "Plastering / Rendering": {
    items: [
      { id: "plasterboard", label: "Knauf Plasterboard Square Edge (12.5mm)", unit: "m2", type: LineItemType.SUBCONTRACTOR, cost: 25 },
      { id: "decoration", label: "Add decoration?", unit: "m2", type: LineItemType.LABOR, cost: 12 },
      { id: "beads", label: "Plasterboard/Hardwall beads", unit: "units", type: LineItemType.MATERIAL, cost: 5 },
    ]
  },
  "Steel Beams": {
    items: [
      { id: "beam_install", label: "Universal Beam Installation (avg size)", unit: "m", type: LineItemType.MATERIAL, cost: 120 },
      { id: "channel_install", label: "Channel Installation", unit: "m", type: LineItemType.MATERIAL, cost: 85 },
      { id: "column_install", label: "Column Installation", unit: "m", type: LineItemType.MATERIAL, cost: 95 },
      { id: "padstone", label: "Concrete Padstone", unit: "units", type: LineItemType.MATERIAL, cost: 25 },
      { id: "connections", label: "Bolted connections / Plates", unit: "each", type: LineItemType.MATERIAL, cost: 50 },
      { id: "lifting", label: "Lifting Equipment (Crane/Lifter)", unit: "item", type: LineItemType.PLANT, cost: 500 },
    ]
  }
};

const STAGE_CONFIG_ES: StageConfig = {
  "Andamiaje": {
    items: [
      { id: "loading_bay", label: "Plataforma de carga", unit: "ud", type: LineItemType.PLANT, cost: 250 },
      { id: "scaffold_len", label: "Longitud de andamio", unit: "m", type: LineItemType.SUBCONTRACTOR, category: "Andamiaje", cost: 15 },
      { id: "scaffold_lifts", label: "Alturas de andamio", unit: "alturas", type: LineItemType.SUBCONTRACTOR, category: "Andamiaje", cost: 0 },
      { id: "roof_len", label: "Longitud cubierta temp.", unit: "m", type: LineItemType.SUBCONTRACTOR, category: "Cubierta Temporal", cost: 45 },
      { id: "roof_width", label: "Ancho cubierta temp.", unit: "m", type: LineItemType.SUBCONTRACTOR, category: "Cubierta Temporal", cost: 0 },
    ]
  },
  "Demoliciones": {
    items: [
      { id: "demo_garage", label: "Demolición estructura ladrillo existente", unit: "m2", type: LineItemType.LABOR, cost: 450 },
      { id: "break_slab_100", label: "Demolición solera hormigón 100mm", unit: "m2", type: LineItemType.LABOR, cost: 55 },
      { id: "break_slab_200", label: "Demolición solera hormigón 200mm", unit: "m2", type: LineItemType.LABOR, cost: 85 },
      { id: "break_slab_300", label: "Demolición solera hormigón 300mm", unit: "m2", type: LineItemType.LABOR, cost: 120 },
      { id: "remove_plasterboard", label: "Retirada yeso/pladur y enlucido", unit: "m2", type: LineItemType.LABOR, cost: 15 },
      { id: "remove_lath", label: "Retirada falso techo/escayola", unit: "m2", type: LineItemType.LABOR, cost: 25 },
      { id: "remove_roof_cov", label: "Retirada cobertura tejado", unit: "m2", type: LineItemType.LABOR, cost: 35 },
      { id: "remove_roof_str", label: "Retirada estructura tejado", unit: "m2", type: LineItemType.LABOR, cost: 45 },
      { id: "remove_tiles", label: "Picado alicatado/solado cerámico", unit: "m2", type: LineItemType.LABOR, cost: 20 },
      { id: "remove_plaster", label: "Picado de yeso en paredes", unit: "m2", type: LineItemType.LABOR, cost: 18 },
      { id: "opening_single", label: "Apertura hueco en muro sencillo", unit: "m2", type: LineItemType.LABOR, cost: 140 },
      { id: "opening_double", label: "Apertura hueco en muro doble", unit: "m2", type: LineItemType.LABOR, cost: 240 },
      { id: "remove_stud", label: "Demolición tabiquería ligera", unit: "m2", type: LineItemType.LABOR, cost: 30 },
      { id: "demo_chimney", label: "Demolición chimenea", unit: "uds", type: LineItemType.LABOR, cost: 450 },
      { id: "strip_out", label: "Limpieza y desescombro general", unit: "horas", type: LineItemType.LABOR, cost: 30 },
    ]
  },
  "Cimentación": {
    complexity: true,
    items: [
      { id: "excavation_method", label: "Método de excavación (Maquinaria)", unit: "ud", type: LineItemType.PLANT, cost: 0 },
      { id: "spoil_disposal", label: "Gestión de residuos (Contenedor)", unit: "ud", type: LineItemType.PLANT, cost: 0 },
      { id: "found_run", label: "Longitud cimentación", unit: "m", type: LineItemType.LABOR, cost: 250 },
      { id: "found_width", label: "Ancho cimentación", unit: "mm", type: LineItemType.MATERIAL, cost: 0 },
      { id: "found_depth", label: "Profundidad cimentación", unit: "mm", type: LineItemType.MATERIAL, cost: 0 },
      { id: "earth_support", label: "Entibación de zanjas", unit: "ud", type: LineItemType.PLANT, cost: 500 },
    ]
  },
  "Soleras / Forjado Sanitario": {
    complexity: true,
    items: [
      { id: "gf_width", label: "Ancho solera/forjado", unit: "m", type: LineItemType.MATERIAL, cost: 0 },
      { id: "gf_length", label: "Largo solera/forjado", unit: "m", type: LineItemType.MATERIAL, cost: 0 },
      { id: "reduce_level", label: "Excavación rebaje nivel", unit: "mm", type: LineItemType.LABOR, cost: 0 },
      { id: "gf_type", label: "Tipo forjado (Vigueta y bovedilla)", unit: "m2", type: LineItemType.MATERIAL, cost: 120 },
      { id: "gf_insulation", label: "Aislamiento suelo (XPS 70mm)", unit: "m2", type: LineItemType.MATERIAL, cost: 35 },
      { id: "screed", label: "Recrecido (Mortero+fibras)", unit: "m2", type: LineItemType.SUBCONTRACTOR, cost: 25 },
      { id: "mesh", label: "Mallazo de refuerzo", unit: "m2", type: LineItemType.MATERIAL, cost: 8 },
    ]
  },
  "Muros de Contención / Sótano": {
    complexity: true,
    items: [
      { id: "cavity_len", label: "Longitud muro", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "cavity_height", label: "Altura muro", unit: "mm", type: LineItemType.LABOR, cost: 0 },
      { id: "ext_outer", label: "Hoja exterior (Ladrillo cara vista)", unit: "m2", type: LineItemType.MATERIAL, cost: 65 },
      { id: "ext_cavity", label: "Cámara de aire", unit: "m2", type: LineItemType.MATERIAL, cost: 0 },
      { id: "ext_inner", label: "Hoja interior (Ladrillo perforado)", unit: "m2", type: LineItemType.MATERIAL, cost: 75 },
    ]
  },
  "Cerramientos / Fachadas": {
    complexity: true,
    items: [
      { id: "wall_len", label: "Longitud muro", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "wall_height", label: "Altura muro", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "coping", label: "Albardillas", unit: "m", type: LineItemType.MATERIAL, cost: 45 },
      { id: "outer_skin", label: "Hoja exterior (Ladrillo cara vista)", unit: "m2", type: LineItemType.MATERIAL, cost: 65 },
      { id: "cavity_ins", label: "Aislamiento cámara (Lana roca)", unit: "m2", type: LineItemType.MATERIAL, cost: 12 },
      { id: "inner_skin", label: "Hoja interior (Bloque/Ladrillo)", unit: "m2", type: LineItemType.MATERIAL, cost: 35 },
      { id: "inner_finish", label: "Acabado interior (Trasdosado/Yeso)", unit: "m2", type: LineItemType.SUBCONTRACTOR, cost: 28 },
      { id: "decoration", label: "¿Incluir pintura?", unit: "m2", type: LineItemType.LABOR, cost: 15 },
    ]
  },
  "Tabiquería Seca (Pladur)": {
    items: [
      { id: "stud_len", label: "Longitud tabique", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "stud_height", label: "Altura tabique", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "stud_face1", label: "Cara 1 (Placa 15mm + Pasta)", unit: "m2", type: LineItemType.SUBCONTRACTOR, cost: 30 },
      { id: "stud_dec1", label: "¿Pintura Cara 1?", unit: "m2", type: LineItemType.LABOR, cost: 12 },
      { id: "stud_face2", label: "Cara 2 (Placa 15mm + Pasta)", unit: "m2", type: LineItemType.SUBCONTRACTOR, cost: 30 },
      { id: "stud_dec2", label: "¿Pintura Cara 2?", unit: "m2", type: LineItemType.LABOR, cost: 12 },
    ]
  },
  "Tabiquería de Ladrillo": {
    items: [
      { id: "block_len", label: "Longitud tabique", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "block_height", label: "Altura tabique", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "block_type", label: "Ladrillo hueco doble", unit: "m2", type: LineItemType.MATERIAL, cost: 35 },
      { id: "block_face1", label: "Guarnecido Cara 1 (Yeso)", unit: "m2", type: LineItemType.SUBCONTRACTOR, cost: 30 },
      { id: "block_dec1", label: "¿Pintura Cara 1?", unit: "m2", type: LineItemType.LABOR, cost: 12 },
      { id: "block_face2", label: "Guarnecido Cara 2 (Yeso)", unit: "m2", type: LineItemType.SUBCONTRACTOR, cost: 30 },
      { id: "block_dec2", label: "¿Pintura Cara 2?", unit: "m2", type: LineItemType.LABOR, cost: 12 },
    ]
  },
  "Cubierta Inclinada": {
    complexity: true,
    items: [
      { id: "roof_width", label: "Ancho cubierta", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "slope_len", label: "Longitud faldón", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "ridge_len", label: "Longitud cumbrera", unit: "m", type: LineItemType.MATERIAL, cost: 45 },
      { id: "rafter_centres", label: "Distancia entre viguetas", unit: "mm", type: LineItemType.LABOR, cost: 0 },
      { id: "hips_no", label: "Número de limatesas", unit: "ud", type: LineItemType.LABOR, cost: 0 },
      { id: "hip_len", label: "Longitud limatesa", unit: "m", type: LineItemType.LABOR, cost: 55 },
      { id: "valleys_no", label: "Número de limahoyas", unit: "ud", type: LineItemType.LABOR, cost: 0 },
      { id: "valley_len", label: "Longitud limahoya", unit: "m", type: LineItemType.LABOR, cost: 65 },
      { id: "roof_cover", label: "Cobertura (Teja/Pizarra)", unit: "m2", type: LineItemType.SUBCONTRACTOR, cost: 65 },
      { id: "roof_sheath", label: "Tablero cubierta / Rastreles", unit: "m2", type: LineItemType.MATERIAL, cost: 28 },
    ]
  },
  "Cubierta Plana": {
    complexity: true,
    items: [
      { id: "flat_width", label: "Ancho cubierta", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "flat_span", label: "Luz cubierta", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "joist_centres", label: "Distancia viguetas", unit: "mm", type: LineItemType.LABOR, cost: 0 },
      { id: "insulation", label: "Aislamiento (XPS)", unit: "m2", type: LineItemType.MATERIAL, cost: 45 },
      { id: "covering", label: "Impermeabilización", unit: "m2", type: LineItemType.SUBCONTRACTOR, cost: 90 },
      { id: "plasterboard", label: "Falso techo (Pladur)", unit: "m2", type: LineItemType.SUBCONTRACTOR, cost: 25 },
      { id: "decoration", label: "¿Pintura techos?", unit: "m2", type: LineItemType.LABOR, cost: 12 },
    ]
  },
  "Aleros y Canalones": {
    items: [
      { id: "upvc_facia_5m", label: "Fascia PVC blanco 5m", unit: "ud", type: LineItemType.MATERIAL, cost: 35 },
      { id: "gutter_4m", label: "Canalón PVC 4m", unit: "ud", type: LineItemType.MATERIAL, cost: 18 },
      { id: "gutter_parts", label: "Accesorios canalón (Codos, bajantes)", unit: "ud", type: LineItemType.MATERIAL, cost: 50 },
      { id: "downpipe_4m", label: "Bajante PVC 4m", unit: "ud", type: LineItemType.MATERIAL, cost: 15 },
    ]
  },
  "Falsos Techos": {
    complexity: true,
    items: [
      { id: "ceil_len", label: "Longitud techo", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "ceil_span", label: "Ancho techo", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "ceil_type", label: "Tipo (Estructura metálcia)", unit: "m2", type: LineItemType.MATERIAL, cost: 45 },
      { id: "insulation", label: "Aislamiento lana roca", unit: "m2", type: LineItemType.MATERIAL, cost: 18 },
      { id: "plasterboard", label: "Placa yeso (13mm)", unit: "m2", type: LineItemType.SUBCONTRACTOR, cost: 25 },
      { id: "decoration", label: "¿Pintura techo?", unit: "m2", type: LineItemType.LABOR, cost: 12 },
    ]
  },
  "Estructura / Forjados": {
    complexity: true,
    items: [
      { id: "floor_len", label: "Longitud forjado", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "floor_span", label: "Ancho forjado", unit: "m", type: LineItemType.LABOR, cost: 0 },
      { id: "flooring_type", label: "Capa compresión", unit: "m2", type: LineItemType.MATERIAL, cost: 18 },
      { id: "acoustic", label: "Aislamiento acústico", unit: "m2", type: LineItemType.MATERIAL, cost: 12 },
      { id: "plasterboard", label: "Falso techo inferior", unit: "m2", type: LineItemType.SUBCONTRACTOR, cost: 25 },
    ]
  },
  "Carpintería Interior": {
    items: [
      { id: "door_lining", label: "Precerco puerta", unit: "ud", type: LineItemType.MATERIAL, cost: 55 },
      { id: "architrave", label: "Tapajuntas / Jambas", unit: "m", type: LineItemType.MATERIAL, cost: 9 },
      { id: "skirting", label: "Rodapié lacado blanco", unit: "m", type: LineItemType.MATERIAL, cost: 14 },
      { id: "door_4panel", label: "Puerta paso estándar", unit: "ud", type: LineItemType.MATERIAL, cost: 120 },
      { id: "door_oak", label: "Puerta paso roble", unit: "ud", type: LineItemType.MATERIAL, cost: 160 },
      { id: "ironmongery", label: "Manivelas y herrajes", unit: "ud", type: LineItemType.MATERIAL, cost: 45 },
      { id: "wardrobes", label: "Armarios empotrados (m lineal)", unit: "m", type: LineItemType.SUBCONTRACTOR, cost: 450 },
    ]
  },
  "Cargaderos y Dinteles": {
    items: [
      { id: "lintel_conc", label: "Cargadero Hormigón", unit: "ud", type: LineItemType.MATERIAL, cost: 25 },
      { id: "lintel_box", label: "Cargadero Metálico", unit: "ud", type: LineItemType.MATERIAL, cost: 80 },
    ]
  },
  "Revestimientos / Yesos": {
    items: [
      { id: "plasterboard", label: "Trasdosado Pladur (15mm)", unit: "m2", type: LineItemType.SUBCONTRACTOR, cost: 25 },
      { id: "decoration", label: "¿Pintura?", unit: "m2", type: LineItemType.LABOR, cost: 12 },
      { id: "rendering", label: "Enfoscado exterior (Mortero)", unit: "m2", type: LineItemType.SUBCONTRACTOR, cost: 22 },
    ]
  },
  "Estructura Metálica": {
    items: [
      { id: "beam_install", label: "Instalación Viga IPE/HEB", unit: "m", type: LineItemType.MATERIAL, cost: 120 },
      { id: "column_install", label: "Instalación Pilar", unit: "m", type: LineItemType.MATERIAL, cost: 95 },
      { id: "connections", label: "Placas anclaje / Tornillería", unit: "ud", type: LineItemType.MATERIAL, cost: 50 },
      { id: "lifting", label: "Grúa / Elevación", unit: "ud", type: LineItemType.PLANT, cost: 500 },
    ]
  }
};

export const getStageConfig = (country: Country): StageConfig => {
    return country === 'ES' ? STAGE_CONFIG_ES : STAGE_CONFIG_UK;
};

export const STAGE_CONFIG = STAGE_CONFIG_UK; // Default export for backwards compatibility if needed
