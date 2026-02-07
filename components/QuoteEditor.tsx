
import React, { useState, useRef, useEffect } from 'react';
import { Project, Section, LineItem, LineItemType, BusinessDetails, SalesManager, GlobalPriceList, Worker } from '../types';
import { generateEstimates } from '../services/geminiService';
import { generateId, calculateItemTotal, calculateSectionTotal, calculateProjectTotals, calculateItemRate, WhatsAppIcon, getTranslation } from '../utils';
import QuotePreview from './QuotePreview';
import { getStageConfig } from './stageData';
import { 
  Plus, Trash2, ArrowLeft, Wand2, Download, 
  FileText, Briefcase, Calculator, Users, 
  Menu, X, Eye, Paperclip, Mail, LayoutGrid, UserCircle, MapPin, Upload, Image as ImageIcon, Edit, ChevronRight, ChevronDown, CheckSquare, Bath, Utensils, MousePointerClick, Layers, Ruler, Lightbulb, HardHat, Phone,
  File, CheckCircle2, Minus, ChevronUp, LayoutDashboard, Grid, Droplets, PenTool as Tool, Search, Tag, PackageCheck
} from 'lucide-react';

interface QuoteEditorProps {
  project: Project;
  businessDetails: BusinessDetails;
  onSave: (updatedProject: Project) => void;
  onBack: () => void;
  salesManagers: SalesManager[];
  priceLists: GlobalPriceList;
  workers: Worker[];
}

type ModalType = 'NONE' | 'QUOTE_DETAILS' | 'QUOTE_ATTACHMENTS' | 'LABOUR_COSTS' | 'PROFIT_CALCULATOR' | 'CLIENT_INFO' | 'EXPORT_OPTIONS' | 'SEND_DOWNLOAD' | 'PRELIMINARY_COSTS' | 'SCAFFOLDING' | 'DEMOLITION' | 'GENERIC_STAGE' | 'ACCESS_COST' | 'LOCATION_COST' | 'FOUNDATIONS' | 'GROUND_FLOOR' | 'WALLS_BELOW' | 'WALLS_ABOVE' | 'INTERNAL_STUD' | 'INTERNAL_BLOCK' | 'PITCHED_ROOF' | 'FLAT_ROOF' | 'FASCIAS' | 'CEILINGS' | 'FLOOR_JOISTS' | 'JOINERY' | 'LINTELS' | 'PLASTERING' | 'STEEL_BEAMS' | 'ADD_ITEM_TO_STAGE' | 'STAGE_INPUT_MODAL' | 'PRODUCT_SELECTOR' | 'MATERIAL_SCHEDULE';

// Custom CSS for Elastic Transition
const ANIMATION_CLASSES = {
    modal: "animate-in zoom-in-95 fade-in duration-300 ease-[cubic-bezier(0.25,1,0.5,1)]",
    slideUp: "animate-in slide-in-from-bottom-8 fade-in duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]",
    slideRight: "animate-in slide-in-from-left-8 fade-in duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]",
};

// ... (PRODUCT_CATALOG and QUICK_MENU_ITEMS remain unchanged - omitted for brevity but assumed present in final output to not break app) ...
const PRODUCT_CATALOG = [
    { id: 'prod_wc_1', category: 'Sanitary', name: 'Roca The Gap Close Coupled Toilet', cost: 250, code: 'ROC-GAP-CC' },
    { id: 'prod_wc_2', category: 'Sanitary', name: 'Geberit Wall Hung Frame & Sigma Cistern', cost: 280, code: 'GEB-SIG-FR' },
    { id: 'prod_wc_3', category: 'Sanitary', name: 'Duravit Me by Starck Wall Hung Pan', cost: 320, code: 'DUR-ME-WH' },
    { id: 'prod_wc_4', category: 'Sanitary', name: 'Grohe Sensia Arena Smart Toilet', cost: 1800, code: 'GRO-SEN-SM' },
    { id: 'prod_bas_1', category: 'Sanitary', name: 'Roca Debba Basin & Pedestal 550mm', cost: 120, code: 'ROC-DEB-55' },
    { id: 'prod_bas_2', category: 'Sanitary', name: 'Laufen Pro S Basin 600mm', cost: 180, code: 'LAU-PRO-60' },
    { id: 'prod_bas_3', category: 'Sanitary', name: 'Crosswater Castellon Countertop Bowl', cost: 240, code: 'CW-CAS-BWL' },
    { id: 'prod_bas_4', category: 'Sanitary', name: 'Burlington Edwardian Basin 560mm', cost: 210, code: 'BUR-EDW-56' },
    { id: 'prod_bath_1', category: 'Sanitary', name: 'Kaldewei Eurowa Steel Bath 1700x700', cost: 180, code: 'KAL-EUR-17' },
    { id: 'prod_bath_2', category: 'Sanitary', name: 'Carron Quantum Integra Bath 1700x700', cost: 280, code: 'CAR-QUA-17' },
    { id: 'prod_bath_3', category: 'Sanitary', name: 'Waters Baths of Ashbourne Stone Bath', cost: 1400, code: 'WAT-ASH-ST' },
    { id: 'prod_bath_4', category: 'Sanitary', name: 'Roca BeCool Whirlpool Bath 1800x800', cost: 2200, code: 'ROC-BEC-WH' },
    { id: 'prod_bath_scr', category: 'Sanitary', name: 'Kudos Ultimate Flat Glass Panel 800mm', cost: 250, code: 'KUD-ULT-80' },
    { id: 'prod_tap_1', category: 'Brassware', name: 'Hansgrohe Logis Mono Basin Mixer', cost: 85, code: 'HG-LOG-MON' },
    { id: 'prod_tap_2', category: 'Brassware', name: 'Grohe Eurosmart Basin Mixer', cost: 95, code: 'GRO-EUR-MON' },
    { id: 'prod_tap_3', category: 'Brassware', name: 'Crosswater MPRO Wall Mounted 2 Hole', cost: 220, code: 'CW-MPRO-WM' },
    { id: 'prod_tap_4', category: 'Brassware', name: 'Vado Life Deck Mounted Bath Filler', cost: 180, code: 'VAD-LIF-BF' },
    { id: 'prod_tap_5', category: 'Brassware', name: 'Dornbracht Tara Wall Mounted Basin Mixer', cost: 650, code: 'DOR-TAR-WM' },
    { id: 'prod_shw_1', category: 'Brassware', name: 'Hansgrohe Crometta S 240 Showerpipe', cost: 350, code: 'HG-CRO-SP' },
    { id: 'prod_shw_2', category: 'Brassware', name: 'Crosswater MPRO Thermostatic Shower Valve', cost: 450, code: 'CW-MPRO-VLV' },
    { id: 'prod_van_1', category: 'Furniture', name: 'Roca Victoria N Vanity Unit 600mm', cost: 350, code: 'ROC-VIC-60' },
    { id: 'prod_van_2', category: 'Furniture', name: 'Crosswater Svelte Vanity Unit 800mm', cost: 650, code: 'CW-SVE-80' },
    { id: 'prod_mir_1', category: 'Furniture', name: 'Roca Victoria Mirror 600mm', cost: 85, code: 'ROC-VIC-MIR' },
    { id: 'prod_mir_2', category: 'Furniture', name: 'HiB Globe LED Mirror 600mm', cost: 220, code: 'HIB-GLO-60' },
    { id: 'prod_rad_1', category: 'Heating', name: 'Kudox Chrome Towel Rail 1200x500', cost: 120, code: 'KUD-CHR-12' },
    { id: 'prod_rad_2', category: 'Heating', name: 'Bisque Archibald Towel Radiator', cost: 450, code: 'BIS-ARC-TR' },
    { id: 'prod_ufh_1', category: 'Heating', name: 'Warmup DCM-PRO System (per m2)', cost: 45, code: 'WAR-DCM-M2' },
    { id: 'prod_tile_1', category: 'Tiles', name: 'Metro White Brick Tile 10x20', cost: 25, code: 'TIL-MET-WH' },
    { id: 'prod_tile_2', category: 'Tiles', name: 'Carrara Marble Effect Porcelain 60x60', cost: 45, code: 'TIL-CAR-60' },
    { id: 'prod_tile_3', category: 'Tiles', name: 'Concrete Effect Large Format 120x60', cost: 55, code: 'TIL-CON-120' },
];

type QuickVariant = {
    id: string;
    label: string;
    unit: string;
    cost: number;
    type: LineItemType;
    sectionHint: string;
    sectionHintEs: string;
};

type QuickItem = {
    id: string;
    label: string;
    variants: QuickVariant[];
};

const QUICK_MENU_ITEMS: Record<string, QuickItem[]> = {
    Bathroom: [
        {
            id: 'labour_package', label: 'Labour Package',
            variants: [
                { id: 'base_labour', label: 'Apply Base Room Labour', unit: 'sum', cost: 0, type: LineItemType.LABOR, sectionHint: 'Demolition', sectionHintEs: 'Demoliciones' }
            ]
        },
        { 
            id: 'toilet', label: 'Toilet / WC', 
            variants: [
                { id: 'wc_std', label: 'Standard Close Coupled Toilet', unit: 'item', cost: 250, type: LineItemType.LABOR, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'wc_wall', label: 'Wall Hung Toilet Frame & Pan', unit: 'item', cost: 450, type: LineItemType.LABOR, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'wc_smart', label: 'Smart Toilet / Bidet', unit: 'item', cost: 850, type: LineItemType.LABOR, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' }
            ]
        },
        {
            id: 'basins', label: 'Basins',
            variants: [
                { id: 'basin_pedestal', label: 'Ceramic Basin & Pedestal', unit: 'item', cost: 120, type: LineItemType.MATERIAL, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'basin_semi_rec', label: 'Semi-Recessed Basin', unit: 'item', cost: 150, type: LineItemType.MATERIAL, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'basin_inset', label: 'Inset / Undermount Basin', unit: 'item', cost: 180, type: LineItemType.MATERIAL, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'basin_bowl_cer', label: 'Ceramic Countertop Bowl', unit: 'item', cost: 140, type: LineItemType.MATERIAL, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'basin_bowl_stone', label: 'Stone Resin Bowl', unit: 'item', cost: 280, type: LineItemType.MATERIAL, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'install_basin_std', label: 'Install Standard Basin', unit: 'item', cost: 150, type: LineItemType.LABOR, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'install_basin_vanity', label: 'Install Vanity & Basin', unit: 'item', cost: 250, type: LineItemType.LABOR, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' }
            ]
        },
        {
            id: 'taps', label: 'Taps & Brassware',
            variants: [
                { id: 'tap_mono', label: 'Basin Mono Mixer', unit: 'item', cost: 85, type: LineItemType.MATERIAL, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'tap_tall', label: 'Tall Basin Mixer (for bowls)', unit: 'item', cost: 120, type: LineItemType.MATERIAL, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'tap_pillars', label: 'Basin Pillar Taps (Pair)', unit: 'item', cost: 65, type: LineItemType.MATERIAL, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'tap_wall_2', label: 'Wall Mounted Basin Tap (2 Hole)', unit: 'item', cost: 220, type: LineItemType.MATERIAL, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'tap_wall_3', label: 'Wall Mounted Basin Tap (3 Hole)', unit: 'item', cost: 320, type: LineItemType.MATERIAL, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'tap_bath_fill', label: 'Bath Filler', unit: 'item', cost: 140, type: LineItemType.MATERIAL, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'tap_bath_shower', label: 'Bath Shower Mixer', unit: 'item', cost: 180, type: LineItemType.MATERIAL, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'tap_bath_wall', label: 'Wall Mounted Bath Spout & Valve', unit: 'item', cost: 350, type: LineItemType.MATERIAL, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'install_tap_deck', label: 'Install Deck Mounted Tap', unit: 'item', cost: 65, type: LineItemType.LABOR, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'install_tap_wall', label: 'Install Wall Mounted Tap (1st+2nd Fix)', unit: 'item', cost: 180, type: LineItemType.LABOR, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' }
            ]
        },
        { 
            id: 'vanity', label: 'Vanity Unit', 
            variants: [
                { id: 'vanity_60', label: 'Vanity Unit 60cm', unit: 'item', cost: 350, type: LineItemType.LABOR, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'vanity_80', label: 'Vanity Unit 80cm', unit: 'item', cost: 450, type: LineItemType.LABOR, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'vanity_100', label: 'Vanity Unit 100cm', unit: 'item', cost: 550, type: LineItemType.LABOR, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'vanity_120', label: 'Double Vanity 120cm', unit: 'item', cost: 750, type: LineItemType.LABOR, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' }
            ]
        },
        {
            id: 'furniture_storage', label: 'Furniture & Storage',
            variants: [
                { id: 'storage_tall', label: 'Tall Storage Unit', unit: 'item', cost: 350, type: LineItemType.MATERIAL, sectionHint: 'Joinery', sectionHintEs: 'Carpintería' },
                { id: 'storage_wall', label: 'Wall Hung Cabinet', unit: 'item', cost: 180, type: LineItemType.MATERIAL, sectionHint: 'Joinery', sectionHintEs: 'Carpintería' },
                { id: 'furn_custom', label: 'Custom Integrated Furniture', unit: 'item', cost: 1200, type: LineItemType.SUBCONTRACTOR, sectionHint: 'Joinery', sectionHintEs: 'Carpintería' }
            ]
        },
        {
            id: 'mirrors', label: 'Mirrors',
            variants: [
                { id: 'mirror_light', label: 'Mirror with Light', unit: 'item', cost: 220, type: LineItemType.MATERIAL, sectionHint: 'Electrics', sectionHintEs: 'Electricidad' },
                { id: 'mirror_std', label: 'Standard Mirror', unit: 'item', cost: 85, type: LineItemType.MATERIAL, sectionHint: 'Finishes', sectionHintEs: 'Acabados' }
            ]
        },
        { 
            id: 'shower', label: 'Shower', 
            variants: [
                { id: 'tray_resin', label: 'Resin Shower Tray', unit: 'item', cost: 350, type: LineItemType.LABOR, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'wetroom', label: 'Tiled Wetroom Floor Former', unit: 'item', cost: 550, type: LineItemType.LABOR, sectionHint: 'Finishes', sectionHintEs: 'Acabados' },
                { id: 'screen', label: 'Shower Enclosure / Screen', unit: 'item', cost: 300, type: LineItemType.LABOR, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'valve_exposed', label: 'Exposed Shower Mixer', unit: 'item', cost: 250, type: LineItemType.LABOR, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'valve_concealed', label: 'Concealed Shower Valve', unit: 'item', cost: 450, type: LineItemType.LABOR, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' }
            ]
        },
        {
            id: 'bath', label: 'Bath',
            variants: [
                { id: 'bath_acrylic', label: 'Standard Acrylic Bath', unit: 'item', cost: 350, type: LineItemType.LABOR, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'bath_steel', label: 'Steel Bath', unit: 'item', cost: 550, type: LineItemType.LABOR, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'bath_stone', label: 'Freestanding Stone Bath', unit: 'item', cost: 1200, type: LineItemType.LABOR, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'bath_jacuzzi', label: 'Jacuzzi / Whirlpool Bath', unit: 'item', cost: 2200, type: LineItemType.LABOR, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'bath_screen', label: 'Glass Bath Screen', unit: 'item', cost: 250, type: LineItemType.MATERIAL, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' }
            ]
        },
        {
            id: 'ventilation', label: 'Ventilation',
            variants: [
                { id: 'extractor_fan', label: 'Extractor Fan', unit: 'item', cost: 150, type: LineItemType.SUBCONTRACTOR, sectionHint: 'Electrics', sectionHintEs: 'Electricidad' }
            ]
        },
        {
            id: 'heating', label: 'Heating',
            variants: [
                { id: 'towel_rad', label: 'Towel Radiator (Chrome)', unit: 'item', cost: 250, type: LineItemType.LABOR, sectionHint: 'Plumbing', sectionHintEs: 'Fontanería' },
                { id: 'ufh', label: 'Underfloor Heating Mat', unit: 'm2', cost: 85, type: LineItemType.SUBCONTRACTOR, sectionHint: 'Electrics', sectionHintEs: 'Electricidad' }
            ]
        }
    ],
    Kitchen: [
        {
            id: 'layouts', label: 'Layouts',
            variants: [
                { id: 'layout_linear', label: 'Linear Layout (3m)', unit: 'sum', cost: 1500, type: LineItemType.MATERIAL, sectionHint: 'Joinery', sectionHintEs: 'Carpintería' },
                { id: 'layout_lshape', label: 'L-Shape Layout (3x3m)', unit: 'sum', cost: 2800, type: LineItemType.MATERIAL, sectionHint: 'Joinery', sectionHintEs: 'Carpintería' },
                { id: 'layout_ushape', label: 'U-Shape Layout (3x3x3m)', unit: 'sum', cost: 4200, type: LineItemType.MATERIAL, sectionHint: 'Joinery', sectionHintEs: 'Carpintería' },
                { id: 'layout_island', label: 'Island Unit (2m x 1m)', unit: 'sum', cost: 1800, type: LineItemType.MATERIAL, sectionHint: 'Joinery', sectionHintEs: 'Carpintería' },
                { id: 'layout_peninsula', label: 'Peninsula (2m)', unit: 'sum', cost: 1200, type: LineItemType.MATERIAL, sectionHint: 'Joinery', sectionHintEs: 'Carpintería' }
            ]
        },
        {
            id: 'units', label: 'Individual Units',
            variants: [
                { id: 'unit_base', label: 'Base Unit (600mm)', unit: 'item', cost: 150, type: LineItemType.MATERIAL, sectionHint: 'Joinery', sectionHintEs: 'Carpintería' },
                { id: 'unit_wall', label: 'Wall Unit (600mm)', unit: 'item', cost: 120, type: LineItemType.MATERIAL, sectionHint: 'Joinery', sectionHintEs: 'Carpintería' },
                { id: 'unit_tall', label: 'Tall/Larder Unit', unit: 'item', cost: 350, type: LineItemType.MATERIAL, sectionHint: 'Joinery', sectionHintEs: 'Carpintería' }
            ]
        },
        {
            id: 'worktop', label: 'Worktops',
            variants: [
                { id: 'worktop_lam', label: 'Laminate Worktop', unit: 'm', cost: 80, type: LineItemType.MATERIAL, sectionHint: 'Joinery', sectionHintEs: 'Carpintería' },
                { id: 'worktop_wood', label: 'Solid Wood Worktop', unit: 'm', cost: 180, type: LineItemType.MATERIAL, sectionHint: 'Joinery', sectionHintEs: 'Carpintería' },
                { id: 'worktop_stone', label: 'Quartz/Stone Worktop', unit: 'm', cost: 350, type: LineItemType.SUBCONTRACTOR, sectionHint: 'Joinery', sectionHintEs: 'Carpintería' }
            ]
        },
        {
            id: 'install', label: 'Installation',
            variants: [
                { id: 'install_kitchen', label: 'Kitchen Installation (Dry Fit)', unit: 'item', cost: 1500, type: LineItemType.LABOR, sectionHint: 'Joinery', sectionHintEs: 'Carpintería' },
                { id: 'install_mitre', label: 'Worktop Mitre/Join', unit: 'item', cost: 85, type: LineItemType.LABOR, sectionHint: 'Joinery', sectionHintEs: 'Carpintería' }
            ]
        }
    ],
    Tiles: [
        {
            id: 'wall', label: 'Wall Tiling',
            variants: [
                { id: 'wall_half', label: 'Half Height Tiling', unit: 'm2', cost: 65, type: LineItemType.SUBCONTRACTOR, sectionHint: 'Finishes', sectionHintEs: 'Acabados' },
                { id: 'wall_full', label: 'Full Height Tiling', unit: 'm2', cost: 65, type: LineItemType.SUBCONTRACTOR, sectionHint: 'Finishes', sectionHintEs: 'Acabados' },
                { id: 'wall_ceramic', label: 'Ceramic Wall Tiles (Supply)', unit: 'm2', cost: 35, type: LineItemType.MATERIAL, sectionHint: 'Finishes', sectionHintEs: 'Acabados' },
                { id: 'wall_porc', label: 'Porcelain Wall Tiles (Supply)', unit: 'm2', cost: 55, type: LineItemType.MATERIAL, sectionHint: 'Finishes', sectionHintEs: 'Acabados' },
            ]
        },
        {
            id: 'floor', label: 'Floor Finish',
            variants: [
                { id: 'floor_ceramic', label: 'Ceramic Floor Tiles', unit: 'm2', cost: 70, type: LineItemType.SUBCONTRACTOR, sectionHint: 'Finishes', sectionHintEs: 'Acabados' },
                { id: 'floor_porc', label: 'Porcelain Floor Tiles', unit: 'm2', cost: 80, type: LineItemType.SUBCONTRACTOR, sectionHint: 'Finishes', sectionHintEs: 'Acabados' },
                { id: 'floor_lam', label: 'Laminate Flooring', unit: 'm2', cost: 45, type: LineItemType.SUBCONTRACTOR, sectionHint: 'Finishes', sectionHintEs: 'Acabados' },
                { id: 'floor_lvt', label: 'LVT (Glue Down)', unit: 'm2', cost: 60, type: LineItemType.SUBCONTRACTOR, sectionHint: 'Finishes', sectionHintEs: 'Acabados' }
            ]
        }
    ],
    Lighting: [
        {
            id: 'ceiling', label: 'Ceiling Works',
            variants: [
                { id: 'ceiling_plasterboard', label: 'Plasterboard Ceiling (MF)', unit: 'sum', cost: 0, type: LineItemType.SUBCONTRACTOR, sectionHint: 'Ceilings', sectionHintEs: 'Falsos Techos' }
            ]
        },
        {
            id: 'points', label: 'Lighting Points',
            variants: [
                { id: 'spot_led', label: 'LED Downlight (Fire Rated)', unit: 'item', cost: 65, type: LineItemType.SUBCONTRACTOR, sectionHint: 'Electrics', sectionHintEs: 'Electricidad' },
                { id: 'light_pendant', label: 'Pendant Light Point', unit: 'item', cost: 55, type: LineItemType.SUBCONTRACTOR, sectionHint: 'Electrics', sectionHintEs: 'Electricidad' },
                { id: 'light_wall', label: 'Wall Light Point', unit: 'item', cost: 60, type: LineItemType.SUBCONTRACTOR, sectionHint: 'Electrics', sectionHintEs: 'Electricidad' }
            ]
        },
        {
            id: 'led', label: 'LED Strip',
            variants: [
                { id: 'led_profile', label: 'LED Strip in Profile (Undercabinet)', unit: 'm', cost: 55, type: LineItemType.SUBCONTRACTOR, sectionHint: 'Electrics', sectionHintEs: 'Electricidad' },
                { id: 'led_plaster', label: 'LED Strip in Plaster-in Profile', unit: 'm', cost: 110, type: LineItemType.SUBCONTRACTOR, sectionHint: 'Electrics', sectionHintEs: 'Electricidad' },
                { id: 'led_diffused', label: 'Diffused Edge Lighting', unit: 'm', cost: 140, type: LineItemType.SUBCONTRACTOR, sectionHint: 'Electrics', sectionHintEs: 'Electricidad' }
            ]
        },
        {
            id: 'switches', label: 'Switches',
            variants: [
                { id: 'switch_1g', label: '1 Gang Switch', unit: 'item', cost: 45, type: LineItemType.SUBCONTRACTOR, sectionHint: 'Electrics', sectionHintEs: 'Electricidad' },
                { id: 'switch_2g', label: '2 Gang Switch', unit: 'item', cost: 55, type: LineItemType.SUBCONTRACTOR, sectionHint: 'Electrics', sectionHintEs: 'Electricidad' },
                { id: 'switch_dim', label: 'Dimmer Switch', unit: 'item', cost: 65, type: LineItemType.SUBCONTRACTOR, sectionHint: 'Electrics', sectionHintEs: 'Electricidad' }
            ]
        }
    ]
};

// --- Helper Components ---

const NumberControl = ({ value, onChange, min = 0, step = 1, className = "" }: { value: number, onChange: (val: number) => void, min?: number, step?: number, className?: string }) => (
    <div className={`flex items-center bg-white rounded-md border border-gray-300 ${className}`}>
        <button onClick={(e) => { e.stopPropagation(); onChange(Math.max(min, parseFloat((value - step).toFixed(2)))); }} className="p-1 hover:bg-gray-100 text-gray-500 rounded-l-md transition-colors"><Minus size={12} /></button>
        <input 
            type="number" 
            value={value} 
            onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
            onClick={(e) => e.stopPropagation()}
            className="w-full text-center bg-transparent border-none p-0 text-sm font-bold text-gray-900 focus:ring-0 appearance-none"
        />
        <button onClick={(e) => { e.stopPropagation(); onChange(parseFloat((value + step).toFixed(2))); }} className="p-1 hover:bg-gray-100 text-gray-500 rounded-r-md transition-colors"><Plus size={12} /></button>
    </div>
);

const ModalHeader = ({ title, onClose }: { title: string, onClose: () => void }) => (
    <div className="flex justify-between items-center p-6 border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-900">{title}</h2>
        <button onClick={onClose}><X className="text-gray-400 hover:text-gray-600" /></button>
    </div>
);

const ModalFooter = ({ onSave, label = "Add Items" }: { onSave: () => void, label?: string }) => (
    <div className="p-6 border-t border-gray-100 flex justify-end">
        <button onClick={onSave} className="bg-black text-white px-6 py-2 rounded-lg font-bold hover:bg-gray-800">{label}</button>
    </div>
);

const InputRow = ({ label, value, onChange, unit, placeholder, type = 'number' }: any) => (
    <div>
        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">{label}</label>
        {type === 'number' ? (
             <div className="flex items-center gap-2">
                <NumberControl value={parseFloat(value) || 0} onChange={onChange} className="h-9 flex-1" />
                {unit && <span className="text-xs text-gray-500 font-bold">{unit}</span>}
             </div>
        ) : (
            <div className="flex">
                <input 
                    type={type} 
                    value={value === 0 ? 0 : (value || '')}
                    onChange={(e) => onChange(e.target.value)} 
                    placeholder={placeholder} 
                    className={`w-full bg-white border border-gray-300 p-2 outline-none focus:ring-1 focus:ring-blue-500 ${unit ? 'rounded-l' : 'rounded'}`} 
                />
                {unit && <span className="bg-gray-50 border border-l-0 border-gray-300 p-2 text-xs flex items-center text-gray-500 rounded-r min-w-[3rem] justify-center">{unit}</span>}
            </div>
        )}
    </div>
);

const DimensionControl = ({ label, value, onChange, unit = 'm' }: { label: string, value: number, onChange: (val: number) => void, unit?: string }) => (
    <div className="bg-white rounded-xl p-3 flex flex-col items-center justify-center border border-gray-200 shadow-sm relative group hover:border-gray-400 transition-colors h-full">
        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-1">{label}</span>
        <div className="flex items-center justify-between w-full gap-2">
            <button onClick={(e) => { e.stopPropagation(); onChange(Math.max(0, parseFloat((value - 0.1).toFixed(2)))); }} className="w-8 h-8 rounded-full hover:bg-gray-100 text-gray-600 flex items-center justify-center transition-colors bg-white border border-gray-200 shadow-sm active:scale-95 flex-shrink-0 hover:border-gray-300"><Minus size={14} /></button>
            <input 
                type="number" 
                value={value} 
                onChange={(e) => onChange(parseFloat(e.target.value) || 0)} 
                className="w-full text-center text-xl font-black bg-transparent border-none p-0 focus:ring-0 text-gray-900 mx-1 appearance-none"
                step="0.1"
                onClick={(e) => e.stopPropagation()}
            />
            <button onClick={(e) => { e.stopPropagation(); onChange(parseFloat((value + 0.1).toFixed(2))); }} className="w-8 h-8 rounded-full hover:bg-gray-100 text-gray-600 flex items-center justify-center transition-colors bg-white border border-gray-200 shadow-sm active:scale-95 flex-shrink-0 hover:border-gray-300"><Plus size={14} /></button>
        </div>
        <span className="text-[9px] text-gray-400 font-bold">{unit}</span>
    </div>
);

const SelectRow = ({ label, value, onChange, options }: any) => (
    <div>
        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">{label}</label>
        <select value={value || ''} onChange={(e) => onChange(e.target.value)} className="w-full bg-white border border-gray-300 p-2 rounded outline-none focus:ring-1 focus:ring-blue-500">
            {options.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
        </select>
    </div>
);

const QuoteEditor: React.FC<QuoteEditorProps> = ({ project, businessDetails, onSave, onBack, salesManagers, priceLists, workers = [] }) => {
  const [currentProject, setCurrentProject] = useState<Project>(JSON.parse(JSON.stringify(project)));
  
  // UI State
  const [isActionMenuOpen, setIsActionMenuOpen] = useState(false);
  const [isSettingsMenuOpen, setIsSettingsMenuOpen] = useState(false);
  const [isQuickSelectionsMenuOpen, setIsQuickSelectionsMenuOpen] = useState(true);
  const [isConstructionItemsOpen, setIsConstructionItemsOpen] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [autoDownloadPdf, setAutoDownloadPdf] = useState(false);
  const [showTeamDropdown, setShowTeamDropdown] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const attachmentInputRef = useRef<HTMLInputElement>(null);
  
  // AI State
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [showAiModal, setShowAiModal] = useState(false);
  const [aiTargetSectionId, setAiTargetSectionId] = useState<string>('');

  // Modal State
  const [activeModal, setActiveModal] = useState<ModalType>('NONE');
  const [activeStageId, setActiveStageId] = useState<string | null>(null);
  const [activeStageName, setActiveStageName] = useState<string>('');

  // Edit Item State
  const [editingItemData, setEditingItemData] = useState<{ sectionId: string, item: LineItem } | null>(null);
  const [productSearchQuery, setProductSearchQuery] = useState('');

  // Manual Add Item State
  const [manualItem, setManualItem] = useState({ description: '', quantity: 1, unit: 'item', cost: 0, type: LineItemType.LABOR });

  // Checklist / Stage Input State
  const [checklistItems, setChecklistItems] = useState<{[key: string]: number}>({});
  const [stageComplexity, setStageComplexity] = useState<string>('Standard');

  // Quick Selection State
  const [quickSelectRoom, setQuickSelectRoom] = useState<'Bathroom' | 'Kitchen' | 'Tiles' | 'Lighting'>('Bathroom');
  const [quickSelectDims, setQuickSelectDims] = useState<{ length: number, width: number, height: number }>({ length: 0, width: 0, height: 2.4 });
  const [quickSelectQuality, setQuickSelectQuality] = useState<'Basic' | 'Medium' | 'Premium'>('Medium');
  const [expandedQuickItemId, setExpandedQuickItemId] = useState<string | null>(null);
  const [isDimensionsExpanded, setIsDimensionsExpanded] = useState(true);

  // Highlights and Notifications
  const [highlightedItemId, setHighlightedItemId] = useState<string | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  // Get stage config dynamically based on project country
  const STAGE_CONFIG = getStageConfig(currentProject.country || 'UK');

  // ... (Effect hooks UNCHANGED) ...
  useEffect(() => { if (highlightedItemId) { setTimeout(() => { const el = document.getElementById(`item-${highlightedItemId}`); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }, 100); const timer = setTimeout(() => setHighlightedItemId(null), 2000); return () => clearTimeout(timer); } }, [highlightedItemId]);
  useEffect(() => { if (notification) { const timer = setTimeout(() => setNotification(null), 3000); return () => clearTimeout(timer); } }, [notification]);

  // Product Selection Handlers
  const handleProductSelect = (product: any) => {
      if (!editingItemData) return;
      const updatedItem = { ...editingItemData.item, description: product.name, unitCost: product.cost, type: product.category ? LineItemType.MATERIAL : editingItemData.item.type };
      setCurrentProject(prev => ({ ...prev, sections: prev.sections.map(s => s.id === editingItemData.sectionId ? { ...s, items: s.items.map(i => i.id === updatedItem.id ? updatedItem : i) } : s), lastModified: new Date() }));
      setActiveModal('NONE'); setProductSearchQuery(''); setEditingItemData(null); setNotification("Item Updated");
  };

  const openProductSelector = (sectionId: string, item: LineItem) => {
      setEditingItemData({ sectionId, item });
      const desc = item.description.toLowerCase();
      if (desc.includes('toilet') || desc.includes('wc')) setProductSearchQuery('toilet');
      else if (desc.includes('basin') || desc.includes('sink')) setProductSearchQuery('basin');
      else if (desc.includes('bath')) setProductSearchQuery('bath');
      else if (desc.includes('shower')) setProductSearchQuery('shower');
      else if (desc.includes('tap') || desc.includes('mixer')) setProductSearchQuery('mixer');
      else if (desc.includes('tile') || desc.includes('tiling')) setProductSearchQuery('tile');
      else if (desc.includes('radiator') || desc.includes('heating')) setProductSearchQuery('radiator');
      else setProductSearchQuery('');
      setActiveModal('PRODUCT_SELECTOR');
  };

  const filteredProducts = PRODUCT_CATALOG.filter(p => p.name.toLowerCase().includes(productSearchQuery.toLowerCase()) || p.code.toLowerCase().includes(productSearchQuery.toLowerCase()) || p.category.toLowerCase().includes(productSearchQuery.toLowerCase()));
  const t = (key: any) => getTranslation(project.country || 'UK', key);
  const getItemColor = (type: LineItemType) => { switch (type) { case LineItemType.MATERIAL: return 'bg-blue-500'; case LineItemType.LABOR: return 'bg-orange-500'; case LineItemType.PLANT: return 'bg-green-500'; case LineItemType.SUBCONTRACTOR: return 'bg-purple-500'; default: return 'bg-gray-500'; } };
  const getSectionByName = (name: string) => { return currentProject.sections.find(s => s.name === name); };
  const findSectionId = (namePartEn: string, namePartEs: string) => { const sec = currentProject.sections.find(s => s.name.toLowerCase().includes(namePartEn.toLowerCase()) || s.name.toLowerCase().includes(namePartEs.toLowerCase())); return sec ? sec.id : null; };

  // --- CRUD Operations (Immutable) UNCHANGED ---
  const handleUpdateItem = (sectionId: string, itemId: string, field: keyof LineItem, value: any) => { setCurrentProject(prev => ({ ...prev, sections: prev.sections.map(s => s.id === sectionId ? { ...s, items: s.items.map(i => i.id === itemId ? { ...i, [field]: value } : i) } : s), lastModified: new Date() })); };
  const handleUpdateRateInline = (sectionId: string, itemId: string, newRate: number) => { setCurrentProject(prev => { const section = prev.sections.find(s => s.id === sectionId); if(!section) return prev; const item = section.items.find(i => i.id === itemId); if(!item) return prev; const newUnitCost = newRate / (1 + (item.markupPercent / 100)); return { ...prev, sections: prev.sections.map(s => s.id === sectionId ? { ...s, items: s.items.map(i => i.id === itemId ? { ...i, unitCost: newUnitCost } : i) } : s), lastModified: new Date() }; }); };
  const handleSaveEditedItem = () => { if (editingItemData) { setCurrentProject(prev => ({ ...prev, sections: prev.sections.map(s => s.id === editingItemData.sectionId ? { ...s, items: s.items.map(i => i.id === editingItemData.item.id ? editingItemData.item : i) } : s), lastModified: new Date() })); setEditingItemData(null); } };
  const handleAddItem = (sectionId: string, type: LineItemType = LineItemType.MATERIAL, description: string = '', quantity: number = 1, unit: string = 'item', unitCost: number = 0) => { const newItemId = generateId(); const newItem: LineItem = { id: newItemId, description: description, quantity: quantity, unit: unit, unitCost: unitCost, markupPercent: currentProject.profitMargins[type === LineItemType.LABOR ? 'labor' : type === LineItemType.PLANT ? 'plant' : 'material'], type: type }; setCurrentProject(prev => ({ ...prev, sections: prev.sections.map(s => s.id === sectionId ? { ...s, items: [...s.items, newItem] } : s) })); setHighlightedItemId(newItemId); setNotification("Item Added"); };
  const handleAddBatchItems = (sectionId: string, newItems: LineItem[]) => { setCurrentProject(prev => ({ ...prev, sections: prev.sections.map(s => s.id === sectionId ? { ...s, items: [...s.items, ...newItems] } : s) })); if (newItems.length > 0) { setHighlightedItemId(newItems[newItems.length - 1].id); setNotification(`${newItems.length} items added`); } };
  const handleDeleteItem = (sectionId: string, itemId: string) => { setCurrentProject(prev => ({ ...prev, sections: prev.sections.map(s => s.id === sectionId ? { ...s, items: s.items.filter(i => i.id !== itemId) } : s) })); };
  
  // Quick Add Logic (UNCHANGED)
  const handleQuickAdd = (variant: QuickVariant) => { const area = quickSelectDims.length * quickSelectDims.width; const wallArea = (quickSelectDims.length + quickSelectDims.width) * 2 * quickSelectDims.height; const perim = (quickSelectDims.length + quickSelectDims.width) * 2; const qualityMult = quickSelectQuality === 'Premium' ? 1.5 : quickSelectQuality === 'Basic' ? 0.85 : 1.0; const qualitySuffix = `(${quickSelectQuality})`; let qty = 1; let cost = variant.cost * qualityMult; const unit = variant.unit; if (variant.id === 'ceiling_plasterboard') { qty = 1; const basePrice = 780; const extraPrice = 95; if (area <= 4) { cost = basePrice; } else { cost = basePrice + ((area - 4) * extraPrice); } } else if (variant.id === 'wall_half') { qty = wallArea / 2; } else if (variant.id === 'wall_full') { qty = wallArea; } else if (unit === 'm2') { qty = variant.label.toLowerCase().includes('wall') ? wallArea : area; } else if (unit === 'm') { qty = variant.label.toLowerCase().includes('skirting') || variant.label.toLowerCase().includes('strip') ? perim : quickSelectDims.length; } if (variant.id === 'base_labour') { let basePrice = 4650; if (quickSelectQuality === 'Premium') { basePrice = 7050; } const extraCost = Math.max(0, area - 4) * 95; cost = basePrice + extraCost; } if (quickSelectRoom === 'Lighting' && unit === 'item') { if (variant.label.toLowerCase().includes('downlight')) qty = Math.ceil(area / 2); } const secId = findSectionId(variant.sectionHint, variant.sectionHintEs); if (secId) { handleAddItem(secId, variant.type, `${variant.label} ${qualitySuffix}`, qty, unit, cost); } else { setNotification("Section not found for this item"); } };

  // Other Handlers (UNCHANGED)
  const toggleWorkerAssignment = (workerId: string) => { setCurrentProject(prev => { const currentWorkers = prev.assignedWorkers || []; if (currentWorkers.includes(workerId)) { return { ...prev, assignedWorkers: currentWorkers.filter(id => id !== workerId) }; } else { return { ...prev, assignedWorkers: [...currentWorkers, workerId] }; } }); };
  const handleSidebarStageClick = (stageName: string) => { if (window.innerWidth < 768) { setIsMobileSidebarOpen(false); } const element = document.getElementById(`section-${getSectionByName(stageName)?.id}`); if (element) { element.scrollIntoView({ behavior: 'smooth' }); setActiveStageId(getSectionByName(stageName)?.id || null); } };
  const handleStageAddClick = (sectionId: string, sectionName: string) => { setActiveStageId(sectionId); setActiveStageName(sectionName); setChecklistItems({}); setStageComplexity('Standard'); let configKey = Object.keys(STAGE_CONFIG).find(key => sectionName.toLowerCase().includes(key.toLowerCase())); if (configKey) { setActiveModal('STAGE_INPUT_MODAL'); } else if (sectionName.toLowerCase().includes('preliminary') || sectionName.toLowerCase().includes('gastos generales')) { setActiveModal('PRELIMINARY_COSTS'); } else { setActiveModal('ADD_ITEM_TO_STAGE'); } };
  const handleProcessStageInput = () => { if (!activeStageId) return; let configKey = Object.keys(STAGE_CONFIG).find(key => activeStageName.toLowerCase().includes(key.toLowerCase())); if (!configKey) return; const config = STAGE_CONFIG[configKey]; const itemsToAdd: LineItem[] = []; const complexityMult = stageComplexity === 'Standard' ? 1.0 : stageComplexity === 'Simple' ? 0.8 : 1.25; config.items.forEach(item => { let qty = checklistItems[item.id] || 0; if (qty > 0 && item.cost && item.cost > 0) { itemsToAdd.push({ id: generateId(), description: item.label, quantity: qty, unit: item.unit, unitCost: item.cost * complexityMult, markupPercent: 20, type: item.type }); } }); handleAddBatchItems(activeStageId, itemsToAdd); setActiveModal('NONE'); };
  const handleManualAdd = () => { if (activeStageId) { handleAddItem(activeStageId, manualItem.type, manualItem.description, manualItem.quantity, manualItem.unit, manualItem.cost); setActiveModal('NONE'); setManualItem({ description: '', quantity: 1, unit: 'item', cost: 0, type: LineItemType.LABOR }); } };
  const handleAddPreliminaryItems = () => { if (!activeStageId) return; const itemsToAdd: LineItem[] = []; Object.entries(checklistItems).forEach(([key, qtyValue]) => { const qty = qtyValue as number; if (qty > 0) { const rate = (businessDetails.preliminaryRates as any)[key] || 0; const formattedName = key.replace(/([A-Z])/g, ' $1').trim(); const type = key.includes('labourer') || key.includes('Builder') || key.includes('Supervision') ? LineItemType.LABOR : LineItemType.PLANT; itemsToAdd.push({ id: generateId(), description: formattedName.charAt(0).toUpperCase() + formattedName.slice(1), quantity: qty, unit: key.includes('Weekly') ? 'weeks' : 'items', unitCost: rate, markupPercent: 15, type: type }); } }); handleAddBatchItems(activeStageId, itemsToAdd); setActiveModal('NONE'); };
  const saveSettings = () => { onSave(currentProject); setActiveModal('NONE'); };
  const handleBack = () => { onSave(currentProject); onBack(); };
  const handleAiGenerate = async () => { setIsAiLoading(true); try { const estimates = await generateEstimates(aiPrompt); if (estimates && aiTargetSectionId) { const newItems = estimates.items.map(item => ({ id: generateId(), description: item.description, quantity: item.quantity, unit: item.unit, unitCost: item.unitCost, markupPercent: 20, type: (item.type === 'Labor' ? LineItemType.LABOR : item.type === 'Plant' ? LineItemType.PLANT : item.type === 'Subcontractor' ? LineItemType.SUBCONTRACTOR : LineItemType.MATERIAL) })); setCurrentProject(prev => ({ ...prev, sections: prev.sections.map(s => s.id === aiTargetSectionId ? { ...s, items: [...s.items, ...newItems] } : s), lastModified: new Date() })); if (newItems.length > 0) { setHighlightedItemId(newItems[newItems.length - 1].id); setNotification("AI Suggestions Added"); } setShowAiModal(false); setAiPrompt(''); } } catch (e) { console.error("AI Generation failed", e); } finally { setIsAiLoading(false); } };
  const handleAttachmentUpload = (e: React.ChangeEvent<HTMLInputElement>) => { const file = e.target.files?.[0]; if (file) { const reader = new FileReader(); reader.onloadend = () => { const res = reader.result as string; if (!currentProject.attachments.includes(res)) { setCurrentProject(prev => ({ ...prev, attachments: [...prev.attachments, res] })); } }; reader.readAsDataURL(file); } };
  const handleDeleteAttachment = (index: number) => { setCurrentProject(prev => ({ ...prev, attachments: prev.attachments.filter((_, i) => i !== index) })); };

  const { sectionTotal: projectSubtotal, discountAmount, vat: projectVat, total: projectTotal } = calculateProjectTotals(currentProject);
  
  const renderSectionCategory = (section: Section, type: LineItemType, title: string) => {
     const items = section.items.filter(i => i.type === type);
    if (items.length === 0) return null;
    return (
      <div className="mb-6 animate-in fade-in duration-500">
         <div className="flex items-center justify-between mb-2 border-b border-gray-100 pb-1"><h3 className="text-sm font-semibold text-gray-800">{title}</h3><button onClick={() => handleAddItem(section.id, type)} className="bg-gray-800 hover:bg-gray-900 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wide flex items-center gap-1 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-105 shadow-sm"><Plus size={8} strokeWidth={3} /> {t('addNew')} {title.toUpperCase()}</button></div>
         <div className="bg-white">
           <div className="grid grid-cols-12 gap-4 px-2 py-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider border-b border-gray-200"><div className="col-span-5">Item</div><div className="col-span-1 text-right">Qty.</div><div className="col-span-1 text-right">Units</div><div className="col-span-2 text-right">Rate</div><div className="col-span-2 text-right">Amount</div><div className="col-span-1"></div></div>
           <div className="divide-y divide-gray-200">{items.map(item => (
                <div 
                    key={item.id} 
                    id={`item-${item.id}`} 
                    className={`grid grid-cols-12 gap-4 px-2 py-3 items-center hover:bg-gray-50 group transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-[1.005] relative ${highlightedItemId === item.id ? 'bg-green-50 ring-2 ring-green-500 scale-[1.02] shadow-lg rounded-lg z-10' : ''}`}
                >
                    <div className="col-span-5 flex items-center gap-3"><div className={`w-2.5 h-2.5 rounded-full shrink-0 ${getItemColor(item.type)}`}></div><input className="w-full bg-white bg-transparent border-none p-0 font-medium text-gray-700 focus:ring-0 text-sm" value={item.description} onChange={(e) => handleUpdateItem(section.id, item.id, 'description', e.target.value)} /></div><div className="col-span-1 text-right flex justify-end"><NumberControl value={item.quantity} onChange={(val) => handleUpdateItem(section.id, item.id, 'quantity', val)} className="h-7 w-20" /></div><div className="col-span-1 text-right"><input className="w-full text-right bg-transparent border-none p-0 text-gray-600 text-sm focus:ring-0" value={item.unit} onChange={(e) => handleUpdateItem(section.id, item.id, 'unit', e.target.value)} /></div><div className="col-span-2 text-right"><div className="flex items-center justify-end gap-1 text-gray-700 text-sm font-medium"><input type="number" step="1" className="w-full text-right bg-transparent border-none p-0 focus:ring-0" value={calculateItemRate(item).toFixed(2)} onChange={(e) => handleUpdateRateInline(section.id, item.id, parseFloat(e.target.value) || 0)} /><span className="text-xs text-gray-500">{currentProject.currencySymbol}</span></div></div><div className="col-span-2 text-right"><div className="flex items-center justify-end gap-1 text-gray-900 text-sm font-bold"><input type="text" className="w-full text-right bg-transparent border-none p-0 focus:ring-0 cursor-default font-bold" value={calculateItemTotal(item).toFixed(2)} readOnly tabIndex={-1} /><span className="text-xs text-gray-500 font-normal">{currentProject.currencySymbol}</span></div></div><div className="col-span-1 flex justify-center items-center gap-1 opacity-0 group-hover:opacity-100 transition-all duration-200"><button onClick={() => { openProductSelector(section.id, item); }} className="bg-blue-50 text-blue-500 p-1.5 rounded-md hover:bg-blue-100 transition-colors flex items-center justify-center"><Edit size={14} /></button><button onClick={() => handleDeleteItem(section.id, item.id)} className="bg-red-50 text-red-500 p-1.5 rounded-md hover:bg-red-100 transition-colors flex items-center justify-center"><Trash2 size={14} /></button></div>
                </div>
           ))}</div>
         </div>
      </div>
    );
  };

  // Get current stage config if available
  const currentStageKey = Object.keys(STAGE_CONFIG).find(key => activeStageName.toLowerCase().includes(key.toLowerCase()));
  const currentStageConfig = currentStageKey ? STAGE_CONFIG[currentStageKey] : null;

  return (
    <div className="flex flex-col h-screen bg-gray-100 font-sans overflow-hidden">
      <style>{`.no-scrollbar::-webkit-scrollbar { display: none; } .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; } .elastic-transition { transition-timing-function: cubic-bezier(0.34, 1.56, 0.64, 1); } .scroll-smooth { scroll-behavior: smooth; }`}</style>
      {showPreview && <QuotePreview project={currentProject} businessDetails={businessDetails} onClose={() => { setShowPreview(false); setAutoDownloadPdf(false); }} autoDownload={autoDownloadPdf} />}
      <div className="bg-[#545e46] h-14 shrink-0 flex items-center px-4 justify-between shadow-md z-30 relative transition-transform duration-300">
         <div className="flex items-center gap-6">
            <button onClick={handleBack} className="bg-white text-black px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 hover:bg-gray-100 transition-all hover:scale-105 active:scale-95 shadow-sm"><ArrowLeft size={14} /> <span className="hidden sm:inline">{t('backToProjects')}</span></button>
            <button onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)} className="md:hidden text-white p-2"><Menu size={20} /></button>
            <div className="flex items-center gap-2 pl-6 h-8 border-l border-white/20 ml-2 hidden sm:flex">
                {currentProject.salesManager && salesManagers.find(m => m.name === currentProject.salesManager)?.imageUrl ? (
                    <img 
                        src={salesManagers.find(m => m.name === currentProject.salesManager)?.imageUrl} 
                        alt="Manager" 
                        className="w-8 h-8 rounded-full border border-white/30 object-cover"
                    />
                ) : (
                    <img 
                        src={`https://ui-avatars.com/api/?name=${encodeURIComponent(currentProject.salesManager || 'User')}&background=random`} 
                        alt="Manager" 
                        className="w-8 h-8 rounded-full border border-white/30"
                    />
                )}
                <div className="flex flex-col text-white"><span className="text-[10px] font-bold uppercase tracking-wider opacity-80 leading-none mb-0.5">{currentProject.salesManager || 'No Manager'}</span><span className="text-xs font-bold leading-none">{currentProject.clientName}</span></div>
            </div>
         </div>
         <div className="flex items-center gap-6 relative">
            <div className="text-white font-bold text-lg tracking-widest uppercase flex flex-col items-end leading-none hidden sm:flex"><div className="flex items-center gap-2"><span>{currentProject.country === 'ES' ? '🇪🇸' : '🇬🇧'}</span><span>OBLISK</span></div><span className="text-[8px] font-normal block tracking-widest opacity-80 uppercase">quote calculator</span></div>
            <button onClick={() => setIsActionMenuOpen(!isActionMenuOpen)} className={`text-white p-2 rounded-lg transition-colors elastic-transition duration-300 ${isActionMenuOpen ? 'bg-black scale-105' : 'hover:bg-gray-900'}`}><LayoutGrid size={24} /></button>
            {isActionMenuOpen && (
                <div className={`absolute top-12 right-0 w-72 bg-gray-900 rounded-xl shadow-2xl border border-gray-800 py-3 z-50 origin-top-right ${ANIMATION_CLASSES.modal}`}>
                    <div className="px-5 py-3 border-b border-gray-800 mb-2"><h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Quote Actions</h3></div>
                    <div className="space-y-1 px-2">
                        <button onClick={() => { setShowPreview(true); setIsActionMenuOpen(false); }} className="w-full text-left px-3 py-2.5 text-sm font-medium text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg flex items-center gap-3 transition-colors"><Eye size={16} /> {t('previewQuote')}</button>
                        <button onClick={() => { setAutoDownloadPdf(true); setShowPreview(true); setIsActionMenuOpen(false); }} className="w-full text-left px-3 py-2.5 text-sm font-medium text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg flex items-center gap-3 transition-colors"><Download size={16} /> {t('downloadPdf')}</button>
                        <button onClick={() => { setActiveModal('MATERIAL_SCHEDULE'); setIsActionMenuOpen(false); }} className="w-full text-left px-3 py-2.5 text-sm font-medium text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg flex items-center gap-3 transition-colors"><PackageCheck size={16} /> Preview Material List</button>
                    </div>
                </div>
            )}
         </div>
      </div>

      <div className="flex flex-1 overflow-hidden relative">
        {/* Sidebar */}
        <div className={`absolute md:static inset-y-0 left-0 w-72 bg-white border-r border-gray-200 flex flex-col shrink-0 z-40 shadow-2xl transition-transform duration-300 ease-in-out md:transform-none ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
           <div className="md:hidden absolute top-4 right-4 z-50"><button onClick={() => setIsMobileSidebarOpen(false)} className="text-gray-500 hover:text-black"><X size={24} /></button></div>
           
           {/* Project Settings Trigger */}
           <div className="px-4 py-4 border-b border-gray-100 shrink-0 bg-white z-20 cursor-pointer hover:bg-gray-50 transition-colors" onClick={() => setIsSettingsMenuOpen(!isSettingsMenuOpen)}><div className="flex items-center justify-between"><span className="text-xs font-bold text-gray-900 uppercase tracking-wider">{t('projectDetails')}</span><button className={`p-2 rounded-md transition-all elastic-transition duration-300 ${isSettingsMenuOpen ? 'bg-gray-200 text-black scale-105' : 'text-gray-500'}`}><Menu size={20} /></button></div></div>
           
           <div className="flex-1 overflow-y-auto no-scrollbar scroll-smooth">
               {isSettingsMenuOpen && (
                 <div className="min-h-0 bg-white border-b border-gray-200 animate-in slide-in-from-top-2 duration-200">
                   <div className="p-3 space-y-1 shadow-inner">
                     <button onClick={(e) => { e.stopPropagation(); setActiveModal('CLIENT_INFO'); setIsMobileSidebarOpen(false); }} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-all text-left font-medium"><Briefcase size={14} /> {t('clientInfo')}</button>
                     <button onClick={(e) => { e.stopPropagation(); setActiveModal('QUOTE_DETAILS'); setIsMobileSidebarOpen(false); }} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-all text-left font-medium"><FileText size={14} /> {t('quoteDetails')}</button>
                     <button onClick={(e) => { e.stopPropagation(); setActiveModal('QUOTE_ATTACHMENTS'); setIsMobileSidebarOpen(false); }} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-all text-left font-medium"><Paperclip size={14} /> {t('attachments')}</button>
                     <button onClick={(e) => { e.stopPropagation(); setActiveModal('LABOUR_COSTS'); setIsMobileSidebarOpen(false); }} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-all text-left font-medium"><Users size={14} /> {t('specificLabourCosts')}</button>
                     <button onClick={(e) => { e.stopPropagation(); setActiveModal('PROFIT_CALCULATOR'); setIsMobileSidebarOpen(false); }} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-all text-left font-medium"><Calculator size={14} /> {t('profitCalculator')}</button>
                     <button onClick={(e) => { e.stopPropagation(); setActiveModal('ACCESS_COST'); setIsMobileSidebarOpen(false); }} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-all text-left font-medium"><MapPin size={14} /> {t('accessCost')}</button>
                     <button onClick={(e) => { e.stopPropagation(); setActiveModal('LOCATION_COST'); setIsMobileSidebarOpen(false); }} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-all text-left font-medium"><MapPin size={14} /> {t('locationCost')}</button>
                   </div>
                 </div>
               )}
               
               {/* Quote Items (Quick Select) Trigger */}
               <div className="px-4 py-4 border-b border-gray-100 bg-white z-10 sticky top-0 cursor-pointer hover:bg-gray-50 transition-colors" onClick={() => setIsQuickSelectionsMenuOpen(!isQuickSelectionsMenuOpen)}><div className="flex items-center justify-between"><span className="text-xs font-bold text-gray-900 uppercase tracking-wider">Quote Items</span><button className={`p-2 rounded-md transition-all elastic-transition duration-300 ${isQuickSelectionsMenuOpen ? 'bg-gray-200 text-black scale-105' : 'text-gray-500'}`}><MousePointerClick size={20} /></button></div></div>
               
               {isQuickSelectionsMenuOpen && (
                 <div className="overflow-hidden bg-gray-50 border-b border-gray-200 animate-in slide-in-from-top-2 duration-200">
                   <div className="p-4 space-y-4">
                       <div>
                           <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-2 block">{t('quality')}</label>
                           <div className="flex bg-gray-100 p-1 rounded-lg">
                               <button className={`flex-1 py-1.5 text-[10px] font-bold rounded-md transition-colors ${quickSelectQuality === 'Basic' ? 'bg-[#545e46] text-white shadow-md' : 'bg-white text-gray-500 hover:text-gray-900 hover:bg-gray-100'}`} onClick={(e) => { e.stopPropagation(); setQuickSelectQuality('Basic'); }}>Basic</button>
                               <button className={`flex-1 py-1.5 text-[10px] font-bold rounded-md transition-colors ${quickSelectQuality === 'Medium' ? 'bg-[#545e46] text-white shadow-md' : 'bg-white text-gray-500 hover:text-gray-900 hover:bg-gray-100'}`} onClick={(e) => { e.stopPropagation(); setQuickSelectQuality('Medium'); }}>Medium</button>
                               <button className={`flex-1 py-1.5 text-[10px] font-bold rounded-md transition-colors ${quickSelectQuality === 'Premium' ? 'bg-[#545e46] text-white shadow-md' : 'bg-white text-gray-500 hover:text-gray-900 hover:bg-gray-100'}`} onClick={(e) => { e.stopPropagation(); setQuickSelectQuality('Premium'); }}>Premium</button>
                           </div>
                           <p className="text-[9px] text-gray-500 mt-2 text-center font-medium">
                               {quickSelectQuality === 'Basic' && "Laminated panels / standard finish"}
                               {quickSelectQuality === 'Medium' && "Normal ceramic tiles"}
                               {quickSelectQuality === 'Premium' && "Large format porcelain / stone"}
                           </p>
                       </div>
                       
                       {/* Room Type Selector */}
                       <div>
                           <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-2 block">{t('selectRoom')}</label>
                           <div className="grid grid-cols-2 gap-2">
                               <button onClick={(e) => { e.stopPropagation(); setQuickSelectRoom('Bathroom'); }} className={`py-1.5 px-2 rounded border text-[10px] font-medium flex items-center justify-center gap-2 transition-colors ${quickSelectRoom === 'Bathroom' ? 'bg-green-50 border-green-500 text-green-700 ring-1 ring-green-200' : 'bg-white border-gray-200 text-gray-600 hover:bg-green-50/50 hover:border-green-300'}`}><Bath size={14} /> {t('bathroom')}</button>
                               <button onClick={(e) => { e.stopPropagation(); setQuickSelectRoom('Kitchen'); }} className={`py-1.5 px-2 rounded border text-[10px] font-medium flex items-center justify-center gap-2 transition-colors ${quickSelectRoom === 'Kitchen' ? 'bg-orange-50 border-orange-500 text-orange-700 ring-1 ring-orange-200' : 'bg-white border-gray-200 text-gray-600 hover:bg-orange-50/50 hover:border-orange-300'}`}><Utensils size={14} /> {t('kitchen')}</button>
                               <button onClick={(e) => { e.stopPropagation(); setQuickSelectRoom('Tiles'); }} className={`py-1.5 px-2 rounded border text-[10px] font-medium flex items-center justify-center gap-2 transition-colors ${quickSelectRoom === 'Tiles' ? 'bg-blue-50 border-blue-500 text-blue-700 ring-1 ring-blue-200' : 'bg-white border-gray-200 text-gray-600 hover:bg-blue-50/50 hover:border-blue-300'}`}><Layers size={14} /> {t('tiles')}</button>
                               <button onClick={(e) => { e.stopPropagation(); setQuickSelectRoom('Lighting'); }} className={`py-1.5 px-2 rounded border text-[10px] font-medium flex items-center justify-center gap-2 transition-colors ${quickSelectRoom === 'Lighting' ? 'bg-yellow-50 border-yellow-500 text-yellow-700 ring-1 ring-yellow-200' : 'bg-white border-gray-200 text-gray-600 hover:bg-yellow-50/50 hover:border-yellow-300'}`}><Lightbulb size={14} /> Lighting</button>
                           </div>
                       </div>

                       {/* Dimensions Inputs (Collapsible) */}
                       <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden transition-all duration-300" onClick={(e) => e.stopPropagation()}>
                           <button 
                                onClick={() => setIsDimensionsExpanded(!isDimensionsExpanded)}
                                className={`w-full flex items-center justify-between p-3 text-left text-xs font-bold text-gray-700 hover:bg-gray-50 transition-colors ${isDimensionsExpanded ? 'bg-gray-50 text-black' : ''}`}
                           >
                               <span className="flex items-center gap-2"><Ruler size={14} /> {t('roomDimensions')}</span>
                               {isDimensionsExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                           </button>
                           
                           {isDimensionsExpanded && (
                               <div className="p-3 border-t border-gray-100 bg-white animate-in slide-in-from-top-2">
                                   <div className="grid grid-cols-2 gap-2 mb-2">
                                       <DimensionControl label={t('length')} value={quickSelectDims.length} onChange={(v) => setQuickSelectDims({...quickSelectDims, length: v})} />
                                       <DimensionControl label={t('width')} value={quickSelectDims.width} onChange={(v) => setQuickSelectDims({...quickSelectDims, width: v})} />
                                   </div>
                                   <DimensionControl label={t('height')} value={quickSelectDims.height} onChange={(v) => setQuickSelectDims({...quickSelectDims, height: v})} />
                                   
                                   <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between text-[10px] text-gray-500">
                                       <span>{t('floorArea')}: <span className="font-bold text-gray-900">{(quickSelectDims.length * quickSelectDims.width).toFixed(2)}m²</span></span>
                                       <span>{t('wallArea')}: <span className="font-bold text-gray-900">{((quickSelectDims.length + quickSelectDims.width) * 2 * quickSelectDims.height).toFixed(2)}m²</span></span>
                                   </div>
                               </div>
                           )}
                       </div>
                       
                        {/* Expandable Action Buttons */}
                        <div className="space-y-2" onClick={(e) => e.stopPropagation()}>
                            {QUICK_MENU_ITEMS[quickSelectRoom]?.map((item) => {
                                // Special handling for Labour Package (Direct Button)
                                if (item.id === 'labour_package') {
                                    const area = quickSelectDims.length * quickSelectDims.width;
                                    let baseCost = 4650;
                                    if (quickSelectQuality === 'Premium') {
                                        baseCost = 7050;
                                    }
                                    const extraCost = Math.max(0, area - 4) * 95;
                                    const cost = baseCost + extraCost;

                                    return (
                                        <button 
                                            key={item.id}
                                            onClick={() => handleQuickAdd(item.variants[0])}
                                            className="w-full flex items-center justify-between p-3 rounded-lg border border-gray-200 bg-white hover:bg-gray-100 hover:border-gray-300 transition-all group text-left shadow-sm"
                                        >
                                            <span className="text-xs font-bold text-[#545e46]">Add Labour Package</span>
                                            <span className="text-[10px] font-bold text-gray-500 group-hover:text-black">
                                                {currentProject.currencySymbol}{cost.toFixed(0)}
                                            </span>
                                        </button>
                                    );
                                }

                                return (
                                <div key={item.id} className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden transition-all duration-300">
                                    <button 
                                        onClick={() => setExpandedQuickItemId(expandedQuickItemId === item.id ? null : item.id)}
                                        className={`w-full flex items-center justify-between p-3 text-left text-xs font-bold text-gray-700 hover:bg-gray-50 transition-colors ${expandedQuickItemId === item.id ? 'bg-gray-50 text-black' : ''}`}
                                    >
                                        <span>{item.label}</span>
                                        {expandedQuickItemId === item.id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                                    </button>
                                    
                                    {expandedQuickItemId === item.id && (
                                        <div className="bg-white border-t border-gray-100 p-2 grid grid-cols-1 gap-1 animate-in slide-in-from-top-2">
                                            {item.variants.map((variant, idx) => (
                                                <button 
                                                    key={idx}
                                                    onClick={() => handleQuickAdd(variant)}
                                                    className="flex items-center justify-between p-2 rounded hover:bg-gray-50 hover:shadow-sm transition-all text-left group bg-white border border-transparent hover:border-gray-100"
                                                >
                                                    <span className="text-[10px] font-medium text-gray-600 group-hover:text-black">{variant.label}</span>
                                                    <span className="text-[9px] font-bold text-[#545e46] bg-[#545e46]/10 px-1.5 py-0.5 rounded ml-2">
                                                        {variant.cost > 0 ? `${currentProject.currencySymbol}${(variant.cost * (quickSelectQuality === 'Premium' ? 1.5 : quickSelectQuality === 'Basic' ? 0.85 : 1.0)).toFixed(0)}` : 'Calc'}
                                                    </span>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )})}
                        </div>
                   </div>
                 </div>
               )}
               {/* ... Construction Items list ... */}
                <div className="px-4 py-4 border-b border-gray-100 bg-white z-10 sticky top-0 cursor-pointer hover:bg-gray-50 transition-colors" onClick={() => setIsConstructionItemsOpen(!isConstructionItemsOpen)}>
                   <div className="flex items-center justify-between">
                       <div className="flex items-center gap-2">
                           <Menu size={16} className="text-gray-400" />
                           <span className="text-xs font-bold text-gray-900 uppercase tracking-wider">Construction Items</span>
                       </div>
                       {isConstructionItemsOpen ? <ChevronUp size={16} className="text-gray-400"/> : <ChevronDown size={16} className="text-gray-400"/>}
                   </div>
               </div>
               
               {isConstructionItemsOpen && (
                   <div className="px-2 py-2 animate-in slide-in-from-top-2 duration-200">
                       <div className="space-y-1">
                           {currentProject.sections.map(section => (
                               <div key={section.id} className="w-full flex items-center justify-between px-3 py-3 text-sm text-gray-700 hover:bg-gray-100 rounded-lg group transition-colors border border-transparent hover:border-gray-200">
                                   <div className="flex-1 cursor-pointer truncate pr-2 font-medium" onClick={() => handleSidebarStageClick(section.name)}>{section.name}</div>
                                   <div className="flex items-center gap-2">
                                       <span className={`text-xs ${calculateSectionTotal(section) > 0 ? 'font-bold text-gray-900' : 'text-gray-400'}`}>{currentProject.currencySymbol}{calculateSectionTotal(section).toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0})}</span>
                                       <button onClick={(e) => { e.stopPropagation(); handleStageAddClick(section.id, section.name); setIsMobileSidebarOpen(false); }} className="bg-gray-200 hover:bg-black hover:text-white text-gray-600 p-1 rounded transition-colors" title="Add Item"><Plus size={12} /></button>
                                   </div>
                               </div>
                           ))}
                       </div>
                   </div>
               )}
           </div>
           <div className="bg-[#545e46] text-white p-6 shrink-0 z-20"><div className="flex items-center gap-3 mb-1"><span className="font-bold tracking-wider text-xs opacity-80">{t('total')}:</span></div><div className="text-3xl font-bold">{currentProject.currencySymbol}{projectTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div></div>
        </div>
        <div className="flex-1 overflow-y-auto bg-gray-100 p-4 md:p-8 relative no-scrollbar scroll-smooth">
           {isMobileSidebarOpen && (<div className="fixed inset-0 bg-black/50 z-30 md:hidden" onClick={() => setIsMobileSidebarOpen(false)} />)}
           <div className="max-w-[90%] mx-auto pb-20">
              {/* ... Header and main list ... */}
              {currentProject.imageUrl && (<div className="w-full h-32 md:h-48 rounded-xl overflow-hidden mb-6 shadow-sm border border-gray-200"><img src={currentProject.imageUrl} className="w-full h-full object-cover" alt="Project" /></div>)}
              <div className="mb-8">
                  <div className="flex flex-col gap-2">
                      <input type="text" value={currentProject.clientName} onChange={(e) => setCurrentProject(prev => ({ ...prev, clientName: e.target.value }))} className="text-4xl font-bold text-gray-900 bg-transparent border-none p-0 focus:ring-0 w-full placeholder-gray-400 mb-2" placeholder="Project Name" />
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                          {currentProject.clientDetails.phone && (<a href={`https://wa.me/${currentProject.clientDetails.phone.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="w-fit flex items-center gap-2 text-white font-bold text-xs px-3 py-1.5 bg-[#25D366] hover:bg-[#128C7E] rounded-full transition-colors shadow-sm"><WhatsAppIcon size={14} className="text-white" /><span>{t('contactClient')}: {currentProject.clientDetails.name || 'Client'}</span></a>)}
                          <div className="relative">
                              <button onClick={() => setShowTeamDropdown(!showTeamDropdown)} className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full text-xs font-bold text-gray-700 shadow-sm border border-gray-100 hover:bg-gray-50"><HardHat size={14} className="text-gray-500"/><span>Construction Team ({currentProject.assignedWorkers?.length || 0})</span><ChevronDown size={14}/></button>
                              {showTeamDropdown && (<div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 p-3 z-30 animate-in fade-in zoom-in-95"><h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Select Workers</h4><div className="space-y-1 max-h-48 overflow-y-auto">{workers.filter(w => w.country === currentProject.country).length > 0 ? workers.filter(w => w.country === currentProject.country).map(worker => (<button key={worker.id} onClick={() => toggleWorkerAssignment(worker.id)} className={`w-full flex items-center gap-3 p-2 rounded-lg text-left transition-colors ${currentProject.assignedWorkers?.includes(worker.id) ? 'bg-blue-50 text-blue-800' : 'hover:bg-gray-50'}`}>{worker.imageUrl ? <img src={worker.imageUrl} className="w-6 h-6 rounded-full object-cover" alt=""/> : <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-[10px] font-bold">{worker.name.charAt(0)}</div>}<div className="flex-1"><div className="text-xs font-bold">{worker.name}</div><div className="text-[10px] text-gray-500">{worker.role}</div></div>{currentProject.assignedWorkers?.includes(worker.id) && <CheckSquare size={14} className="text-blue-500"/>}</button>)) : (<p className="text-xs text-gray-400 italic text-center py-2">No workers added for {currentProject.country} yet.</p>)}</div></div>)}
                          </div>
                      </div>
                      <div className="flex items-center flex-wrap gap-4 text-gray-600"><div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg shadow-sm border border-gray-100 group-address"><a href={`https://maps.google.com/?q=${encodeURIComponent(currentProject.address)}`} target="_blank" rel="noopener noreferrer" className="cursor-pointer hover:text-blue-600"><MapPin size={16} className="text-gray-400 hover:text-blue-600" /></a><div className="flex-1 relative"><input value={currentProject.address} onChange={(e) => setCurrentProject(prev => ({ ...prev, address: e.target.value, clientDetails: { ...prev.clientDetails, addressLine1: e.target.value } }))} className="bg-transparent border-none p-0 focus:ring-0 text-sm w-64 text-gray-600" placeholder="Add project address..." /></div></div></div>
                  </div>
              </div>
              
              <div className="bg-white rounded-none shadow-2xl min-h-[800px] p-6 md:p-12 relative">
                 {currentProject.sections.filter(s => s.items.length > 0).map((section) => (
                   <div key={section.id} id={`section-${section.id}`} className="mb-12 animate-in slide-in-from-bottom-4 elastic-transition duration-700 border-b-2 border-gray-200 pb-8 last:border-0">
                      <div className="mb-4"><div className="flex items-center gap-4 flex-wrap"><h2 className="text-xl font-bold text-gray-900">{section.name}</h2><button onClick={() => { handleStageAddClick(section.id, section.name); }} className="bg-gray-800 hover:bg-gray-900 text-white text-[8px] font-bold px-2 py-1 rounded-full uppercase tracking-wide flex items-center gap-1 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-105 shadow-sm whitespace-nowrap shrink-0"><Plus size={8} strokeWidth={3} /> {t('addNew')} {section.name.toUpperCase()}</button><button onClick={() => { setAiTargetSectionId(section.id); setShowAiModal(true); }} className="bg-purple-100 hover:bg-purple-200 text-purple-700 text-[8px] font-bold px-2 py-1 rounded-full uppercase tracking-wide flex items-center gap-1 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-105 shadow-sm whitespace-nowrap shrink-0"><Wand2 size={8} strokeWidth={3} /> {t('aiSuggest')}</button></div>{section.description && <p className="text-gray-600 mt-2 whitespace-pre-wrap">{section.description}</p>}</div>
                      {renderSectionCategory(section, LineItemType.LABOR, t('labour'))}
                      {renderSectionCategory(section, LineItemType.MATERIAL, t('materials'))}
                      {renderSectionCategory(section, LineItemType.PLANT, t('hire'))}
                      {renderSectionCategory(section, LineItemType.SUBCONTRACTOR, t('subcontractor'))}
                      <div className="mt-6 pt-4 flex justify-between items-center text-gray-900 border-t border-gray-50"><span className="font-semibold text-lg tracking-wide">{t('total')}:</span><span className="font-bold text-xl">{currentProject.currencySymbol}{calculateSectionTotal(section).toLocaleString(undefined, {minimumFractionDigits: 2})}</span></div>
                   </div>
                 ))}
                 
                 {currentProject.sections.some(s => s.items.length > 0) && (<div className="mt-12 pt-8 border-t-2 border-gray-100 flex flex-col gap-3 items-end">
                    <div className="flex justify-between w-full max-w-sm"><span className="text-gray-500 font-medium">{t('subtotal')}</span><span className="text-gray-800 font-bold">{currentProject.currencySymbol}{projectSubtotal.toLocaleString(undefined, {minimumFractionDigits: 2})}</span></div>
                    {currentProject.accessCost > 0 && <div className="flex justify-between w-full max-w-sm"><span className="text-gray-500 font-medium">{t('accessCost')}</span><span className="text-gray-800 font-bold">{currentProject.currencySymbol}{currentProject.accessCost.toLocaleString(undefined, {minimumFractionDigits: 2})}</span></div>}
                    {currentProject.locationCost > 0 && <div className="flex justify-between w-full max-w-sm"><span className="text-gray-500 font-medium">{t('locationCost')}</span><span className="text-gray-800 font-bold">{currentProject.currencySymbol}{currentProject.locationCost.toLocaleString(undefined, {minimumFractionDigits: 2})}</span></div>}
                    <div className="flex justify-between w-full max-w-sm items-center py-1"><span className="text-gray-500 font-medium text-sm">{t('specialDiscount')} (%)</span><input type="number" min="0" max="100" value={currentProject.specialDiscount === 0 ? '' : currentProject.specialDiscount} placeholder="0" onChange={(e) => setCurrentProject(prev => ({...prev, specialDiscount: parseFloat(e.target.value) || 0}))} className="w-16 text-right bg-white border-b border-gray-300 focus:border-blue-500 outline-none font-bold text-gray-800 text-sm py-0" /></div>
                    {currentProject.specialDiscount && currentProject.specialDiscount > 0 ? (<div className="flex justify-between w-full max-w-sm text-sm text-red-500 font-medium"><span>- {currentProject.currencySymbol}{discountAmount.toLocaleString(undefined, {minimumFractionDigits: 2})}</span></div>) : null}
                    <div className="flex justify-between w-full max-w-sm"><span className="text-gray-500 font-medium">{t('vat')} @ {currentProject.vatRate}%</span><span className="text-gray-800 font-bold">{currentProject.currencySymbol}{projectVat.toLocaleString(undefined, {minimumFractionDigits: 2})}</span></div>
                    <div className="flex justify-between w-full max-w-sm border-t border-gray-200 pt-3 mt-1"><span className="text-xl font-bold text-gray-800 uppercase tracking-wider">{t('grandTotal')}</span><span className="text-3xl font-bold text-gray-900">{currentProject.currencySymbol}{projectTotal.toLocaleString(undefined, {minimumFractionDigits: 2})}</span></div>
                 </div>)}
                 {currentProject.sections.every(s => s.items.length === 0) && <div className="text-center py-32 border-2 border-dashed border-gray-100 rounded-xl"><p className="text-gray-400">{t('emptyQuote')}</p></div>}
              </div>
           </div>
        </div>
      </div>

      {/* Notification Toast */}
      {notification && (
          <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-6 py-3 rounded-full shadow-2xl z-[100] flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4">
              <CheckCircle2 size={20} className="text-green-400" />
              <span className="font-bold text-sm">{notification}</span>
          </div>
      )}

      {/* SPECIAL MODALS */}
      
      {/* MATERIAL SCHEDULE MODAL - NEW FEATURE */}
      {activeModal === 'MATERIAL_SCHEDULE' && (
         <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
             <div className={`bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col ${ANIMATION_CLASSES.modal}`}>
                <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-white sticky top-0 z-10">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2"><PackageCheck /> Preview Material List</h2>
                        <p className="text-xs text-gray-500">Detailed list of bills and materials to order.</p>
                    </div>
                    <div className="flex gap-2">
                        <button onClick={() => window.print()} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-bold text-sm hover:bg-gray-200 flex items-center gap-2 transition-colors"><Download size={14} /> Print / Save</button>
                        <button onClick={() => setActiveModal('NONE')}><X className="text-gray-400 hover:text-gray-600" /></button>
                    </div>
                </div>
                
                <div className="flex-1 overflow-y-auto p-8 bg-white printable-area">
                    <div className="mb-8 border-b pb-4">
                        <h1 className="text-2xl font-bold mb-2">{currentProject.clientName} - Material List</h1>
                        <p className="text-sm text-gray-500">Generated on {new Date().toLocaleDateString()}</p>
                    </div>

                    {currentProject.sections.filter(s => s.items.some(i => i.type === LineItemType.MATERIAL || i.type === LineItemType.PLANT)).length === 0 ? (
                        <div className="text-center py-12 text-gray-400 italic">No materials found in this quote.</div>
                    ) : (
                        <div className="space-y-8">
                            {currentProject.sections.map(section => {
                                const materials = section.items.filter(i => i.type === LineItemType.MATERIAL || i.type === LineItemType.PLANT);
                                if (materials.length === 0) return null;
                                return (
                                    <div key={section.id}>
                                        <h3 className="font-bold text-lg text-gray-800 mb-3 uppercase tracking-wide border-b border-gray-100 pb-1">{section.name}</h3>
                                        <table className="w-full text-sm">
                                            <thead>
                                                <tr className="text-left text-gray-500 border-b border-gray-100">
                                                    <th className="py-2 font-medium w-1/2">Description</th>
                                                    <th className="py-2 font-medium text-right">Qty</th>
                                                    <th className="py-2 font-medium text-right">Unit</th>
                                                    <th className="py-2 font-medium text-right">Est. Cost</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {materials.map(item => (
                                                    <tr key={item.id} className="border-b border-gray-50">
                                                        <td className="py-2 pr-4">{item.description}</td>
                                                        <td className="py-2 text-right font-mono">{item.quantity}</td>
                                                        <td className="py-2 text-right text-gray-500">{item.unit}</td>
                                                        <td className="py-2 text-right font-mono text-gray-900">{currentProject.currencySymbol}{item.unitCost.toFixed(2)}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
             </div>
         </div>
      )}

      {/* ... Other Modals (PRODUCT_SELECTOR, STAGE_INPUT, etc. with applied animations) ... */}
      {activeModal === 'PRODUCT_SELECTOR' && editingItemData && (
         <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
             <div className={`bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col ${ANIMATION_CLASSES.modal}`}>
                {/* ... existing product selector content ... */}
                <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-white sticky top-0 z-10">
                    <h2 className="text-xl font-bold text-gray-900">Select Product</h2>
                    <button onClick={() => setActiveModal('NONE')}><X className="text-gray-400 hover:text-gray-600" /></button>
                </div>
                <div className="p-4 border-b border-gray-100 bg-gray-50 flex gap-4 items-center">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <input type="text" placeholder="Search catalog by name, code or category..." value={productSearchQuery} onChange={(e) => setProductSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium" autoFocus />
                    </div>
                    <div className="text-xs font-bold text-gray-500 bg-white px-3 py-2 rounded border border-gray-200">{filteredProducts.length} items found</div>
                </div>
                <div className="flex-1 overflow-y-auto bg-white p-4">
                    <div className="grid grid-cols-1 gap-2">
                        {filteredProducts.map((product) => (
                            <button key={product.id} onClick={() => handleProductSelect(product)} className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:border-black hover:shadow-md transition-all group text-left bg-white">
                                <div className="flex items-center gap-4"><div className="w-10 h-10 rounded bg-gray-100 flex items-center justify-center text-gray-400"><Tag size={16} /></div><div><div className="font-bold text-gray-800 text-sm group-hover:text-black">{product.name}</div><div className="flex items-center gap-2 mt-0.5"><span className="text-[10px] font-bold bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">{product.code}</span><span className="text-[10px] text-gray-400 uppercase tracking-wide">{product.category}</span></div></div></div>
                                <div className="flex flex-col items-end"><span className="font-bold text-gray-900">{currentProject.currencySymbol}{product.cost}</span><span className="text-[10px] text-gray-400">Unit Cost</span></div>
                            </button>
                        ))}
                        {filteredProducts.length === 0 && (<div className="text-center py-12 text-gray-400"><p className="font-bold">No products found</p><p className="text-xs mt-1">Try searching for 'Toilet', 'Basin', or 'Tap'</p></div>)}
                    </div>
                </div>
             </div>
         </div>
      )}
      
      {activeModal === 'PRELIMINARY_COSTS' && (<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"><div className={`bg-white rounded-xl shadow-2xl w-full max-w-lg ${ANIMATION_CLASSES.modal}`}><ModalHeader title="Standard Rates" onClose={() => setActiveModal('NONE')} /><div className="p-6 overflow-y-auto max-h-[60vh] bg-white"><div className="space-y-2">{Object.entries(businessDetails.preliminaryRates).map(([key, rate]) => (<div key={key} className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg"><div className="flex-1"><p className="text-sm font-bold text-gray-900">{key.replace(/([A-Z])/g, ' $1').trim()}</p><p className="text-xs text-gray-500">{currentProject.currencySymbol}{rate} per unit/week</p></div><div className="flex items-center gap-2"><span className="text-xs font-bold text-gray-400 w-8 text-right">Qty</span><NumberControl value={checklistItems[key] || 0} onChange={(val) => setChecklistItems({...checklistItems, [key]: val})} className="h-8 w-24" /></div></div>))}</div></div><ModalFooter onSave={handleAddPreliminaryItems} label="Add Selected Items" /></div></div>)}
      {activeModal === 'STAGE_INPUT_MODAL' && currentStageConfig && (<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"><div className={`bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto no-scrollbar ${ANIMATION_CLASSES.modal}`}><ModalHeader title={activeStageName} onClose={() => setActiveModal('NONE')} /><div className="p-6 bg-white">{currentStageConfig.complexity && (<div className="mb-6 bg-white p-4 rounded-lg border border-gray-200 shadow-sm"><label className="block text-xs font-bold text-gray-500 uppercase mb-2">Complexity / Difficulty</label><div className="flex bg-gray-100 p-1 rounded-lg">{['Simple', 'Standard', 'Difficult'].map(level => (<button key={level} onClick={() => setStageComplexity(level)} className={`flex-1 py-2 text-xs font-bold rounded-md transition-colors ${stageComplexity === level ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-900'}`}>{level}</button>))}</div></div>)}<div className="grid grid-cols-1 gap-2">{currentStageConfig.items.map((item) => (<div key={item.id} className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg"><div className="flex-1 pr-4"><p className="text-sm font-bold text-gray-900">{item.label}</p>{item.category && <p className="text-[10px] text-gray-400 uppercase tracking-wide">{item.category}</p>}</div><div className="flex items-center gap-2"><span className="text-xs font-bold text-gray-400 w-12 text-right">{item.unit}</span><NumberControl value={checklistItems[item.id] || 0} onChange={(val) => setChecklistItems({...checklistItems, [item.id]: val})} className="w-24" /></div></div>))}</div></div><ModalFooter onSave={handleProcessStageInput} label="Add to Quote" /></div></div>)}
      {activeModal === 'ADD_ITEM_TO_STAGE' && (<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"><div className={`bg-white rounded-xl shadow-2xl w-full max-w-md ${ANIMATION_CLASSES.modal}`}><ModalHeader title={`Add Item to ${currentProject.sections.find(s => s.id === activeStageId)?.name}`} onClose={() => setActiveModal('NONE')} /><div className="p-6 space-y-4"><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Description</label><input type="text" value={manualItem.description} onChange={(e) => setManualItem({...manualItem, description: e.target.value})} className="w-full bg-white border border-gray-200 p-2 rounded outline-none focus:ring-1 focus:ring-blue-500" placeholder="e.g. Install Drywall"/></div><div className="grid grid-cols-2 gap-4"><InputRow label="Quantity" value={manualItem.quantity} onChange={(v: number) => setManualItem({...manualItem, quantity: v})} /><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Unit</label><input type="text" value={manualItem.unit} onChange={(e) => setManualItem({...manualItem, unit: e.target.value})} className="w-full bg-white border border-gray-200 p-2 rounded outline-none focus:ring-1 focus:ring-blue-500" placeholder="e.g. m2"/></div></div><div className="grid grid-cols-2 gap-4"><InputRow label="Unit Cost" value={manualItem.cost} onChange={(v: number) => setManualItem({...manualItem, cost: v})} unit={currentProject.currencySymbol} /><SelectRow label="Type" value={manualItem.type} onChange={(v: string) => setManualItem({...manualItem, type: v as LineItemType})} options={[LineItemType.LABOR, LineItemType.MATERIAL, LineItemType.PLANT, LineItemType.SUBCONTRACTOR]} /></div></div><ModalFooter onSave={handleManualAdd} label="Add Item" /></div></div>)}
      {activeModal === 'ACCESS_COST' && (<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"><div className={`bg-white rounded-xl shadow-2xl w-full max-w-sm ${ANIMATION_CLASSES.modal}`}><ModalHeader title="Access Cost" onClose={() => setActiveModal('NONE')} /><div className="p-6 space-y-4"><InputRow label="Cost" value={currentProject.accessCost} onChange={(v: number) => setCurrentProject(prev => ({...prev, accessCost: v}))} /><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Description</label><input value={currentProject.accessCostDescription} onChange={(e) => setCurrentProject(prev => ({...prev, accessCostDescription: e.target.value}))} className="w-full bg-white border border-gray-200 p-2 rounded outline-none" /></div></div><ModalFooter onSave={saveSettings} label="Save" /></div></div>)}
      {activeModal === 'LOCATION_COST' && (<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"><div className={`bg-white rounded-xl shadow-2xl w-full max-w-sm ${ANIMATION_CLASSES.modal}`}><ModalHeader title="Location Cost" onClose={() => setActiveModal('NONE')} /><div className="p-6 space-y-4"><InputRow label="Cost" value={currentProject.locationCost} onChange={(v: number) => setCurrentProject(prev => ({...prev, locationCost: v}))} /><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Description</label><input value={currentProject.locationCostDescription} onChange={(e) => setCurrentProject(prev => ({...prev, locationCostDescription: e.target.value}))} className="w-full bg-white border border-gray-200 p-2 rounded outline-none" /></div></div><ModalFooter onSave={saveSettings} label="Save" /></div></div>)}
      {activeModal === 'CLIENT_INFO' && (<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"><div className={`bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto no-scrollbar ${ANIMATION_CLASSES.modal}`}><ModalHeader title="Client Details" onClose={() => setActiveModal('NONE')} /><div className="p-6 space-y-4"><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Client Name</label><input type="text" value={currentProject.clientDetails.name} onChange={(e) => setCurrentProject(prev => ({...prev, clientDetails: {...prev.clientDetails, name: e.target.value}}))} className="w-full bg-white border border-gray-200 p-2 rounded outline-none focus:ring-1 focus:ring-blue-500" /></div><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Phone</label><input type="text" value={currentProject.clientDetails.phone} onChange={(e) => setCurrentProject(prev => ({...prev, clientDetails: {...prev.clientDetails, phone: e.target.value}}))} className="w-full bg-white border border-gray-200 p-2 rounded outline-none focus:ring-1 focus:ring-blue-500" /></div><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Email</label><input type="email" value={currentProject.clientDetails.email} onChange={(e) => setCurrentProject(prev => ({...prev, clientDetails: {...prev.clientDetails, email: e.target.value}}))} className="w-full bg-white border border-gray-200 p-2 rounded outline-none focus:ring-1 focus:ring-blue-500" /></div><hr className="border-gray-100 my-2" /><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Address Line 1</label><input type="text" value={currentProject.clientDetails.addressLine1} onChange={(e) => setCurrentProject(prev => ({...prev, clientDetails: {...prev.clientDetails, addressLine1: e.target.value}}))} className="w-full bg-white border border-gray-200 p-2 rounded outline-none focus:ring-1 focus:ring-blue-500" /></div><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Address Line 2</label><input type="text" value={currentProject.clientDetails.addressLine2} onChange={(e) => setCurrentProject(prev => ({...prev, clientDetails: {...prev.clientDetails, addressLine2: e.target.value}}))} className="w-full bg-white border border-gray-200 p-2 rounded outline-none focus:ring-1 focus:ring-blue-500" /></div><div className="grid grid-cols-2 gap-4"><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Town / City</label><input type="text" value={currentProject.clientDetails.townCity} onChange={(e) => setCurrentProject(prev => ({...prev, clientDetails: {...prev.clientDetails, townCity: e.target.value}}))} className="w-full bg-white border border-gray-200 p-2 rounded outline-none focus:ring-1 focus:ring-blue-500" /></div><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Postcode</label><input type="text" value={currentProject.clientDetails.postcode} onChange={(e) => setCurrentProject(prev => ({...prev, clientDetails: {...prev.clientDetails, postcode: e.target.value}}))} className="w-full bg-white border border-gray-200 p-2 rounded outline-none focus:ring-1 focus:ring-blue-500" /></div></div></div><ModalFooter onSave={saveSettings} label="Save Changes" /></div></div>)}
      {activeModal === 'QUOTE_DETAILS' && (<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"><div className={`bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto no-scrollbar ${ANIMATION_CLASSES.modal}`}><ModalHeader title="Quote Details" onClose={() => setActiveModal('NONE')} /><div className="p-6 space-y-4"><div className="grid grid-cols-2 gap-4"><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Quote Date</label><input type="date" value={currentProject.quoteDate} onChange={(e) => setCurrentProject(prev => ({...prev, quoteDate: e.target.value}))} className="w-full bg-white border border-gray-200 p-2 rounded outline-none focus:ring-1 focus:ring-blue-500" /></div><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Sales Manager</label><input type="text" value={currentProject.salesManager} onChange={(e) => setCurrentProject(prev => ({...prev, salesManager: e.target.value}))} className="w-full bg-white border border-gray-200 p-2 rounded outline-none focus:ring-1 focus:ring-blue-500" /></div><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Currency Symbol</label><input type="text" value={currentProject.currencySymbol} onChange={(e) => setCurrentProject(prev => ({...prev, currencySymbol: e.target.value}))} className="w-full bg-white border border-gray-200 p-2 rounded outline-none focus:ring-1 focus:ring-blue-500" /></div><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">VAT Rate (%)</label><input type="number" value={currentProject.vatRate} onChange={(e) => setCurrentProject(prev => ({...prev, vatRate: parseFloat(e.target.value)}))} className="w-full bg-white border border-gray-200 p-2 rounded outline-none focus:ring-1 focus:ring-blue-500" /></div></div><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Project Specific Notes</label><textarea value={currentProject.projectNotes} onChange={(e) => setCurrentProject(prev => ({...prev, projectNotes: e.target.value}))} className="w-full bg-white border border-gray-200 p-2 rounded outline-none h-24 resize-none" placeholder="Notes specific to this project..." /></div><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Additional Terms / Notes</label><textarea value={currentProject.additionalNotes} onChange={(e) => setCurrentProject(prev => ({...prev, additionalNotes: e.target.value}))} className="w-full bg-white border border-gray-200 p-2 rounded outline-none h-24 resize-none" placeholder="Add additional terms..." /></div></div><ModalFooter onSave={saveSettings} label="Save Changes" /></div></div>)}

      {activeModal === 'QUOTE_ATTACHMENTS' && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className={`bg-white rounded-xl shadow-2xl w-full max-w-lg ${ANIMATION_CLASSES.modal}`}>
                  <ModalHeader title="Attachments" onClose={() => setActiveModal('NONE')} />
                  <div className="p-6">
                      <div className="grid grid-cols-2 gap-4 mb-4">
                          {currentProject.attachments.map((att, idx) => (
                              <div key={idx} className="relative group aspect-square bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                                  <img src={att} className="w-full h-full object-cover" />
                                  <button onClick={() => handleDeleteAttachment(idx)} className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={12} /></button>
                              </div>
                          ))}
                          <div onClick={() => attachmentInputRef.current?.click()} className="aspect-square bg-white border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center text-gray-400 cursor-pointer hover:bg-gray-50 transition-colors">
                              <Upload size={24} />
                              <span className="text-xs mt-2 font-bold">Upload</span>
                          </div>
                      </div>
                      <input type="file" ref={attachmentInputRef} onChange={handleAttachmentUpload} className="hidden" accept="image/*" />
                  </div>
                  <ModalFooter onSave={() => setActiveModal('NONE')} label="Done" />
              </div>
          </div>
      )}

      {activeModal === 'LABOUR_COSTS' && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className={`bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto no-scrollbar ${ANIMATION_CLASSES.modal}`}>
                  <ModalHeader title="Project Labour Rates" onClose={() => setActiveModal('NONE')} />
                  <div className="p-6 space-y-4">
                      {currentProject.labourRates.map(rate => (
                          <div key={rate.id} className="flex items-center gap-4">
                              <div className="flex-1 text-sm font-bold text-gray-700">{rate.role}</div>
                              <div className="flex items-center gap-2">
                                  <span className="text-xs text-gray-400">{currentProject.currencySymbol}</span>
                                  <input 
                                      type="number" 
                                      value={rate.rate} 
                                      onChange={(e) => setCurrentProject(prev => ({
                                          ...prev, 
                                          labourRates: prev.labourRates.map(r => r.id === rate.id ? {...r, rate: parseFloat(e.target.value) || 0} : r)
                                      }))}
                                      className="w-20 p-2 border border-gray-200 rounded text-right text-sm font-bold bg-white"
                                  />
                                  <span className="text-xs text-gray-400 w-16">{rate.unit}</span>
                              </div>
                          </div>
                      ))}
                  </div>
                  <ModalFooter onSave={saveSettings} label="Save Rates" />
              </div>
          </div>
      )}

      {activeModal === 'PROFIT_CALCULATOR' && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className={`bg-white rounded-xl shadow-2xl w-full max-w-md ${ANIMATION_CLASSES.modal}`}>
                  <ModalHeader title="Profit Margins (%)" onClose={() => setActiveModal('NONE')} />
                  <div className="p-6 space-y-4">
                      <InputRow label="Material Margin" value={currentProject.profitMargins.material} onChange={(v: number) => setCurrentProject(prev => ({...prev, profitMargins: {...prev.profitMargins, material: v}}))} unit="%" />
                      <InputRow label="Labor Margin" value={currentProject.profitMargins.labor} onChange={(v: number) => setCurrentProject(prev => ({...prev, profitMargins: {...prev.profitMargins, labor: v}}))} unit="%" />
                      <InputRow label="Plant Margin" value={currentProject.profitMargins.plant} onChange={(v: number) => setCurrentProject(prev => ({...prev, profitMargins: {...prev.profitMargins, plant: v}}))} unit="%" />
                      <InputRow label="Subcontractor Margin" value={currentProject.profitMargins.subcontractor} onChange={(v: number) => setCurrentProject(prev => ({...prev, profitMargins: {...prev.profitMargins, subcontractor: v}}))} unit="%" />
                  </div>
                  <ModalFooter onSave={saveSettings} label="Update Margins" />
              </div>
          </div>
      )}

      {/* AI Modal */}
      {showAiModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className={`bg-white rounded-xl shadow-2xl w-full max-w-lg ${ANIMATION_CLASSES.modal}`}>
                  <div className="flex justify-between items-center p-6 border-b border-gray-100">
                      <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2"><Wand2 className="text-purple-600" /> AI Suggestions</h2>
                      <button onClick={() => setShowAiModal(false)}><X className="text-gray-400 hover:text-gray-600" /></button>
                  </div>
                  <div className="p-6">
                      <textarea 
                          value={aiPrompt} 
                          onChange={(e) => setAiPrompt(e.target.value)} 
                          placeholder="Describe what you want to add... (e.g., 'Install 30m2 of oak flooring with insulation')"
                          className="w-full border border-gray-200 rounded-lg p-4 h-32 resize-none focus:ring-2 focus:ring-purple-500 outline-none mb-4 text-sm"
                      />
                      <button 
                          onClick={handleAiGenerate} 
                          disabled={isAiLoading || !aiPrompt.trim()}
                          className="w-full bg-purple-600 text-white py-3 rounded-lg font-bold hover:bg-purple-700 disabled:opacity-50 flex items-center justify-center gap-2 transition-colors"
                      >
                          {isAiLoading ? <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" /> : <Wand2 size={16} />}
                          Generate Items
                      </button>
                  </div>
              </div>
          </div>
      )}

    </div>
  );
};

export default QuoteEditor;
