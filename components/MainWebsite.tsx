
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { ChevronDown, Menu, X, ArrowRight, Instagram, Linkedin, Mail, MapPin, CheckCircle2, Edit2, Check, PenLine, Image as ImageIcon, Move, Plus, Minus, Type, Scaling, Send, User, Phone, Loader2, Upload, ZoomIn, ZoomOut, LayoutGrid, RefreshCw, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { WhatsAppIcon } from '../utils';
import { dbService } from '../services/db';
import { uploadImage } from '../lib/uploadImage';
import { supabase } from '../lib/supabase';

interface MainWebsiteProps {
    onNavigateToLogin: () => void;
    isEditable?: boolean;
    onCloseEditor?: () => void;
    initialLang?: Lang;
}

type Lang = 'EN' | 'ES' | 'CA';
type Tab = 'STUDIO' | 'RENOVATIONS' | 'PROJECTS';

interface ContentStructure {
    brand: { logo: string; name: string };
    nav: { studio: string; renovations: string; projects: string; contact: string; login: string; request_visit: string };
    hero: { title: string; subtitle: string; scroll: string; bgImage: string };
    mid_section_title: string;
    intro: { title: string; text: string };
    transformation: { title: string; before_label: string; after_label: string; before_image: string; after_image: string };
    our_values: { title: string; text: string };
    renovation_types: {
        title: string;
        intro_text: string;
        planning_title: string;
        planning_text: string;
        installations_title: string;
        installations_text: string;
        items: { title: string; desc: string; img: string }[];
    };
    services: {
        title: string;
        items: { title: string; desc: string; img: string }[];
    };
    process_gallery: {
        title: string;
        items: { title: string; img: string }[];
    };
    process: {
        title: string;
        steps: { title: string; text: string }[];
    };
    interim_video: {
        url: string;
    };
    why_us: {
        title: string;
        text: string;
    };
    studio: {
        title: string;
        text: string[];
        image: string;
        team_image: string;
        team_title: string;
        video: string;
        philosophy_title: string;
        philosophy_text: string;
        expertise_title: string;
        expertise_text: string[];
        locations_title: string;
        locations_spain: string[];
        locations_uk: string[];
        locations_img_spain: string;
        locations_img_uk: string;
    };
    projects: {
        page_title: string;
        title: string;
        items: {
            title: string;
            category: string;
            img: string;
            description?: string;
            location?: string;
            year?: string;
            gallery?: string[];
            full_text?: string;
        }[];
        why_title: string;
        why_text: string[];
        team_title: string;
        team_subtitle: string;
        team_text: string;
        moodboard_title: string;
        moodboard_items: { title: string; img: string }[];
    };
    footer: {
        contact: string;
        email: string;
        phone: string;
        address_uk: string;
        address_es: string;
        rights: string;
    };
    whatsapp_widget: {
        header: string;
        message1: string;
        message2: string;
        button: string;
    };
}

const ENGLISH_CONTENT: ContentStructure = {
    brand: { logo: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/oblisklogo.png", name: "" },
    nav: { studio: "THE STUDIO", renovations: "RENOVATIONS", projects: "PROJECTS", contact: "CONTACT", login: "CLIENT ACCESS", request_visit: "REQUEST A VISIT" },
    hero: {
        title: "THE RENOVATION YOU DESERVE",
        subtitle: "Renovations, Interior design & Architecture",
        scroll: "DISCOVER",
        bgImage: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/home-video.mp4"
    },
    mid_section_title: "ELEVATING HOMES INTO LIVING EXPERIENCES",
    intro: {
        title: "WE CONSTRUCT SPACES THAT INSPIRE",
        text: "Oblisk is a construction and interior design firm specializing in comprehensive renovations, new builds, and commercial spaces. We combine technical expertise with aesthetic sensibility to deliver projects of the highest standard."
    },
    transformation: {
        title: "SEE THE TRANSFORMATION",
        before_label: "BEFORE",
        after_label: "AFTER",
        before_image: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/renovation.jpg",
        after_image: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/interior-white%201.jpg"
    },
    our_values: {
        title: "OUR VALUES",
        text: "We pride ourselves on being a familiar, approachable team. We believe the best results come from truly listening to our clients, understanding their needs, and building a relationship of trust."
    },
    renovation_types: {
        title: "OUR SPECIALTIES",
        intro_text: `At OBLISK, we approach comprehensive renovation as a structured and planned process, where we rethink the space from its layout to the final finishes. It is not just about renovating, but about redesigning the property from its foundation, ensuring functionality, aesthetics, and efficiency.

We handle demolitions, new layouts, structural reinforcements, and installation updates, coordinating all necessary professionals: architects, engineers, technicians, and construction specialists. We manage licenses, regulations, and every phase of the project so that the process is agile and without unforeseen events.

Each renovation is fully customized, defining materials, lighting, and furniture from the start. Through realistic renders and weekly site monitoring, we guarantee that the final result reflects exactly the client's vision.

A complete transformation, with the peace of mind of having a team that manages the entire process until the turnkey handover.`,
        planning_title: "COMPREHENSIVE PLANNING AND MANAGEMENT",
        planning_text: `A well-executed renovation begins with meticulous planning. We evaluate the structure of the property and design an optimized construction strategy, ensuring that every intervention is precise and efficient. From permit management to coordinating different professionals, we take care of every detail of the interior design project so that the process moves forward without setbacks. Our approach guarantees orderly development, respecting deadlines and ensuring maximum quality in every phase of the project.`,
        installations_title: "UPDATING INSTALLATIONS",
        installations_text: `Comprehensive renovations are the perfect opportunity to modernize all installations, from the electrical system to plumbing and air conditioning. We implement solutions that improve energy efficiency, thermal insulation, and lighting, optimizing consumption and space comfort.
We work with current technologies and innovative materials, ensuring a more efficient, sustainable home adapted to current needs.`,
        items: [
            { title: "FULL RENOVATIONS", desc: "Complete structural and aesthetic transformation of your property, managing every detail from demolition to final decor.", img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/renovation.jpg" },
            { title: "KITCHENS", desc: "The heart of the home. We design and build bespoke kitchens that blend functionality with stunning architectural details.", img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/kitchen-copper.png" },
            { title: "BATHROOMS", desc: "Luxurious sanctuaries for relaxation. We create spa-like environments using premium materials and expert installation.", img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/bathroom-chipping.jpg" }
        ]
    },
    services: {
        title: "AREAS OF EXPERTISE",
        items: [
            { title: "RESIDENTIAL", desc: "Integral reforms for apartments and houses.", img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/interior-boho.png" },
            { title: "RETAIL & OFFICES", desc: "Commercial spaces designed for business.", img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/retaillshop.jpg" }
        ]
    },
    process_gallery: {
        title: "OUR PROCESS",
        items: [
            { title: "CONVERSATION", img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/obliskconversation.jpg" },
            { title: "TECHNICAL DRAWINGS", img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/drawings.jpg" },
            { title: "3D VISUALIZATION", img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/isometricview.jpg" },
            { title: "MATERIALS", img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/materials2.jpg" },
            { title: "EXECUTION", img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/kitchenmontar.png" },
            { title: "STAGING", img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/staging.jpg" }
        ]
    },
    process: {
        title: "THE PROCESS",
        steps: [
            {
                title: "SEE AND LISTEN",
                text: "The moment a client contacts OBLISK for a renovation, we arrange a visit with a qualified technician. Once there, we survey the current state, take measurements, observe details, and above all, listen. We listen to our potential clients' wishes, needs, and preferences. We capture sensations, offer ideas, and provide alternative solutions that will later be matured, modified, and improved on paper."
            },
            {
                title: "PRELIMINARY DESIGN & BUDGET",
                text: "With all information gathered, the creative task begins. We project one or more preliminary designs meeting the client's requirements, proposing alternatives and the best constructive solutions. Based on this design, a detailed budget is prepared, considering every item and task to be performed. We aim for the most realistic budget possible, well-defined to make it easy to modify, remove, or add any item."
            },
            {
                title: "PROJECT DEFINITION",
                text: "Once the decision is made to proceed with OBLISK, we work jointly with the client to define every detail to the millimeter: selecting materials, defining layouts and installations, performing test openings to resolve doubts, and closing a definitive schedule and budget. This intense work by our architects and interior designers ensures all tasks are defined before starting, allowing the work to proceed agilely and without doubts. OBLISK assumes commitments and penalties regarding the schedule."
            },
            {
                title: "THE CONSTRUCTION",
                text: "We determine the start date and notify the community of owners in advance. We protect the entrance, lobby, elevators, and transit areas to minimize disturbance. The construction processes follow the project needs: demolition, masonry, chasing, installations, wall/ceiling treatments, flooring, and finishing. Having our own staff allows us to coordinate the movement of different professionals without interference. We establish a weekly visit day to follow progress, ending with a final handover and review."
            }
        ]
    },
    interim_video: {
        url: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/interiorvideocouch.mp4"
    },
    why_us: {
        title: "WHY WORK WITH US",
        text: "We consider ourselves a flexible company adaptable to our clients' needs, capable of assuming any type of work regardless of volume, typology, or required quality. With experience in over 300 comprehensive renovations in the last 5 years, we integrate all services with OBLISK's own staff and trusted external teams. We promote fluid communication with a single interlocutor, working with care and detail. We provide exhaustive control of budgets, timings, and possible economic deviations, in addition to personalized technical and aesthetic advice."
    },
    studio: {
        title: "THE STUDIO",
        text: [
            "We are a multidisciplinary team of architects, engineers, and interior designers driven by a passion for detail.",
            "Our approach is holistic, managing every phase of the project from the initial concept to the final handover. We believe in transparency, quality materials, and rigorous execution."
        ],
        image: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/studio.jpg",
        team_image: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/obliskteam.png",
        team_title: "MEET THE TEAM",
        video: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/studiovideo.mp4",
        philosophy_title: "OUR PHILOSOPHY",
        philosophy_text: "To create timeless spaces that improve the quality of life of our clients. We don't just build; we craft environments where design meets functionality.",
        expertise_title: "EXPERTS IN RESIDENTIAL INTERIOR DESIGN IN BARCELONA",
        expertise_text: [
            "At OBLISK, we are experts in residential interior design in Barcelona, backed by our years of experience in the sector. In fact, among our multiple services, residential interior design in Barcelona stands out. If you are thinking of completely changing the appearance and functionality of your house, apartment, penthouse, chalet, or duplex, there is nothing better than a residential interior design studio like ours.",
            "It doesn't matter what type of property it is, as our team of professional interior designers will adapt perfectly to its characteristics. We can take charge of satisfying your needs, regardless of the development phase the project is in.",
            "We manage to perfectly combine beauty and harmony with the functionality and practicality required for daily life. Our motto is clear: we want to make your house a home. Likewise, the service we offer is comprehensive, accompanying, guiding, and advising you from the very first minute.",
            "The only thing you have to do is tell us all your ideas and proposals, and we will take care of making them a reality. It's that easy. Furthermore, we will work hand in hand to make you a participant in the project, as we understand that the best way to achieve successful results is by working together. We want to be the ideal interior design studio in Barcelona for you."
        ],
        locations_title: "WHERE WE OPERATE",
        locations_spain: ["Barcelona", "Tarragona", "Girona", "Sant Cugat", "Castelldefels", "Esplugues", "Sitges", "Matadepera"],
        locations_uk: ["Oxfordshire", "Cotswolds", "Woodstock"],
        locations_img_spain: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/interior-boho.png",
        locations_img_uk: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/farmhouse1.jpg"
    },
    projects: {
        page_title: "INTERIOR ARCHITECTURE",
        title: "SELECTED WORKS",
        items: [
            {
                title: "Project Eixample",
                category: "Residential",
                img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/interior-white%201.jpg",
                description: "A comprehensive renovation of a classic Eixample apartment, preserving original mosaic floors while introducing modern open-plan living.",
                full_text: "Located in the heart of Barcelona's Eixample district, this project breathes new life into a historic apartment. The challenge was to respect the original architectural features—high ceilings, intricate cornices, and stunning Nolla mosaic floors—while adapting the space for contemporary living. By removing partition walls, we created a fluid, light-filled living area that connects the kitchen, dining, and lounge spaces. The material palette creates a dialogue between old and new: warm oak joinery complements the cool tones of the original tiles, while modern brass fixtures add a touch of understated luxury.",
                location: "Barcelona, Spain",
                year: "2023",
                gallery: [
                    "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/interior-white%201.jpg",
                    "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/kitchen-copper.png",
                    "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/bathroom-chipping.jpg"
                ]
            },
            {
                title: "Villa Costa Brava",
                category: "New Build",
                img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/interior-green.jpeg",
                description: "A sustainable luxury villa designed to blend into the coastal landscape. Features include floor-to-ceiling windows and local stone cladding.",
                full_text: "Perched on the rugged cliffs of the Costa Brava, this new-build villa is a masterclass in integration with nature. The design concept was driven by the desire to blur the boundaries between indoors and outdoors. Expansive sliding glass doors open the living spaces entirely to the Mediterranean sea breeze. Sustainability was a key priority; the house features solar energy systems, rainwater harvesting, and high-performance insulation. Locally sourced stone anchors the building to its site, while the infinity pool creates a seamless visual connection with the horizon.",
                location: "Costa Brava, Spain",
                year: "2022",
                gallery: [
                    "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/interior-green.jpeg",
                    "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/isometricview.jpg",
                    "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/staging.jpg"
                ]
            },
            {
                title: "Cotswolds Barn",
                category: "Commercial",
                img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/bicester1.jpeg",
                description: "Conversion of a historic barn into a modern office space. The design respects the original structure while incorporating glass partitions.",
                full_text: "This project involved the sensitive conversion of a dilapidated 18th-century barn in the Oxfordshire Cotswolds into a cutting-edge creative studio. We preserved the original oak trusses and exposed stone walls, celebrating the building's agricultural heritage. To introduce light and structure the space without compromising the volume, we installed frameless glass partitions and a polished concrete floor. The result is a workspace that feels both ancient and aggressively modern, providing an inspiring environment for the client's design team.",
                location: "Oxfordshire, UK",
                year: "2024",
                gallery: [
                    "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/bicester1.jpeg",
                    "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/farmhouse1.jpg",
                    "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/materials2.jpg"
                ]
            },
            {
                title: "Penthouse Gracia",
                category: "Renovation",
                img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/farmhouse1.jpg",
                description: "Top-floor transformation focusing on natural light and terrace integration. Custom joinery and a neutral palette create a calm urban oasis.",
                full_text: "In the vibrant Gracia neighborhood, this penthouse renovation focuses on maximizing space and light. The original layout was fragmented and dark. We opened up the roof to install skylights and created a large, open-plan living area that flows directly onto a newly landscaped terrace. Custom built-in furniture was essential to maximizing the compact footprint, providing ample storage without cluttering the visual field. A palette of soft whites, greys, and natural wood creates a serene retreat from the city bustle below.",
                location: "Barcelona, Spain",
                year: "2023",
                gallery: [
                    "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/farmhouse1.jpg",
                    "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/interior-boho.png",
                    "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/kitchenmontar.png"
                ]
            },
            {
                title: "Boutique Sarrià",
                category: "Retail",
                img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/vintage1.jpg",
                description: "Interior design for a high-end fashion boutique. The concept revolves around elegance and minimalism using brass fixtures.",
                full_text: "For this boutique in Sarrià, the goal was to create a gallery-like atmosphere where the clothes are the art. We used a monochromatic background with textured plaster walls to add depth without distraction. Brass hanging rails and velvet display podiums introduce a sense of tactile luxury. Lighting played a crucial role; we designed a flexible track system that allows the client to dramatically highlight specific collections or changing seasonal displays.",
                location: "Barcelona, Spain",
                year: "2022",
                gallery: [
                    "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/vintage1.jpg",
                    "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/retaillshop.jpg",
                    "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/drawings.jpg"
                ]
            },
            {
                title: "Loft Poblenou",
                category: "Interior",
                img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/molteni.jpg",
                description: "Industrial loft renovation in a former factory. We exposed original brickwork and concrete beams, adding a mezzanine.",
                full_text: "This loft in Barcelona's creative Poblenou district embraces its industrial past. We stripped back years of plaster to reveal the original brickwork and concrete structural beams. To make use of the double-height ceilings, we inserted a steel and timber mezzanine level, housing a private bedroom suite. The lower level remains open and flexible, suitable for both living and working. Industrial finishes like microcement floors are softened by vintage rugs and lush indoor planting.",
                location: "Barcelona, Spain",
                year: "2024",
                gallery: [
                    "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/molteni.jpg",
                    "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/interior-white%201.jpg",
                    "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/renovation.jpg"
                ]
            }
        ],
        why_title: "WHY DOES OBLISK'S INTERIOR DESIGN SERVICE STAND OUT?",
        why_text: [
            "Our interior design service has the main objective of addressing the functional needs of each project, adapting the aesthetic and conceptual development, in order to find an appropriate balance between usability and aesthetics.",
            "For this reason, our methodology is based on 2 key aspects: meticulous research of client requirements and expectations, and innovation to offer classic, timeless designs and trends that are fresh and can shine over time."
        ],
        team_title: "OUR TEAM OF INTERIOR DESIGNERS",
        team_subtitle: "MULTIDISCIPLINARY INTERIOR DESIGN FOR UNIQUE SPACES",
        team_text: "The OBLISK staff is formed by a team of interior designers in Barcelona with notions in different doctrines such as architecture, interior design, visual merchandising, and communication. Despite this, we are characterized by being a multidisciplinary company that has extensive experience in the field of interior design and ornamentation. Our passion for architecture leads us to offer the best solutions to our clients by adapting the spaces of their homes to their requirements and needs, giving them a point of style and comfort.",
        moodboard_title: "INSPIRATION & MOODBOARDS",
        moodboard_items: [
            { title: "Organic Textures", img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/materials2.jpg" },
            { title: "Minimalist Lines", img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/isometricview.jpg" },
            { title: "Warm Palette", img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/kitchen-copper.png" },
            { title: "Industrial Detail", img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/staging.jpg" },
            { title: "Raw Concrete", img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/renovation.jpg" },
            { title: "Soft Lighting", img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/interior-white%201.jpg" },
            { title: "Nature Integration", img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/interior-green.jpeg" },
            { title: "Geometric Forms", img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/bathroom-chipping.jpg" }
        ]
    },
    footer: {
        contact: "CONTACT US",
        email: "oblisk.renovations@gmail.com",
        phone: "+34 656 340 330",
        address_uk: "Oxfordshire, United Kingdom",
        address_es: "Barcelona, Spain",
        rights: "© 2024 OBLISK. All rights reserved."
    },
    whatsapp_widget: {
        header: "WhatsApp",
        message1: "Hey, welcome to OBLISK.",
        message2: "How can we help you today?",
        button: "Start Chat"
    }
};

const SPANISH_CONTENT: ContentStructure = {
    ...ENGLISH_CONTENT,
    nav: { studio: "EL ESTUDIO", renovations: "REFORMAS", projects: "PROYECTOS", contact: "CONTACTO", login: "ACCESO CLIENTES", request_visit: "SOLICITAR VISITA" },
    hero: {
        title: "LA REFORMA QUE TE MERECES",
        subtitle: "Reformas, Interiorismo y Arquitectura",
        scroll: "DESCUBRIR",
        bgImage: ENGLISH_CONTENT.hero.bgImage
    },
    mid_section_title: "ELEVANDO HOGARES A EXPERIENCIAS DE VIDA",
    intro: {
        title: "CONSTRUIMOS ESPACIOS QUE INSPIRAN",
        text: "Oblisk es una empresa de construcción e interiorismo especializada en reformas integrales, obra nueva y espacios comerciales. Combinamos experiencia técnica con sensibilidad estética para entregar proyectos del más alto nivel."
    },
    transformation: {
        title: "VEA LA TRANSFORMACIÓN",
        before_label: "ANTES",
        after_label: "DESPUÉS",
        before_image: ENGLISH_CONTENT.transformation.before_image,
        after_image: ENGLISH_CONTENT.transformation.after_image
    },
    // ... rest of SPANISH_CONTENT
    our_values: {
        title: "NUESTROS VALORES",
        text: "Nos enorgullecemos de ser un equipo familiar y cercano. Creemos que los mejores resultados provienen de escuchar verdaderamente a nuestros clientes, entender sus necesidades y construir una relación de confianza."
    },
    renovation_types: {
        title: "NUESTRAS ESPECIALIDADES",
        intro_text: `En OBLISK, abordamos la reforma integral como un proceso estructurado y planificado, donde replanteamos el espacio desde su distribución hasta los acabados finales. No se trata solo de renovar, sino de rediseñar el inmueble desde su base, asegurando funcionalidad, estética y eficiencia.

Nos encargamos de demoliciones, nuevas distribuciones, refuerzos estructurales y actualización de instalaciones, coordinando a todos los profesionales necesarios: arquitectos, ingenieros, técnicos y especialistas en obra. Gestionamos licencias, normativas y cada fase del proyecto para que el proceso sea ágil y sin imprevistos.

Cada reforma se personaliza al máximo, definiendo materiales, iluminación y mobiliario desde el inicio. A través de renders realistas y un seguimiento semanal de la obra, garantizamos que el resultado final refleje exactamente la visión del cliente.

Una transformación completa, con la tranquilidad de contar con un equipo que gestiona todo el proceso hasta la entrega llave en mano.`,
        planning_title: "PLANIFICACIÓN Y GESTIÓN INTEGRAL DE LA OBRA",
        planning_text: `Una reforma bien ejecutada comienza con una planificación meticulosa. Evaluamos la estructura del inmueble y diseñamos una estrategia de obra optimizada, asegurando que cada intervención sea precisa y eficiente. Desde la gestión de permisos hasta la coordinación de los distintos profesionales, nos ocupamos de cada detalle del proyecto de interiorismo para que el proceso avance sin imprevistos. Nuestro enfoque garantiza un desarrollo ordenado, respetando plazos y asegurando la máxima calidad en cada fase del proyecto.`,
        installations_title: "ACTUALIZACIÓN DE INSTALACIONES",
        installations_text: `Las reformas integrales son la oportunidad perfecta para modernizar todas las instalaciones, desde el sistema eléctrico hasta la fontanería y la climatización. Implementamos soluciones que mejoran la eficiencia energética, el aislamiento térmico y la iluminación, optimizando el consumo y el confort del espacio.
Trabajamos con tecnologías actuales y materiales innovadores, asegurando un hogar más eficiente, sostenible y adaptado a las necesidades actuales.`,
        items: [
            { title: "REFORMAS INTEGRALES", desc: "Transformación completa estructural y estética de su propiedad, gestionando cada detalle desde la demolición hasta la decoración final.", img: ENGLISH_CONTENT.renovation_types.items[0].img },
            { title: "COCINAS", desc: "El corazón del hogar. Diseñamos y construimos cocinas a medida que combinan funcionalidad con detalles arquitectónicos impresionantes.", img: ENGLISH_CONTENT.renovation_types.items[1].img },
            { title: "BAÑOS", desc: "Santuarios lujosos para la relajación. Creamos ambientes tipus spa utilizando materiales premium e instalación experta.", img: ENGLISH_CONTENT.renovation_types.items[2].img }
        ]
    },
    services: {
        title: "ÁREAS DE EXPERIENCIA",
        items: [
            { title: "RESIDENCIAL", desc: "Reformas integrales para pisos y casas.", img: ENGLISH_CONTENT.services.items[0].img },
            { title: "RETAIL Y OFICINAS", desc: "Espacios comerciales diseñados para el negocio.", img: ENGLISH_CONTENT.services.items[1].img }
        ]
    },
    process_gallery: {
        title: "NUESTRO PROCESO",
        items: [
            { title: "CONVERSACIÓN", img: ENGLISH_CONTENT.process_gallery.items[0].img },
            { title: "PLANOS TÉCNICOS", img: ENGLISH_CONTENT.process_gallery.items[1].img },
            { title: "VISUALIZACIÓN 3D", img: ENGLISH_CONTENT.process_gallery.items[2].img },
            { title: "MATERIALS", img: ENGLISH_CONTENT.process_gallery.items[3].img },
            { title: "EJECUCIÓN", img: ENGLISH_CONTENT.process_gallery.items[4].img },
            { title: "ESTILISMO", img: ENGLISH_CONTENT.process_gallery.items[5].img }
        ]
    },
    process: {
        title: "EL PROCESO",
        steps: [
            {
                title: "VER Y ESCUCHAR",
                text: "En el momento que el cliente contacta con OBLISK para la reforma de su vivienda o local se concreta una cita para hacer una visita de un técnico cualificado al espacio a reformar. Una vez allí es el momento de levantar un plano del estado actual, tomar medidas, observar detalles y por encima de todo escuchar. Escuchar cuáles son los deseos, necesidades y preferencia de nuestros posibles clientes. Captar sensaciones, dar ideas y soluciones alternativas que posteriormente se madurarán, se modificarán y se mejorarán sobre papel."
            },
            {
                title: "ANTEPROYECTO Y PRESUPUESTO",
                text: "Con toda la información recopilada en la visita inicial a la vivienda, empieza la tarea creativa y de proyección de uno o varios anteproyectos que cumplan los requisitos expuestos por el cliente. Se plantean alternativas y las mejores soluciones constructivas para conseguir los objetivos deseados. Sobre la base del diseño proyectado se prepara un presupuesto detallado, teniendo en consideración todas y cada una de las partidas y trabajos que se tengan que realizar, con el objetivo de hacer el presupuesto lo más realista posible."
            },
            {
                title: "DEFINICIÓN DEL PROYECTO",
                text: "Una vez decidido que se quiere tirar adelante el proyecto de reforma con OBLISK, llega el momento de trabajar conjuntamente con el cliente y definir al milímetro cada detalle del proyecto: Escoger materiales, definición de distribuciones e instalaciones, catas en el piso para resolver posibles dudas y cierre de un planning y presupuesto definitivo. OBLISK asume compromisos y penalizaciones en el cas que no es complissin les dates."
            },
            {
                title: "LA OBRA",
                text: "Cuando lo tenemos todo definido, determinamos la fecha de inicio. Lo comunicamos a la comunidad y nos encargamos de proteger las zonas de paso. Los procesos de obra se desarrollan según las necesidades del proyecto: derribos, tabiquería, instalaciones, acabados y montajes. El hecho de disponer de personal propio permite coordinar todo el movimiento sin interferencias. Establecemos un día de visita semanal para seguir la evolución, finalizando con la recepción de la obra junto al cliente."
            }
        ]
    },
    interim_video: ENGLISH_CONTENT.interim_video,
    why_us: {
        title: "POR QUÉ TRABAJAR CON NOSOTROS",
        text: "Nos consideramos una empresa flexible y adaptable a las necesidades de nuestros clientes, pudiendo asumir cualquier tipo de obra ya sea por volumen, tipología y calidades. Con una experiencia de más de 300 reformas integrales ejecutadas los últimos 5 años, integramos todos los servicios con personal de la plantilla propia de OBLISK y equipos externos de confianza. Aportamos un exhaustivo control de presupuestos, timmings y posibles desviaciones económicas, además de asesoramiento técnico y estético personalizado."
    },
    studio: {
        title: "EL ESTUDIO",
        text: [
            "Somos un equipo multidisciplinar de arquitectos, ingenieros e interioristas impulsados por la pasión por el detalle.",
            "Nuestro enfoque es integral, gestionando cada fase del proyecto desde el concepto inicial hasta la entrega final. Creemos en la transparencia, materiales de calidad y una ejecución rigurosa."
        ],
        image: ENGLISH_CONTENT.studio.image,
        team_image: ENGLISH_CONTENT.studio.team_image,
        team_title: "CONOCE AL EQUIPO",
        video: ENGLISH_CONTENT.studio.video,
        philosophy_title: "NUESTRA FILOSOFÍA",
        philosophy_text: "Crear espacios atemporales que mejoren la calidad de vida de nuestros clientes. No solo construimos; creamos entornos donde el diseño se encuentra con la funcionalidad.",
        expertise_title: "EXPERTOS EN INTERIORISME DE VIVIENDAS EN BARCELONA",
        expertise_text: [
            "En OBLISK, somos expertos en interiorismo de viviendas en Barcelona y nuestros años de experiencia en el sector nos avalan. De hecho, entre nuestros múltiples servicios destaca el interiorismo de viviendas en Barcelona. Si estás pensando en cambiar por completo la apariencia y funcionalidad de tu casa, piso, ático, chalet o dúplex, no hay nada mejor que un estudio de interiorismo de viviendas como el nuestro.",
            "No importa el tipo de vivienda en cuestión, ya que nuestro equipo de interioristas profesionales se adaptarán perfectamente a las características de la misma. De hecho, podemos encargarnos de satisfacer tus necesidades, independientemente de la fase de desarrollo en la que se encuentre el proyecto.",
            "Conseguimos combinar a la perfección la belleza y la armonía con la funcionalidad y la practicidad que requiere una vivienda para el día a día. Nuestro lema es claro: queremos hacer de tu casa un hogar. Asimismo, el servicio que ofrecemos es integral, acompañándote, guiándote y asesorándote desde el minuto uno.",
            "Lo único que tienes que hacer es explicarnos todas tus ideas y propuestas, y nosotros nos encargaremos de hacerlas realidad. Así de fácil. Además, trabajaremos mano a mano para hacerte partícipe del proyecto, ya que entendemos que la mejor manera de conseguir resultados exitosos es trabajando juntos. Queremos ser el estudio de interiorismo en Barcelona ideal para ti."
        ],
        locations_title: "DÓNDE OPERAMOS",
        locations_spain: ENGLISH_CONTENT.studio.locations_spain,
        locations_uk: ENGLISH_CONTENT.studio.locations_uk,
        locations_img_spain: ENGLISH_CONTENT.studio.locations_img_spain,
        locations_img_uk: ENGLISH_CONTENT.studio.locations_img_uk
    },
    projects: {
        page_title: "INTERIORISMO Y ARQUITECTURA",
        title: "TRABAJOS SELECCIONADOS",
        items: ENGLISH_CONTENT.projects.items.map(i => ({ ...i })),
        why_title: "¿POR QUÉ DESTACA EL SERVICIO DE INTERIORISMO DE OBLISK?",
        why_text: [
            "Nuestro servicio de interiorismo tiene como objetivo principal atender las necesidades funcionales de cada proyecto, adaptando el desarrollo estético y conceptual, con la finalidad de encontrar un equilibrio adecuado entre la usabilidad y la estética.",
            "Por este motivo, nuestra metodología se basa en 2 aspectos clave: la investigación meticulosa de los requerimientos y expectativas de los clientes y la innovación para ofrecer diseños clásicos, atemporales y tendencias que sean frescas y puedan lucir relucientes en el tiempo."
        ],
        team_title: "NUESTRO EQUIPO DE INTERIORISTAS",
        team_subtitle: "INTERIORISMO MULTIDISCIPLINAR PARA ESPACIOS ÚNICOS",
        team_text: "La plantilla de OBLISK está formada por un equipo de interioristas en Barcelona con nociones en diferentes doctrinas como la arquitectura, interiorismo, visual merchandising y la comunicació. A pesar de ello, nos caracterizamos por ser una empresa multidisciplinaria que cuenta con una gran experiencia en el campo del interiorismo y la ornamentación. Nuestra pasión por la arquitectura nos lleva a ofrecer las mejores soluciones a nuestros clientes adaptando los espacios de sus hogares a sus requisitos y necesidades, dándoles un punto de estilo y comodidad.",
        moodboard_title: "INSPIRACIÓN Y MOODBOARDS",
        moodboard_items: ENGLISH_CONTENT.projects.moodboard_items
    },
    footer: {
        contact: "CONTACTO",
        email: ENGLISH_CONTENT.footer.email,
        phone: ENGLISH_CONTENT.footer.phone,
        address_uk: "Oxfordshire, Reino Unido",
        address_es: "Barcelona, España",
        rights: "© 2024 OBLISK. Todos los derechos reservados."
    },
    whatsapp_widget: {
        header: "WhatsApp",
        message1: "Hola, bienvenido a OBLISK.",
        message2: "¿Cómo podemos ayudarte hoy?",
        button: "Abrir Chat"
    }
};

const CATALAN_CONTENT: ContentStructure = {
    ...ENGLISH_CONTENT,
    nav: { studio: "L'ESTUDI", renovations: "REFORMES", projects: "PROJECTES", contact: "CONTACTE", login: "ACCÉS CLIENTS", request_visit: "SOL·LICITAR VISITA" },
    hero: {
        title: "LA REFORMA QUE ET MEREIXES",
        subtitle: "Reformes, Interiorisme i Arquitectura",
        scroll: "DESCOBRIR",
        bgImage: ENGLISH_CONTENT.hero.bgImage
    },
    mid_section_title: "ELEVANT LLARS A EXPERIÈNCIES DE VIDA",
    intro: {
        title: "CONSTRUÏM ESPAIS QUE INSPIREN",
        text: "Oblisk és una empresa de construcció i interiorisme especialitzada en reformes integrals, obra nova i espais comercials. Combinem experiència tècnica amb sensibilitat estètica per entregar projectes del més alt nivell."
    },
    transformation: {
        title: "VEGI LA TRANSFORMACIÓ",
        before_label: "ABANS",
        after_label: "DESPRÉS",
        before_image: ENGLISH_CONTENT.transformation.before_image,
        after_image: ENGLISH_CONTENT.transformation.after_image
    },
    // ... rest of CATALAN_CONTENT
    our_values: {
        title: "ELS NOSTRES VALORS",
        text: "Ens sentim orgullosos de ser un equip familiar i proper. Creiem que els millors resultats provenen d'escoltar veritablement els nostres clients, entendre les seves necessitats i construir una relació de confiança."
    },
    renovation_types: {
        title: "LES NOSTRES ESPECIALITATS",
        intro_text: `A OBLISK, abordem la reforma integral com un procés estructurat i planificat, on replantegem l'espai des de la seva distribució fins als acabats finals. No es tracta només de renovar, sinó de redissenyar l'immoble des de la seva base, assegurant funcionalitat, estètica i eficiència.

Ens encarreguem d'enderrocs, noves distribucions, reforços estructurals i actualització d'instal·lacions, coordinant tots els professionals necessaris: arquitectes, enginyers, tècnics i especialistes en obra. Gestionem llicències, normativas i cada fase del projecte perquè el procés sigui àgil i sense imprevistos.

Cada reforma es personalitza al màxim, definint materials, il·luminació i mobiliari des de l'inici. A través de renders realistes i un seguiment setmanal de l'obra, garantim que el resultat final reflecteixi exactament la visió del client.

Una transformació completa, amb la tranquil·litat de comptar amb un equip que gestiona tot el procés fins al lliurament clau en mà.`,
        planning_title: "PLANIFICACIÓ I GESTIÓ INTEGRAL DE L'OBRA",
        planning_text: `Una reforma ben executada comença amb una planificació meticulosa. Avaluem l'estructura de l'immoble i dissenyem una estratègia d'obra optimitzada, assegurant que cada intervenció sigui precisa i eficient. Des de la gestió de permisos fins a la coordinació dels diferents professionals, ens ocupem de cada detall del projecte d'interiorisme perquè el procés avanci sense contratemps. El nostre enfocament garanteix un desenvolupament ordenat, respectant terminis i assegurant la màxima qualitat en cada fase del projecte.`,
        installations_title: "ACTUALITZACIÓ D'INSTAL·LACIONS",
        installations_text: `Les reformes integrals són l'oportunitat perfecta per modernitzar totes les instal·lacions, des del sistema elèctric fins a la lampisteria i la climatització. Implementem solucions que milloren l'eficiència energètica, l'aïllament tèrmic i la il·luminació, optimitzant el consum i el confort de l'espai.
Treballem amb tecnologies actuals i materials innovadors, assegurant una llar més eficient, sostenible i adaptada a les necessitats actuals.`,
        items: [
            { title: "REFORMES INTEGRALES", desc: "Transformació completa estructural i estètica de la seva propietat, gestionant cada detall des de l'enderroc fins a la decoració final.", img: ENGLISH_CONTENT.renovation_types.items[0].img },
            { title: "CUINES", desc: "El cor de la llar. Dissenyem i construïm cuines a mida que combinen funcionalitat amb detalls arquitectònics impressionants.", img: ENGLISH_CONTENT.renovation_types.items[1].img },
            { title: "BANYS", desc: "Santuarios luxosos per a la relaxació. Creem ambients tipus spa utilitzant materials premium i instal·lació experta.", img: ENGLISH_CONTENT.renovation_types.items[2].img }
        ]
    },
    services: {
        title: "ÀREES D'EXPERIÈNCIA",
        items: [
            { title: "RESIDENCIAL", desc: "Reformes integrals per a pisos i cases.", img: ENGLISH_CONTENT.services.items[0].img },
            { title: "RETAIL I OFICINES", desc: "Espacios comerciales dissenyats per al negoci.", img: ENGLISH_CONTENT.services.items[1].img }
        ]
    },
    process_gallery: {
        title: "EL NOSTRE PROCÉS",
        items: [
            { title: "CONVERSA", img: ENGLISH_CONTENT.process_gallery.items[0].img },
            { title: "DIBUIXOS TÈCNICS", img: ENGLISH_CONTENT.process_gallery.items[1].img },
            { title: "VISUALITZACIÓ 3D", img: ENGLISH_CONTENT.process_gallery.items[2].img },
            { title: "MATERIALS", img: ENGLISH_CONTENT.process_gallery.items[3].img },
            { title: "EXECUCIÓ", img: ENGLISH_CONTENT.process_gallery.items[4].img },
            { title: "ESTILISME", img: ENGLISH_CONTENT.process_gallery.items[5].img }
        ]
    },
    process: {
        title: "EL PROCÉS",
        steps: [
            {
                title: "VEURE I ESCOLTAR",
                text: "En el moment que el client contacta amb OBLISK per a la reforma del seu habitatge o local es concreta una cita per fer una visita d'un tècnic qualificat a l'espai a reformar. Un cop allà és el moment d'aixecar un plànol de l'estat actual, prendre mesures, observar detalls i per sobre de tot escoltar. Escoltar quins són els desitjos, necessitats i preferència dels nostres possibles clients. Captar sensaciones, donar idees i solucions alternatives que posteriorment es maduraran, es modificaran i es milloraran sobre paper."
            },
            {
                title: "AVANTPROJECTE I PRESSUPOST",
                text: "Amb tota la informació recopilada a la visita inicial a l'habitatge, comença la tasca creativa i de projecció d'un o diversos avantprojectes que compleixin els requisits exposats pel client. Es plantegen alternatives i les millors solucions constructives per aconseguir els objectius desitjats. Sobre la base del disseny projectat es prepara un pressupost detallat, tenint en consideració totes i cadascuna de les partides i treballs que s'hagin de realitzar, amb l'objectiu de fer el pressupost el més realista possible."
            },
            {
                title: "DEFINICIÓ DEL PROJECTE",
                text: "Un cop decidit que es vol tirar endavant el projecte de reforma amb OBLISK, arriba el moment de treballar conjuntament amb el client i definir al mil·límetre cada detall del projecte: Escollir materials, definició de distribucions i instal·lacions, cates al pis per resoldre possibles dubtes i tancament d'un planning i pressupost definitiu. OBLISK assumeix compromisos i penalitzacions en el cas que no es complissin les dates."
            },
            {
                title: "L'OBRA",
                text: "Quan ho tenim tot definit, determinem la data d'inici. Ho comuniquem a la comunitat i ens encarreguem de protegir les zones de pas. Els processos d'obra es desenvolupen segons les necessitats del projecte: enderrocs, envans, instal·lacions, acabats i muntatges. El fet de disposar de personal propi permet coordinar tot el moviment sense interferències. Establim un dia de visita setmanal per seguir l'evolució, finalitzant amb la recepció de l'obra juntament amb el client."
            }
        ]
    },
    interim_video: ENGLISH_CONTENT.interim_video,
    why_us: {
        title: "PER QUÈ TREBALLAR AMB NOSALTRES",
        text: "Ens considerem una empresa flexible i adaptable a les necessitats dels nostres clients, podent assumir qualsevol tipus d'obra ja sigui per volum, tipologia i qualitats. Amb una experiència de més de 300 reformes integrals executades els últims 5 anys, integrem tots els serveis amb personal de la plantilla pròpia d'OBLISK i equips externs de confiança. Aportem un exhaustiu control de pressupostos, timmings i possibles desviacions econòmiques, a més d'assessorament tècnic i estètic personalitzat."
    },
    studio: {
        title: "L'ESTUDI",
        text: [
            "Som un equip multidisciplinari d'arquitectes, enginyers i interioristes impulsats per la passió pel detall.",
            "El nostre enfocament és integral, gestionant cada fase del projecte des del concepte inicial fins al lliurament final. Creiem en la transparència, materials de qualitat i una execució rigorosa."
        ],
        image: ENGLISH_CONTENT.studio.image,
        team_image: ENGLISH_CONTENT.studio.team_image,
        team_title: "CONEIX L'EQUIP",
        video: ENGLISH_CONTENT.studio.video,
        philosophy_title: "LA NOSTRA FILOSOFIA",
        philosophy_text: "Crear espais atemporals que millorin la qualitat de vida dels nostres clients. No només construïm; creem entorns on el disseny es troba amb la funcionalitat.",
        expertise_title: "EXPERTS EN INTERIORISME D'HABITATGES A BARCELONA",
        expertise_text: [
            "A OBLISK, som experts en interiorisme d'habitatges a Barcelona i els nostres anys d'experiència en el sector ens avalen. De fet, entre els nostres múltiples serveis destaca l'interiorisme d'habitatges a Barcelona. Si estàs pensant en canviar per complet l'aparença i funcionalitat de la teva casa, pis, àtic, xalet o dúplex, no hi ha res millor que un estudi d'interiorisme d'habitatges com el nostre.",
            "No importa el tipus d'habitatge en qüestió, ja que el nostre equip d'interioristes professionals s'adaptaran perfectament a les característiques de la mateixa. De fet, podem encarregar-nos de satisfer les teves necessitats, independentment de la fase de desenvolupament en la qual es trobi el projecte.",
            "Aconseguim combinar a la perfecció la bellesa i l'harmonia amb la funcionalitat i la practicidad que requereix un habitatge per al dia a dia. El nostre lema és clar: volem fer de la teva casa una llar. Així mateix, el servei que oferim és integral, acompanyant-te, guiant-te i assessorant-te des del minut u.",
            "L'únic que has de fer és explicar-nos totes les teves idees i propostes, i nosaltres ens encarregarem de fer-les realitat. Així de fàcil. A més, treballarem mà a mà per fer-te partícip del projecte, ja que entenem que la millor manera d'aconseguir resultats exitosos és treballant junts. Volem ser l'estudi d'interiorisme a Barcelona ideal per a tu."
        ],
        locations_title: "ON OPEREM",
        locations_spain: ENGLISH_CONTENT.studio.locations_spain,
        locations_uk: ENGLISH_CONTENT.studio.locations_uk,
        locations_img_spain: ENGLISH_CONTENT.studio.locations_img_spain,
        locations_img_uk: ENGLISH_CONTENT.studio.locations_img_uk
    },
    projects: {
        page_title: "INTERIORISME I ARQUITECTURA",
        title: "TREBALLS SELECCIONATS",
        items: ENGLISH_CONTENT.projects.items.map(i => ({ ...i })),
        why_title: "PER QUÈ DESTACA EL SERVEI D'INTERIORISME D'OBLISK?",
        why_text: [
            "El nostre servei d'interiorisme té com a objectiu principal atendre les necessitats funcionals de cada projecte, adaptant el desenvolupament estètic i conceptual, amb la finalitat de trobar un equilibri adequat entre la usabilitat i l'estètica.",
            "Per aquest motiu, la nostra metodologia es basa en 2 aspectes clau: la investigació meticulosa dels requeriments i expectatives dels clients i la innovació per oferir dissenys clàssics, atemporals i tendències que siguin fresques i puguin lluir reluents en el temps."
        ],
        team_title: "EL NOSTRE EQUIP D'INTERIORISTES",
        team_subtitle: "INTERIORISME MULTIDISCIPLINAR PER A ESPAIS ÚNICS",
        team_text: "La plantilla d'OBLISK està formada per un equip d'interioristes a Barcelona amb nocions en diferents doctrines com l'arquitectura, interiorisme, visual merchandising i la comunicació. Malgrat això, ens caracteritzem per ser una empresa multidisciplinària que compta amb una gran experiència en el camp de l'interiorisme i l'ornamentació. La nostra passió per l'arquitectura ens porta a oferir les millors solucions als nostres clients adaptant els espais de les seves llars als seus requisits i necessitats, donant-los un punt d'estil i comoditat.",
        moodboard_title: "INSPIRACIÓ I MOODBOARDS",
        moodboard_items: ENGLISH_CONTENT.projects.moodboard_items
    },
    footer: {
        contact: "CONTACTE",
        email: ENGLISH_CONTENT.footer.email,
        phone: ENGLISH_CONTENT.footer.phone,
        address_uk: "Oxfordshire, Regne Unit",
        address_es: "Barcelona, Espanya",
        rights: "© 2024 OBLISK. Tots els drets reservats."
    },
    whatsapp_widget: {
        header: "WhatsApp",
        message1: "Hola, benvingut a OBLISK.",
        message2: "Com podem ajudar-te avui?",
        button: "Obrir Xat"
    }
};

const INITIAL_CONTENT: Record<Lang, ContentStructure> = {
    EN: ENGLISH_CONTENT,
    ES: SPANISH_CONTENT,
    CA: CATALAN_CONTENT
};

type ElementStyle = React.CSSProperties;
type ImageSettings = { scale: number; x: number; y: number };

// --- HELPER COMPONENTS ---

interface EditableTextProps {
    value: string;
    onSave: (val: string) => void;
    isEditing: boolean;
    className?: string;
    tag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "div" | "button" | "a";
    multiline?: boolean;
}

const EditableText: React.FC<EditableTextProps> = ({
    value,
    onSave,
    isEditing,
    className = "",
    tag = "div",
    multiline = false
}) => {
    const [isHovered, setIsHovered] = useState(false);
    const Tag = tag as any;

    if (!isEditing) {
        return <Tag className={`${className} ${multiline ? 'whitespace-pre-line' : ''}`}>{value}</Tag>;
    }

    return (
        <Tag
            className={`relative group inline-block ${className} outline-none border-b-2 ${isHovered ? 'border-blue-500 bg-blue-50/20' : 'border-transparent'} transition-all ${multiline ? 'whitespace-pre-line' : ''}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            contentEditable
            suppressContentEditableWarning
            onBlur={(e: any) => onSave(e.currentTarget.innerText || "")}
        >
            {value}
            {isHovered && <Edit2 size={12} className="absolute -top-3 -right-3 text-blue-500 pointer-events-none" />}
        </Tag>
    );
};

const FloatingContactButtons = ({ onContactClick, t, isEditable, handleContentUpdate }: { onContactClick: () => void, t: ContentStructure, isEditable: boolean, handleContentUpdate: (path: string[], val: string) => void }) => {
    const [isWhatsappOpen, setIsWhatsappOpen] = useState(false);

    return (
        <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end gap-4 pointer-events-none">

            {/* Contact Email */}
            <button onClick={onContactClick} className="w-12 h-12 bg-[#1A1A1A] rounded-full shadow-lg flex items-center justify-center text-white hover:bg-gray-800 hover:scale-110 transition-all duration-300 elastic-transition group relative pointer-events-auto" aria-label="Contact Us">
                <Mail size={20} />
                <span className="absolute right-14 bg-[#1A1A1A] text-white text-[10px] font-bold px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none uppercase tracking-widest">Contact</span>
            </button>

            {/* Instagram */}
            <a href="https://instagram.com/oblisk_renovations" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] rounded-full shadow-lg flex items-center justify-center text-white hover:scale-110 transition-all duration-300 elastic-transition group relative pointer-events-auto" aria-label="Instagram">
                <Instagram size={24} />
                <span className="absolute right-14 bg-white text-black text-[10px] font-bold px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-sm uppercase tracking-widest">Instagram</span>
            </a>

            {/* WhatsApp Wrapper */}
            <div className="relative pointer-events-auto">
                {/* Chat Bubble - Positioned to the left of the button with Elastic Animation */}
                {isWhatsappOpen && (
                    <div className="absolute bottom-0 right-16 mb-0 origin-bottom-right animate-in zoom-in-0 slide-in-from-bottom-4 duration-500 ease-[cubic-bezier(0.68,-0.55,0.265,1.55)]">
                        <div className="bg-[#d2d0c5] rounded-2xl shadow-2xl w-72 sm:w-80 overflow-hidden relative border border-white/20">
                            {/* Close small button for bubble only */}
                            <button onClick={(e) => { e.stopPropagation(); setIsWhatsappOpen(false); }} className="absolute top-2 right-2 text-white/50 hover:text-white z-10 p-1"><X size={14} /></button>

                            <div className="bg-[#d2d0c5] p-4 flex items-center gap-3 border-b border-black/5">
                                <WhatsAppIcon size={24} className="text-white drop-shadow-sm" />
                                <EditableText
                                    value={t.whatsapp_widget.header}
                                    onSave={(val) => handleContentUpdate(['whatsapp_widget', 'header'], val)}
                                    isEditing={isEditable}
                                    className="font-bold text-white text-sm drop-shadow-sm"
                                />
                            </div>
                            <div className="p-5 space-y-3 bg-[#d2d0c5]">
                                <div className="bg-white p-3 rounded-xl rounded-tl-none text-sm text-gray-800 shadow-sm relative transform transition-all hover:scale-[1.02]">
                                    <EditableText
                                        value={t.whatsapp_widget.message1}
                                        onSave={(val) => handleContentUpdate(['whatsapp_widget', 'message1'], val)}
                                        isEditing={isEditable}
                                    />
                                </div>
                                <div className="bg-white p-3 rounded-xl rounded-tl-none text-sm text-gray-800 shadow-sm relative transform transition-all hover:scale-[1.02] delay-75">
                                    <EditableText
                                        value={t.whatsapp_widget.message2}
                                        onSave={(val) => handleContentUpdate(['whatsapp_widget', 'message2'], val)}
                                        isEditing={isEditable}
                                    />
                                </div>
                            </div>
                            <div className="p-4 bg-[#d2d0c5] flex justify-center pb-6">
                                <a
                                    href="https://wa.me/34656340330"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-white hover:bg-gray-50 text-gray-900 px-6 py-2.5 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md group w-full hover:shadow-lg transform hover:-translate-y-0.5"
                                >
                                    <EditableText
                                        value={t.whatsapp_widget.button}
                                        onSave={(val) => handleContentUpdate(['whatsapp_widget', 'button'], val)}
                                        isEditing={isEditable}
                                        tag="span"
                                    />
                                    <MessageCircle size={16} className="group-hover:scale-110 transition-transform" />
                                </a>
                            </div>
                        </div>
                    </div>
                )}

                {/* Main WhatsApp Trigger Button */}
                <button
                    onClick={() => setIsWhatsappOpen(!isWhatsappOpen)}
                    className="w-14 h-14 bg-[#25D366] hover:bg-[#20b858] text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 animate-bounce-custom z-20 relative group"
                    aria-label="WhatsApp Chat"
                >
                    {isWhatsappOpen ? <X size={24} className="group-hover:rotate-90 transition-transform duration-300" /> : <WhatsAppIcon size={28} className="group-hover:scale-110 transition-transform" />}
                </button>
            </div>
        </div>
    );
};

const ContactModal = ({ onClose }: { onClose: () => void }) => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        // Explicitly set the destination email to oblisk.renovations@gmail.com
        const mailtoLink = `mailto:oblisk.renovations@gmail.com?subject=Contact Request from ${formData.name}&body=Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0APhone: ${formData.phone}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;
        window.location.href = mailtoLink;
        setTimeout(onClose, 2000);
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4 animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-lg rounded-none shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 relative border border-gray-100">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-black transition-colors">
                    <X size={24} />
                </button>
                {submitted ? (
                    <div className="p-12 text-center flex flex-col items-center">
                        <div className="w-16 h-16 bg-[#545e46] text-white rounded-full flex items-center justify-center mb-6">
                            <CheckCircle2 size={32} />
                        </div>
                        <h3 className="text-2xl font-serif text-gray-900 mb-2">Message Sent</h3>
                        <p className="text-gray-500 font-light">Thank you. We will be in touch shortly.</p>
                    </div>
                ) : (
                    <div className="p-10">
                        <div className="mb-8 text-center">
                            <h2 className="text-3xl font-serif text-[#1A1A1A] mb-2 tracking-wide">REQUEST A VISIT</h2>
                            <p className="text-gray-400 text-xs uppercase tracking-widest">We build your vision</p>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <input type="text" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full p-3 bg-white border-b border-gray-300 focus:border-[#545e46] outline-none transition-all placeholder-gray-400 text-sm font-light" placeholder="Name" />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <input type="email" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} className="w-full p-3 bg-white border-b border-gray-300 focus:border-[#545e46] outline-none transition-all placeholder-gray-400 text-sm font-light" placeholder="Email" />
                                </div>
                                <div>
                                    <input type="tel" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} className="w-full p-3 bg-white border-b border-gray-300 focus:border-[#545e46] outline-none transition-all placeholder-gray-400 text-sm font-light" placeholder="Phone" />
                                </div>
                            </div>
                            <div>
                                <textarea required value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} className="w-full p-3 bg-white border-b border-gray-300 focus:border-[#545e46] outline-none transition-all h-24 resize-none placeholder-gray-400 text-sm font-light" placeholder="Project Location & Details..." />
                            </div>
                            <button type="submit" className="w-full bg-[#1A1A1A] text-white py-4 font-bold hover:bg-[#545e46] transition-all flex items-center justify-center gap-2 group mt-6 text-xs uppercase tracking-widest">
                                Send Request
                            </button>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

const ImageLibraryModal = ({ isOpen, onClose, onSelect, images, isLoading, onRefresh }: { isOpen: boolean, onClose: () => void, onSelect: (url: string) => void, images: { name: string, url: string }[], isLoading: boolean, onRefresh: () => void }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-4xl h-[80vh] rounded-lg shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-300 relative">
                <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-10">
                    <h3 className="font-bold text-lg text-gray-900">Image Library</h3>
                    <div className="flex gap-2">
                        <button onClick={onRefresh} className="p-2 hover:bg-gray-100 rounded-full text-gray-500" title="Refresh"><RefreshCw size={20} className={isLoading ? "animate-spin" : ""} /></button>
                        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-500"><X size={20} /></button>
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
                    {isLoading ? (
                        <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-2">
                            <Loader2 size={32} className="animate-spin" />
                            <span className="text-xs font-bold uppercase tracking-wider">Loading Library...</span>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                            {images.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => onSelect(img.url)}
                                    className="group aspect-square relative rounded-lg overflow-hidden border border-gray-200 hover:border-black hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-black cursor-pointer"
                                >
                                    <img src={img.url} alt={img.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                                        <div className="bg-white text-black px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all shadow-sm">
                                            Select
                                        </div>
                                    </div>
                                    <div className="absolute bottom-0 left-0 right-0 bg-white/90 p-1 text-[8px] text-gray-600 truncate text-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        {img.name}
                                    </div>
                                </button>
                            ))}
                            {images.length === 0 && (
                                <div className="col-span-full text-center py-12 text-gray-400">
                                    <p className="text-sm">No images found in storage.</p>
                                    <button onClick={onRefresh} className="mt-4 text-blue-600 text-xs font-bold underline">Try Refreshing</button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

interface EditableImageProps {
    src: string;
    alt: string;
    className?: string;
    imageClassName?: string;
    onSave: (newSrc: string) => void;
    isEditing: boolean;
    settings?: ImageSettings;
    onSettingsSave?: (newSettings: ImageSettings) => void;
    onOpenLibrary?: (callback: (url: string) => void) => void;
}

const EditableImage: React.FC<EditableImageProps> = ({ src, alt, className, imageClassName = "object-cover", onSave, isEditing, settings = { scale: 1, x: 0, y: 0 }, onSettingsSave, onOpenLibrary }) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const [dragDistance, setDragDistance] = useState(0);
    const [isUploading, setIsUploading] = useState(false);

    const isVideo = useMemo(() => {
        if (!src) return false;
        const lower = src.toLowerCase();
        return lower.endsWith('.mp4') || lower.endsWith('.webm') || lower.endsWith('.mov') || lower.endsWith('.ogg') || src.startsWith('data:video/');
    }, [src]);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setIsUploading(true);
            try {
                const publicUrl = await uploadImage(file);
                onSave(publicUrl);
            } catch (error) {
                console.error("Failed to upload file:", error);
                alert("Failed to upload file. Please try again.");
            } finally {
                setIsUploading(false);
            }
        }
    };

    const handleMouseDown = (e: React.MouseEvent) => {
        if (!isEditing || !onSettingsSave) return;
        if ((e.target as HTMLElement).closest('.edit-controls')) return;
        e.preventDefault();
        setIsDragging(true);
        setDragDistance(0);
        setDragStart({ x: e.clientX - settings.x, y: e.clientY - settings.y });
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging || !onSettingsSave) return;

        const deltaX = Math.abs(e.movementX);
        const deltaY = Math.abs(e.movementY);
        setDragDistance(prev => prev + deltaX + deltaY);

        const newX = e.clientX - dragStart.x;
        const newY = e.clientY - dragStart.y;
        onSettingsSave({ ...settings, x: newX, y: newY });
    };

    const handleMouseUp = (e: React.MouseEvent) => {
        setIsDragging(false);
        // If it was a click (not a drag), trigger replace action
        if (isEditing && dragDistance < 5) {
            if (onOpenLibrary) {
                onOpenLibrary(onSave);
            } else {
                inputRef.current?.click();
            }
        }
    };

    const handleZoom = (delta: number) => {
        if (onSettingsSave) {
            const newScale = Math.min(Math.max(1, settings.scale + delta), 3);
            onSettingsSave({ ...settings, scale: newScale });
        }
    };

    return (
        <div ref={containerRef} className={`relative group overflow-hidden ${className} ${isEditing ? 'cursor-grab active:cursor-grabbing hover:ring-4 ring-blue-400 z-30' : ''}`} onMouseDown={handleMouseDown} onMouseMove={handleMouseMove} onMouseUp={handleMouseUp} onMouseLeave={() => setIsDragging(false)}>
            {isUploading ? (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-100 z-50"><Loader2 size={32} className="animate-spin text-gray-400" /></div>
            ) : (
                isVideo ? (
                    <video src={src} className="w-full h-full object-cover transition-transform duration-75 origin-center pointer-events-none" style={{ transform: `translate(${settings.x}px, ${settings.y}px) scale(${settings.scale})` }} autoPlay loop muted playsInline />
                ) : (
                    <img src={src} alt={alt} className={`w-full h-full transition-transform duration-75 origin-center pointer-events-none ${imageClassName}`} style={{ transform: `translate(${settings.x}px, ${settings.y}px) scale(${settings.scale})` }} />
                )
            )}

            {/* Visual indicator for click-to-edit */}
            {isEditing && !isUploading && (
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-white font-bold text-lg uppercase tracking-widest mb-2 drop-shadow-lg">Click to Replace</span>
                    <span className="text-white/80 text-xs font-medium uppercase tracking-wide">Drag to Move</span>
                </div>
            )}

            {/* EXTERNAL EDIT CONTROLS - Top Right Corner - Z-Index Boost */}
            {isEditing && !isUploading && (
                <div className="absolute top-2 right-2 z-[60] flex gap-2 edit-controls bg-white/90 backdrop-blur border border-gray-200 p-1.5 rounded-lg shadow-lg transition-opacity pointer-events-auto opacity-100 md:opacity-0 md:group-hover:opacity-100">
                    <button onClick={(e) => { e.stopPropagation(); inputRef.current?.click(); }} className="p-1.5 hover:bg-gray-100 rounded text-gray-700" title="Upload New Image">
                        <Upload size={16} />
                    </button>
                    {onOpenLibrary && (
                        <button onClick={(e) => { e.stopPropagation(); onOpenLibrary(onSave); }} className="p-1.5 hover:bg-gray-100 rounded text-gray-700" title="Select from Library">
                            <LayoutGrid size={16} />
                        </button>
                    )}
                    <div className="w-px bg-gray-300 mx-1"></div>
                    <button onClick={(e) => { e.stopPropagation(); handleZoom(-0.1); }} className="p-1.5 hover:bg-gray-100 rounded text-gray-700" title="Zoom Out">
                        <ZoomOut size={16} />
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); handleZoom(0.1); }} className="p-1.5 hover:bg-gray-100 rounded text-gray-700" title="Zoom In">
                        <ZoomIn size={16} />
                    </button>
                </div>
            )}
            <input type="file" ref={inputRef} onChange={handleFileChange} className="hidden" accept="image/*,video/*" />
        </div>
    );
};

// --- BeforeAfterSlider Component ---
const BeforeAfterSlider = ({ beforeSrc, afterSrc, onBeforeSave, onAfterSave, isEditable, className = "", beforeLabel = "BEFORE", afterLabel = "AFTER", title = "SEE THE TRANSFORMATION", onTitleSave }: any) => {
    const [position, setPosition] = useState(50);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMove = (clientX: number) => {
        if (containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            const x = clientX - rect.left;
            const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
            setPosition(percentage);
        }
    };

    const handleMouseMove = (e: React.MouseEvent) => handleMove(e.clientX);
    const handleTouchMove = (e: React.TouchEvent) => handleMove(e.touches[0].clientX);

    return (
        <div className="py-24 px-6 md:px-12 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <EditableText value={title} onSave={onTitleSave} isEditing={isEditable} tag="h2" className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em] font-serif" />
                </div>
                {/* Added touch-action-none to prevent scrolling while dragging slider on mobile */}
                <div className={`relative w-full aspect-video md:aspect-[2/1] overflow-hidden select-none group cursor-ew-resize shadow-2xl rounded-xl touch-none ${className}`} ref={containerRef} onMouseMove={handleMouseMove} onTouchMove={handleTouchMove}>

                    {/* Background Image (AFTER) - The "New" */}
                    <div className="absolute inset-0 w-full h-full">
                        <EditableImage src={afterSrc} alt="After" isEditing={isEditable} onSave={onAfterSave} className="w-full h-full object-cover" />
                        <div className="absolute bottom-6 right-6 bg-black/50 backdrop-blur-md text-white px-4 py-2 text-xs font-bold tracking-[0.2em] rounded-full pointer-events-none border border-white/10 shadow-lg">{afterLabel}</div>
                    </div>

                    {/* Foreground Image (BEFORE) - The "Old" - Clipped */}
                    {/* We use inset clip-path to reveal the image underneath without resizing the container or image itself */}
                    <div className="absolute inset-0 w-full h-full" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
                        <div className="relative w-full h-full">
                            <EditableImage src={beforeSrc} alt="Before" isEditing={isEditable} onSave={onBeforeSave} className="w-full h-full object-cover object-left" />
                            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md text-black px-4 py-2 text-xs font-bold tracking-[0.2em] rounded-full pointer-events-none shadow-lg border border-gray-200">{beforeLabel}</div>
                        </div>
                    </div>

                    {/* Slider Handle */}
                    <div className="absolute top-0 bottom-0 w-0.5 bg-white cursor-ew-resize shadow-[0_0_20px_rgba(0,0,0,0.5)] z-20 pointer-events-none" style={{ left: `${position}%` }}>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center text-[#1A1A1A] border border-gray-200">
                            <div className="flex gap-0.5">
                                <ChevronLeft size={14} strokeWidth={2.5} />
                                <ChevronRight size={14} strokeWidth={2.5} />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-4 text-center text-xs text-gray-400 italic font-light">Drag slider to compare</div>
            </div>
        </div>
    );
};

// ... (FadeSection, ProjectDetailView, MoodboardView etc. remain unchanged) ...
const FadeSection: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => {
    const domRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => { entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('in-view'); }); }, { threshold: 0.1 });
        const current = domRef.current;
        if (current) observer.observe(current);
        return () => { if (current) observer.unobserve(current); };
    }, []);
    return <div ref={domRef} className={`fade-up-element ${className}`}>{children}</div>;
};

const ProjectDetailView = ({ project, onClose, t }: { project: any, onClose: () => void, t: any }) => {
    return (
        <div className="fixed inset-0 bg-white z-[60] overflow-y-auto animate-in fade-in slide-in-from-bottom-8 duration-500">
            <button onClick={onClose} className="fixed top-6 right-6 z-50 p-2 bg-white/20 backdrop-blur rounded-full text-white hover:bg-white/40 transition-colors shadow-lg border border-white/20">
                <X size={24} />
            </button>
            <div className="relative h-[70vh] w-full">
                <img src={project.img} alt={project.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/30 flex flex-col justify-end p-8 md:p-16">
                    <h1 className="text-white font-serif text-5xl md:text-7xl mb-4 max-w-4xl leading-tight">{project.title}</h1>
                    <div className="flex gap-6 text-white/90 text-sm font-bold uppercase tracking-widest">
                        <span>{project.category}</span>
                        {project.location && <span>• {project.location}</span>}
                        {project.year && <span>• {project.year}</span>}
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto py-24 px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 mb-24">
                    <div className="lg:col-span-2">
                        <h3 className="font-serif text-3xl text-gray-900 mb-8 uppercase tracking-wide font-normal">The Project</h3>
                        <p className="text-lg leading-relaxed font-sans font-light text-gray-600 mb-12 whitespace-pre-line text-justify">
                            {project.full_text || project.description || "Detailed description coming soon."}
                        </p>
                    </div>
                    <div className="space-y-8">
                        <div className="bg-gray-50 p-8 rounded-xl">
                            <h4 className="font-bold text-sm uppercase tracking-widest text-gray-400 mb-4">Project Scope</h4>
                            <ul className="space-y-2 text-gray-700 text-sm">
                                <li>Comprehensive Interior Design</li>
                                <li>Spatial Planning</li>
                                <li>Custom Furniture Design</li>
                                <li>Lighting Concept</li>
                                <li>Turnkey Execution</li>
                            </ul>
                        </div>
                        <div className="bg-gray-50 p-8 rounded-xl">
                            <h4 className="font-bold text-sm uppercase tracking-widest text-gray-400 mb-4">Details</h4>
                            <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
                                <div>
                                    <span className="block text-xs font-bold text-gray-400 uppercase">Location</span>
                                    {project.location || "Barcelona"}
                                </div>
                                <div>
                                    <span className="block text-xs font-bold text-gray-400 uppercase">Year</span>
                                    {project.year || "2024"}
                                </div>
                                <div>
                                    <span className="block text-xs font-bold text-gray-400 uppercase">Category</span>
                                    {project.category}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {project.gallery && project.gallery.length > 0 && (
                    <div className="space-y-24">
                        {project.gallery.map((img: string, idx: number) => (
                            <div key={idx} className="relative w-full">
                                <img src={img} alt={`Gallery ${idx}`} className="w-full h-auto object-cover rounded-none shadow-sm" />
                            </div>
                        ))}
                    </div>
                )}

                <div className="mt-24 pt-12 border-t border-gray-100 flex justify-between items-center">
                    <button onClick={onClose} className="flex items-center gap-2 text-gray-500 hover:text-black transition-colors font-bold uppercase text-xs tracking-widest">
                        <ChevronLeft size={16} /> Back to Projects
                    </button>
                </div>
            </div>
        </div>
    );
};

const MoodboardView = ({ item, onClose }: { item: any, onClose: () => void }) => (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[70] flex items-center justify-center p-4 animate-in fade-in duration-300" onClick={onClose}>
        <div className="relative max-w-4xl w-full max-h-[90vh] bg-white rounded-lg shadow-2xl overflow-hidden p-2" onClick={e => e.stopPropagation()}>
            <button onClick={onClose} className="absolute top-4 right-4 z-10 bg-black/50 text-white p-2 rounded-full hover:bg-black transition-colors"><X size={24} /></button>
            <img src={item.img} alt={item.title} className="w-full h-full object-contain max-h-[85vh]" />
            <div className="absolute bottom-4 left-4 bg-white/90 px-4 py-2 rounded-lg shadow-sm">
                <h3 className="font-bold text-gray-900 uppercase tracking-widest text-sm">{item.title}</h3>
            </div>
        </div>
    </div>
);

export const MainWebsite: React.FC<MainWebsiteProps> = ({ onNavigateToLogin, isEditable = false, onCloseEditor, initialLang }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [lang, setLang] = useState<Lang>(initialLang || 'ES');
    const [activeTab, setActiveTab] = useState<Tab>('RENOVATIONS');
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [contentState, setContentState] = useState(INITIAL_CONTENT);
    const [stylesState, setStylesState] = useState<Record<string, ElementStyle>>({});
    const [imageSettingsState, setImageSettingsState] = useState<Record<string, ImageSettings>>({});
    const [isTranslating, setIsTranslating] = useState(false);
    const [showContactModal, setShowContactModal] = useState(false);
    const [selectedProject, setSelectedProject] = useState<any | null>(null);
    const [selectedMoodboard, setSelectedMoodboard] = useState<any | null>(null);

    // Image Library State
    const [libraryImages, setLibraryImages] = useState<{ name: string, url: string }[]>([]);
    const [isLibraryLoading, setIsLibraryLoading] = useState(false);
    const [isLibraryOpen, setIsLibraryOpen] = useState(false);
    const activeImageCallback = useRef<((url: string) => void) | null>(null);

    const fetchLibrary = async () => {
        setIsLibraryLoading(true);
        const { data, error } = await supabase.storage.from('site-images').list('', {
            limit: 100,
            sortBy: { column: 'created_at', order: 'desc' }
        });

        if (error) {
            console.error("Error fetching library:", error);
        }

        if (data) {
            const imgs = data.filter(x => x.name !== '.emptyFolderPlaceholder').map(f => ({
                name: f.name,
                url: supabase.storage.from('site-images').getPublicUrl(f.name).data.publicUrl
            }));
            setLibraryImages(imgs);
        }
        setIsLibraryLoading(false);
    };

    const handleOpenLibrary = (callback: (url: string) => void) => {
        activeImageCallback.current = callback;
        setIsLibraryOpen(true);
        fetchLibrary();
    };

    const handleSelectFromLibrary = (url: string) => {
        if (activeImageCallback.current) {
            activeImageCallback.current(url);
        }
        setIsLibraryOpen(false);
        activeImageCallback.current = null;
    };

    useEffect(() => {
        const loadContent = async () => {
            const saved = await dbService.getSettings(`website_content_${lang}`);
            if (saved) {
                if (!saved.whatsapp_widget) saved.whatsapp_widget = INITIAL_CONTENT[lang].whatsapp_widget;
                if (!saved.studio.team_image) saved.studio.team_image = INITIAL_CONTENT[lang].studio.team_image;
                if (!saved.projects.page_title) saved.projects.page_title = INITIAL_CONTENT[lang].projects.page_title;
                if (!saved.projects.moodboard_title) saved.projects.moodboard_title = INITIAL_CONTENT[lang].projects.moodboard_title;
                if (!saved.projects.moodboard_items) saved.projects.moodboard_items = INITIAL_CONTENT[lang].projects.moodboard_items;
                if (!saved.studio.locations_title) saved.studio.locations_title = INITIAL_CONTENT[lang].studio.locations_title;
                if (!saved.studio.locations_spain) saved.studio.locations_spain = INITIAL_CONTENT[lang].studio.locations_spain;
                if (!saved.studio.locations_uk) saved.studio.locations_uk = INITIAL_CONTENT[lang].studio.locations_uk;
                if (!saved.studio.locations_img_spain) saved.studio.locations_img_spain = INITIAL_CONTENT[lang].studio.locations_img_spain;
                if (!saved.studio.locations_img_uk) saved.studio.locations_img_uk = INITIAL_CONTENT[lang].studio.locations_img_uk;
                if (!saved.transformation) saved.transformation = INITIAL_CONTENT[lang].transformation;

                setContentState({ ...INITIAL_CONTENT, [lang]: { ...INITIAL_CONTENT[lang], ...saved } });
            } else {
                setContentState(INITIAL_CONTENT);
            }
        };
        loadContent();
    }, [lang]);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (initialLang) return; // Skip detection if language is forced by route
        const detect = async () => {
            const browserLang = navigator.language.toLowerCase();
            if (browserLang.includes('ca')) { setLang('CA'); return; }
            if (browserLang.includes('es')) { setLang('ES'); return; }
            try {
                const res = await fetch('https://ipapi.co/json/');
                if (res.ok) {
                    const data = await res.json();
                    if (data.country_code === 'ES') {
                        setLang('ES');
                    }
                }
            } catch (e) { console.log("IP detection failed", e); }
        };
        detect();
    }, []);

    const updateContentPath = (obj: any, path: string[], value: any): any => {
        if (path.length === 0) return value;
        const [head, ...tail] = path;
        const currentVal = obj[head];
        const newVal = tail.length === 0 ? value : updateContentPath(currentVal, tail, value);
        if (Array.isArray(obj)) { const newArr = [...obj]; newArr[parseInt(head)] = newVal; return newArr; }
        return { ...obj, [head]: newVal };
    };

    const handleContentUpdate = async (path: string[], newValue: string | string[]) => {
        const newContentState = updateContentPath(contentState, [lang, ...path], newValue);
        setContentState(newContentState);
        await dbService.saveSettings(`website_content_${lang}`, newContentState[lang]);
    };

    const handleImageUpdate = async (path: string[], newSrc: string) => {
        let nextState = updateContentPath(contentState, ['EN', ...path], newSrc);
        nextState = updateContentPath(nextState, ['ES', ...path], newSrc);
        nextState = updateContentPath(nextState, ['CA', ...path], newSrc);
        setContentState(nextState);
        await dbService.saveSettings(`website_content_EN`, nextState['EN']);
        await dbService.saveSettings(`website_content_ES`, nextState['ES']);
        await dbService.saveSettings(`website_content_CA`, nextState['CA']);
    };

    const handleImageSettingsUpdate = async (path: string[], newSettings: ImageSettings) => {
        const key = path.join('.');
        const newState = { ...imageSettingsState, [key]: newSettings };
        setImageSettingsState(newState);
        await dbService.saveSettings('websiteImageSettings', newState);
    };

    const t = contentState[lang];
    const getImgSettings = (path: string[]) => imageSettingsState[path.join('.')] || { scale: 1, x: 0, y: 0 };

    const switchTab = (tab: Tab) => {
        setActiveTab(tab);
        setMenuOpen(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        // Sync URL if possible (e.g. /en#projects) or just stay on lang path
    };

    const handleLangSwitch = (newLang: string) => {
        setLang(newLang as Lang);
        const path = newLang === 'ES' ? '/' : `/${newLang.toLowerCase()}`;
        navigate(path);
    };

    const scrollToSection = (id: string) => {
        if (id === 'studio' || id === 'philosophy') {
            setActiveTab('STUDIO');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }
        setMenuOpen(false);
    };

    return (
        <div className="bg-white text-[#1A1A1A] overflow-x-hidden font-sans selection:bg-[#545e46] selection:text-white relative">
            {/* Header / Nav */}
            <nav className={`fixed w-full z-40 transition-all duration-500 ease-out ${scrolled ? 'bg-white/95 backdrop-blur py-4 shadow-sm' : 'bg-transparent py-8'}`}>
                <div className="max-w-[1920px] mx-auto px-6 md:px-12 flex justify-between items-center">
                    <div className="cursor-pointer z-50 flex items-center gap-3" onClick={() => switchTab('RENOVATIONS')}>
                        <div className="w-40 h-12 relative">
                            <EditableImage src={t.brand.logo} alt="Logo" isEditing={isEditable} onSave={(val) => handleImageUpdate(['brand', 'logo'], val)} settings={getImgSettings(['brand', 'logo_nav'])} onSettingsSave={(s) => handleImageSettingsUpdate(['brand', 'logo_nav'], s)} onOpenLibrary={handleOpenLibrary} className="w-full h-full object-contain object-left" />
                        </div>
                    </div>

                    <div className={`hidden md:flex items-center gap-12 text-xs font-bold uppercase tracking-[0.2em] transition-colors ${activeTab === 'STUDIO' && !scrolled ? 'text-white' : 'text-gray-800'}`}>
                        {[{ label: t.nav.renovations, tab: 'RENOVATIONS' }, { label: t.nav.projects, tab: 'PROJECTS' }, { label: t.nav.studio, tab: 'STUDIO' }].map(item => (
                            <button key={item.tab} onClick={() => switchTab(item.tab as Tab)} className={`hover:opacity-60 transition-opacity relative group`}>
                                {item.label}
                                <span className={`absolute -bottom-2 left-0 h-0.5 bg-current transition-all duration-300 ${activeTab === item.tab ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                            </button>
                        ))}
                        <button onClick={() => scrollToSection('contact')} className="hover:opacity-60 transition-opacity">{t.nav.contact}</button>
                    </div>

                    <div className={`hidden md:flex items-center gap-8 ${activeTab === 'STUDIO' && !scrolled ? 'text-white' : 'text-gray-800'}`}>
                        <div className="flex gap-4 text-[10px] font-bold tracking-widest">
                            {['EN', 'ES', 'CA'].map(l => (
                                <button key={l} onClick={() => handleLangSwitch(l)} className={`${lang === l ? 'opacity-100 border-b border-current' : 'opacity-40 hover:opacity-100'} transition-all`}>{l}</button>
                            ))}
                        </div>
                        <button onClick={() => setShowContactModal(true)} className="px-6 py-3 bg-black text-white rounded-none text-[10px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-all">{t.nav.request_visit}</button>
                    </div>
                    <button className={`md:hidden z-50 ${activeTab === 'STUDIO' && !scrolled && !menuOpen ? 'text-white' : 'text-black'}`} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={24} /> : <Menu size={24} />}</button>
                </div>
            </nav>

            {/* Editor Controls */}
            {isEditable && (
                <div className="fixed top-24 right-6 z-[100] flex flex-col gap-2 items-end animate-in fade-in slide-in-from-right-10 pointer-events-auto">
                    <div className="bg-blue-600 text-white px-4 py-2 rounded shadow-xl flex items-center gap-2">
                        <Edit2 size={16} /> <span className="text-xs font-bold uppercase tracking-wider">Editor Mode</span>
                        {isTranslating && <span className="ml-2 text-[10px] bg-white/20 px-2 py-0.5 rounded animate-pulse">Translating...</span>}
                    </div>
                    <button onClick={onCloseEditor} className="bg-black text-white px-4 py-2 rounded shadow-xl flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95">
                        <CheckCircle2 size={16} /> <span className="text-xs font-bold uppercase tracking-wider">Save & Exit</span>
                    </button>
                </div>
            )}

            {/* Mobile Menu */}
            <div className={`fixed inset-0 bg-white z-30 flex flex-col justify-center items-center transition-all duration-500 ease-in-out ${menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
                {/* ... (Mobile menu unchanged) ... */}
                <div className="flex flex-col gap-10 text-center font-serif text-3xl text-[#1A1A1A]">
                    <button onClick={() => switchTab('RENOVATIONS')}>{t.nav.renovations}</button>
                    <button onClick={() => switchTab('PROJECTS')}>{t.nav.projects}</button>
                    <button onClick={() => switchTab('STUDIO')}>{t.nav.studio}</button>
                    <button onClick={() => scrollToSection('contact')}>{t.nav.contact}</button>
                    <div className="flex justify-center gap-6 text-sm font-sans font-bold tracking-widest text-gray-900 mt-2">
                        {['EN', 'ES', 'CA'].map(l => (
                            <button key={l} onClick={() => { handleLangSwitch(l); setMenuOpen(false); }} className={`${lang === l ? 'opacity-100 border-b-2 border-black' : 'opacity-40'} transition-all`}>{l}</button>
                        ))}
                    </div>
                    <button onClick={() => { setShowContactModal(true); setMenuOpen(false); }} className="text-sm font-sans font-bold uppercase tracking-widest border border-black px-8 py-3 mt-4">{t.nav.request_visit}</button>
                </div>
            </div>

            {/* --- PAGE CONTENT --- */}

            {activeTab === 'RENOVATIONS' && (
                <>
                    {/* Hero Section - UPDATED TO 100dvh for mobile stability */}
                    <div className="min-h-[100dvh] w-full relative flex items-center justify-center overflow-hidden">
                        <div className="absolute inset-0 z-0">
                            <EditableImage src={t.hero.bgImage} alt="Hero" isEditing={isEditable} onSave={(val) => handleImageUpdate(['hero', 'bgImage'], val)} className="w-full h-full object-cover" settings={getImgSettings(['hero', 'bgImage'])} onSettingsSave={(s) => handleImageSettingsUpdate(['hero', 'bgImage'], s)} onOpenLibrary={handleOpenLibrary} />
                            <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>
                        </div>
                        <div className="z-10 text-center text-white max-w-5xl px-6 fade-up-element in-view pointer-events-auto">
                            <EditableText value={t.hero.title} onSave={(val) => handleContentUpdate(['hero', 'title'], val)} isEditing={isEditable} tag="h1" className="font-serif text-5xl md:text-7xl lg:text-8xl mb-6 tracking-wide leading-tight pointer-events-auto font-normal uppercase" />
                            <EditableText value={t.hero.subtitle} onSave={(val) => handleContentUpdate(['hero', 'subtitle'], val)} isEditing={isEditable} className="text-sm md:text-lg uppercase tracking-[0.3em] font-light text-white/90 mb-12 pointer-events-auto font-sans" />
                            <button onClick={() => document.getElementById('renovations-types')?.scrollIntoView({ behavior: 'smooth' })} className="border border-white text-white px-10 py-4 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all pointer-events-auto">
                                {t.hero.scroll}
                            </button>
                        </div>
                    </div>

                    {/* Intro Text */}
                    <FadeSection className="py-32 px-6 md:px-12 max-w-4xl mx-auto text-center">
                        <EditableText value={t.intro.title} onSave={(val) => handleContentUpdate(['intro', 'title'], val)} isEditing={isEditable} tag="h2" className="text-3xl md:text-4xl font-normal text-[#1A1A1A] uppercase tracking-wide mb-8 font-serif" />
                        <EditableText value={t.intro.text} onSave={(val) => handleContentUpdate(['intro', 'text'], val)} isEditing={isEditable} multiline className="font-sans text-lg md:text-xl text-gray-600 leading-relaxed font-light" />
                    </FadeSection>

                    {/* BEFORE / AFTER SLIDER - UPDATED TO 100dvh OPTIONALLY or LARGE */}
                    <BeforeAfterSlider
                        beforeSrc={t.transformation?.before_image || "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/renovation.jpg"}
                        afterSrc={t.transformation?.after_image || "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/interior-white%201.jpg"}
                        title={t.transformation?.title || "SEE THE TRANSFORMATION"}
                        beforeLabel={t.transformation?.before_label || "BEFORE"}
                        afterLabel={t.transformation?.after_label || "AFTER"}
                        onBeforeSave={(val: string) => handleImageUpdate(['transformation', 'before_image'], val)}
                        onAfterSave={(val: string) => handleImageUpdate(['transformation', 'after_image'], val)}
                        onTitleSave={(val: string) => handleContentUpdate(['transformation', 'title'], val)}
                        isEditable={isEditable}
                    />

                    {/* Renovation Types Section */}
                    <div id="renovations-types" className="bg-[#f9f8f6] py-32 px-6 md:px-12">
                        {/* ... (Existing Renovation Types content) ... */}
                        <FadeSection className="max-w-7xl mx-auto">
                            <div className="mb-20 max-w-4xl mx-auto">
                                <div className="text-center mb-12">
                                    <EditableText value={t.renovation_types?.title || "OUR SPECIALTIES"} onSave={(val) => handleContentUpdate(['renovation_types', 'title'], val)} isEditing={isEditable} tag="h2" className="font-serif text-lg md:text-xl text-[#1A1A1A] mb-6 uppercase tracking-wide" />
                                    <EditableText value={t.renovation_types?.intro_text} onSave={(val) => handleContentUpdate(['renovation_types', 'intro_text'], val)} isEditing={isEditable} multiline className="font-sans font-light text-sm md:text-base text-gray-600 leading-relaxed text-justify" />
                                </div>

                                <div className="mb-10 text-center">
                                    <EditableText value={t.renovation_types?.planning_title} onSave={(val) => handleContentUpdate(['renovation_types', 'planning_title'], val)} isEditing={isEditable} tag="h3" className="font-serif text-lg md:text-xl text-[#1A1A1A] mb-4 uppercase tracking-wide font-normal" />
                                    <EditableText value={t.renovation_types?.planning_text} onSave={(val) => handleContentUpdate(['renovation_types', 'planning_text'], val)} isEditing={isEditable} multiline className="font-sans font-light text-sm md:text-base text-gray-600 leading-relaxed text-justify" />
                                </div>

                                <div className="text-center">
                                    <EditableText value={t.renovation_types?.installations_title} onSave={(val) => handleContentUpdate(['renovation_types', 'installations_title'], val)} isEditing={isEditable} tag="h3" className="font-serif text-lg md:text-xl text-[#1A1A1A] mb-4 uppercase tracking-wide font-normal" />
                                    <EditableText value={t.renovation_types?.installations_text} onSave={(val) => handleContentUpdate(['renovation_types', 'installations_text'], val)} isEditing={isEditable} multiline className="font-sans font-light text-sm md:text-base text-gray-600 leading-relaxed text-justify" />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                                {(t.renovation_types?.items || []).map((item, idx) => (
                                    <div key={idx} className="group relative flex flex-col gap-6">
                                        <div className="aspect-[3/4] overflow-hidden bg-gray-200 relative">
                                            <EditableImage
                                                src={item.img}
                                                alt={item.title}
                                                isEditing={isEditable}
                                                onSave={(val) => handleImageUpdate(['renovation_types', 'items', idx.toString(), 'img'], val)}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                settings={getImgSettings(['renovation_types', 'items', idx.toString(), 'img'])}
                                                onSettingsSave={(s) => handleImageSettingsUpdate(['renovation_types', 'items', idx.toString(), 'img'], s)}
                                                onOpenLibrary={handleOpenLibrary}
                                            />
                                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors pointer-events-none"></div>
                                        </div>
                                        <div className="text-center px-4">
                                            <EditableText value={item.title} onSave={(val) => handleContentUpdate(['renovation_types', 'items', idx.toString(), 'title'], val)} isEditing={isEditable} tag="h3" className="text-lg font-normal text-black uppercase tracking-widest mb-3 font-serif" />
                                            <div className="w-8 h-px bg-[#545e46] mx-auto mb-4 opacity-50"></div>
                                            <EditableText value={item.desc} onSave={(val) => handleContentUpdate(['renovation_types', 'items', idx.toString(), 'desc'], val)} isEditing={isEditable} multiline className="text-sm text-gray-600 font-light leading-relaxed font-sans" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </FadeSection>
                    </div>

                    {/* ... (Rest of content unchanged) ... */}
                    {/* Our Values Section */}
                    <FadeSection className="py-32 px-6 md:px-12 bg-white text-center border-t border-gray-100">
                        <div className="max-w-4xl mx-auto">
                            <EditableText
                                value={t.our_values.title}
                                onSave={(val) => handleContentUpdate(['our_values', 'title'], val)}
                                isEditing={isEditable}
                                tag="h2"
                                className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em] mb-8 font-serif"
                            />
                            <EditableText
                                value={t.our_values.text}
                                onSave={(val) => handleContentUpdate(['our_values', 'text'], val)}
                                isEditing={isEditable}
                                multiline
                                className="font-sans text-lg md:text-xl text-gray-600 leading-relaxed font-light"
                            />
                        </div>
                    </FadeSection>

                    {/* Services Grid */}
                    <div id="services" className="grid grid-cols-1 md:grid-cols-2">
                        {t.services.items.map((item, idx) => (
                            <FadeSection key={idx} className="group relative h-[500px] md:h-[700px] overflow-hidden cursor-pointer">
                                <EditableImage src={item.img} alt={item.title} isEditing={isEditable} onSave={(val) => handleImageUpdate(['services', 'items', idx.toString(), 'img'], val)} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" settings={getImgSettings(['services', 'items', idx.toString(), 'img'])} onSettingsSave={(s) => handleImageSettingsUpdate(['services', 'items', idx.toString(), 'img'], s)} onOpenLibrary={handleOpenLibrary} />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500 pointer-events-none"></div>
                                <div className="absolute inset-0 flex flex-col justify-center items-center text-white p-8 text-center pointer-events-auto">
                                    <EditableText value={item.title} onSave={(val) => handleContentUpdate(['services', 'items', idx.toString(), 'title'], val)} isEditing={isEditable} tag="h3" className="font-serif text-3xl md:text-4xl mb-4 tracking-wide pointer-events-auto font-normal uppercase" />
                                    <div className="h-px w-12 bg-white mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <EditableText value={item.desc} onSave={(val) => handleContentUpdate(['services', 'items', idx.toString(), 'desc'], val)} isEditing={isEditable} className="text-sm font-light uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0 transform pointer-events-auto font-sans" />
                                </div>
                            </FadeSection>
                        ))}
                    </div>

                    {/* Process Gallery Section */}
                    <div className="bg-white pb-32 px-6 md:px-12 pt-32">
                        <FadeSection className="max-w-7xl mx-auto">
                            <div className="text-center mb-16">
                                <EditableText
                                    value={t.process_gallery?.title || "OUR PROCESS"}
                                    onSave={(val) => handleContentUpdate(['process_gallery', 'title'], val)}
                                    isEditing={isEditable}
                                    tag="h2"
                                    className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em] font-serif"
                                />
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-12">
                                {(t.process_gallery?.items || []).map((item, idx) => (
                                    <div key={idx} className="group relative flex flex-col items-center justify-center cursor-pointer">
                                        <div className="aspect-square rounded-full overflow-hidden bg-gray-100 relative w-full max-w-[300px] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)]">
                                            <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                                                <EditableImage
                                                    src={item.img}
                                                    alt={item.title}
                                                    isEditing={isEditable}
                                                    onSave={(val) => handleImageUpdate(['process_gallery', 'items', idx.toString(), 'img'], val)}
                                                    className="w-full h-full object-cover"
                                                    settings={getImgSettings(['process_gallery', 'items', idx.toString(), 'img'])}
                                                    onSettingsSave={(s) => handleImageSettingsUpdate(['process_gallery', 'items', idx.toString(), 'img'], s)}
                                                    onOpenLibrary={handleOpenLibrary}
                                                />
                                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors pointer-events-none"></div>
                                            </div>
                                        </div>
                                        <div className="mt-6 text-center">
                                            <EditableText
                                                value={item.title}
                                                onSave={(val) => handleContentUpdate(['process_gallery', 'items', idx.toString(), 'title'], val)}
                                                isEditing={isEditable}
                                                className="text-xs font-bold text-gray-900 uppercase tracking-widest"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </FadeSection>
                    </div>
                </>
            )}

            {/* ... (Projects and Studio tabs unchanged) ... */}
            {activeTab === 'PROJECTS' && (
                <div className="pt-32 animate-in fade-in duration-500">
                    {/* ... (Project content) ... */}
                    <div className="max-w-7xl mx-auto px-6 md:px-12 mb-32">
                        <div className="text-center mb-24">
                            <EditableText value={t.projects.page_title} onSave={(val) => handleContentUpdate(['projects', 'page_title'], val)} isEditing={isEditable} className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em] mb-4 font-serif" />
                            <EditableText value={t.projects.title} onSave={(val) => handleContentUpdate(['projects', 'title'], val)} isEditing={isEditable} tag="h1" className="font-serif text-5xl md:text-7xl text-[#1A1A1A] font-normal uppercase" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
                            {t.projects.items.map((item, idx) => (
                                <FadeSection key={idx} className="group cursor-pointer">
                                    <div className="aspect-[4/3] overflow-hidden mb-6 relative" onClick={() => setSelectedProject(item)}>
                                        <EditableImage src={item.img} alt={item.title} isEditing={isEditable} onSave={(val) => handleImageUpdate(['projects', 'items', idx.toString(), 'img'], val)} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" settings={getImgSettings(['projects', 'items', idx.toString(), 'img'])} onSettingsSave={(s) => handleImageSettingsUpdate(['projects', 'items', idx.toString(), 'img'], s)} onOpenLibrary={handleOpenLibrary} />
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors pointer-events-none"></div>
                                    </div>
                                    <div onClick={() => setSelectedProject(item)}>
                                        <EditableText value={item.title} onSave={(val) => handleContentUpdate(['projects', 'items', idx.toString(), 'title'], val)} isEditing={isEditable} tag="h3" className="font-serif text-2xl text-[#1A1A1A] mb-2 group-hover:text-[#545e46] transition-colors font-normal uppercase" />
                                        <div className="flex justify-between items-end border-b border-gray-200 pb-4">
                                            <EditableText value={item.category} onSave={(val) => handleContentUpdate(['projects', 'items', idx.toString(), 'category'], val)} isEditing={isEditable} className="text-xs font-bold text-gray-400 uppercase tracking-widest" />
                                            <ArrowRight size={16} className="text-gray-400 group-hover:text-[#545e46] transform group-hover:translate-x-2 transition-all" />
                                        </div>
                                    </div>
                                </FadeSection>
                            ))}
                        </div>
                    </div>

                    {/* Team / Why Section - WITH CENTERED TITLE */}
                    <div className="bg-[#f9f8f6] py-32 px-6 md:px-12">
                        <div className="max-w-7xl mx-auto">
                            {/* Centered Title */}
                            <div className="text-center mb-16 relative">
                                <div className="inline-block relative z-10">
                                    <EditableText value={t.projects.team_title} onSave={(val) => handleContentUpdate(['projects', 'team_title'], val)} isEditing={isEditable} className="font-serif text-2xl md:text-3xl text-gray-400 uppercase tracking-widest relative z-10 block font-normal" />
                                    {/* Simple underline/decoration */}
                                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-px bg-gray-300"></div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
                                {/* Left Column: Why Us */}
                                <div>
                                    <EditableText value={t.projects.why_title} onSave={(val) => handleContentUpdate(['projects', 'why_title'], val)} isEditing={isEditable} tag="h3" className="font-serif text-xl md:text-2xl text-[#1A1A1A] mb-6 uppercase leading-tight font-normal" />
                                    <div className="space-y-4 text-gray-600 font-light leading-relaxed text-sm md:text-base text-justify font-sans">
                                        {Array.isArray(t.projects.why_text) ? t.projects.why_text.map((txt, i) => (
                                            <EditableText key={i} value={txt} onSave={(val) => { const newArr = [...t.projects.why_text]; newArr[i] = val; handleContentUpdate(['projects', 'why_text'], newArr); }} isEditing={isEditable} tag="p" multiline />
                                        )) : <EditableText value={t.projects.why_text} onSave={(val) => handleContentUpdate(['projects', 'why_text'], val)} isEditing={isEditable} tag="p" multiline />}
                                    </div>
                                </div>
                                {/* Right Column: Team Subtitle + Text */}
                                <div>
                                    <EditableText value={t.projects.team_subtitle} onSave={(val) => handleContentUpdate(['projects', 'team_subtitle'], val)} isEditing={isEditable} tag="h3" className="font-serif text-xl md:text-2xl text-[#1A1A1A] mb-6 uppercase leading-tight font-normal" />
                                    <EditableText value={t.projects.team_text} onSave={(val) => handleContentUpdate(['projects', 'team_text'], val)} isEditing={isEditable} className="text-gray-600 font-light leading-relaxed text-sm md:text-base text-justify block font-sans" multiline />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Moodboards */}
                    <div className="py-32 px-6 md:px-12">
                        <div className="max-w-7xl mx-auto">
                            <div className="text-center mb-16">
                                <EditableText value={t.projects.moodboard_title} onSave={(val) => handleContentUpdate(['projects', 'moodboard_title'], val)} isEditing={isEditable} className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em] font-serif" />
                            </div>
                            {/* Updated Moodboard Layout: Dense, small, not clickable */}
                            <div className="columns-2 md:columns-3 lg:columns-4 gap-2 md:gap-4 space-y-2 md:space-y-4 mx-auto">
                                {t.projects.moodboard_items.map((item, idx) => (
                                    <div key={idx} className={`break-inside-avoid relative group`}>
                                        <div className={`overflow-hidden mb-2 relative rounded-lg`}>
                                            <EditableImage
                                                src={item.img}
                                                alt={item.title}
                                                isEditing={isEditable}
                                                onSave={(val) => handleImageUpdate(['projects', 'moodboard_items', idx.toString(), 'img'], val)}
                                                className="w-full h-auto object-cover transition-transform duration-700 hover:scale-110"
                                                settings={getImgSettings(['projects', 'moodboard_items', idx.toString(), 'img'])}
                                                onSettingsSave={(s) => handleImageSettingsUpdate(['projects', 'moodboard_items', idx.toString(), 'img'], s)}
                                                onOpenLibrary={handleOpenLibrary}
                                            />
                                            <div className="absolute inset-0 bg-black/0 transition-colors pointer-events-none"></div>
                                        </div>
                                        <EditableText value={item.title} onSave={(val) => handleContentUpdate(['projects', 'moodboard_items', idx.toString(), 'title'], val)} isEditing={isEditable} className="text-[9px] md:text-xs font-bold text-gray-500 uppercase tracking-widest text-center block" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'STUDIO' && (
                <>
                    {/* ... (Studio content) ... */}
                    {/* Hero Section - UPDATED TO 100dvh */}
                    <div className="min-h-[100dvh] w-full relative">
                        <EditableImage src={t.studio.image} alt="Studio" isEditing={isEditable} onSave={(val) => handleImageUpdate(['studio', 'image'], val)} className="w-full h-full object-cover" settings={getImgSettings(['studio', 'image'])} onSettingsSave={(s) => handleImageSettingsUpdate(['studio', 'image'], s)} onOpenLibrary={handleOpenLibrary} />
                        <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-center text-white px-6">
                            <EditableText value={t.studio.title} onSave={(val) => handleContentUpdate(['studio', 'title'], val)} isEditing={isEditable} tag="h1" className="font-serif text-5xl md:text-7xl lg:text-9xl tracking-widest mb-12 pointer-events-auto font-normal uppercase" />
                        </div>
                    </div>

                    <div className="py-32 px-6 md:px-12 max-w-5xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
                            <div className="font-sans text-lg md:text-xl text-[#1A1A1A] leading-relaxed font-light">
                                {t.studio.text.map((txt, i) => (
                                    <EditableText key={i} value={txt} onSave={(val) => { const newArr = [...t.studio.text]; newArr[i] = val; handleContentUpdate(['studio', 'text'], newArr); }} isEditing={isEditable} tag="p" className="mb-6 last:mb-0" multiline />
                                ))}
                            </div>
                            <div className="aspect-square bg-gray-100 relative overflow-hidden rounded-full shadow-2xl max-w-md mx-auto">
                                <EditableImage src={t.studio.video} alt="Founder Video" isEditing={isEditable} onSave={(val) => handleImageUpdate(['studio', 'video'], val)} className="w-full h-full object-cover" settings={getImgSettings(['studio', 'video'])} onSettingsSave={(s) => handleImageSettingsUpdate(['studio', 'video'], s)} onOpenLibrary={handleOpenLibrary} />
                            </div>
                        </div>

                        {/* Philosophy & Expertise */}
                        <div className="space-y-24">
                            <div className="text-center max-w-3xl mx-auto">
                                {/* Updated Philosophy Title Style to match Expertise */}
                                <EditableText value={t.studio.philosophy_title} onSave={(val) => handleContentUpdate(['studio', 'philosophy_title'], val)} isEditing={isEditable} tag="h3" className="text-xl md:text-2xl font-serif text-[#1A1A1A] mb-8 uppercase tracking-wide text-center font-normal" />
                                <EditableText value={t.studio.philosophy_text} onSave={(val) => handleContentUpdate(['studio', 'philosophy_text'], val)} isEditing={isEditable} tag="p" className="font-sans text-lg md:text-xl text-[#1A1A1A] leading-relaxed font-light" multiline />
                            </div>

                            <div className="bg-[#f9f8f6] p-12 rounded-none">
                                <EditableText value={t.studio.expertise_title} onSave={(val) => handleContentUpdate(['studio', 'expertise_title'], val)} isEditing={isEditable} tag="h3" className="text-xl md:text-2xl font-serif text-[#1A1A1A] mb-8 uppercase tracking-wide text-center font-normal" />
                                <div className="space-y-6 text-gray-600 font-light text-justify leading-relaxed text-sm md:text-base font-sans">
                                    {t.studio.expertise_text.map((txt, i) => (
                                        <EditableText key={i} value={txt} onSave={(val) => { const newArr = [...t.studio.expertise_text]; newArr[i] = val; handleContentUpdate(['studio', 'expertise_text'], newArr); }} isEditing={isEditable} tag="p" multiline />
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Locations */}
                        <div className="mt-32 border-t border-gray-100 pt-24 text-center">
                            <EditableText value={t.studio.locations_title} onSave={(val) => handleContentUpdate(['studio', 'locations_title'], val)} isEditing={isEditable} tag="h3" className="text-lg md:text-xl font-serif text-gray-400 uppercase tracking-[0.2em] mb-16" />

                            {/* NEW: Side-by-side on mobile using grid-cols-2 for circles */}
                            <div className="grid grid-cols-2 md:flex md:flex-row justify-center gap-8 md:gap-32">
                                <div className="flex flex-col items-center">
                                    {/* Responsive Circle Size: w-32 (mobile) -> w-64 (desktop) */}
                                    <div className="w-32 h-32 md:w-64 md:h-64 rounded-full overflow-hidden mb-6 md:mb-8 shadow-xl relative group mx-auto">
                                        <EditableImage
                                            src={t.studio.locations_img_spain}
                                            alt="Spain"
                                            isEditing={isEditable}
                                            onSave={(val) => handleImageUpdate(['studio', 'locations_img_spain'], val)}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            settings={getImgSettings(['studio', 'locations_img_spain'])}
                                            onSettingsSave={(s) => handleImageSettingsUpdate(['studio', 'locations_img_spain'], s)}
                                            onOpenLibrary={handleOpenLibrary}
                                        />
                                    </div>
                                    <h4 className="font-serif text-xl md:text-3xl mb-4 md:mb-6 font-normal">Spain</h4>
                                    <ul className="space-y-2 md:space-y-3 text-xs md:text-base text-gray-600 font-light font-sans">
                                        {t.studio.locations_spain.map((loc, i) => (
                                            <li key={i}><EditableText value={loc} onSave={(val) => { const newArr = [...t.studio.locations_spain]; newArr[i] = val; handleContentUpdate(['studio', 'locations_spain'], newArr); }} isEditing={isEditable} tag="span" /></li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="flex flex-col items-center">
                                    <div className="w-32 h-32 md:w-64 md:h-64 rounded-full overflow-hidden mb-6 md:mb-8 shadow-xl relative group mx-auto">
                                        <EditableImage
                                            src={t.studio.locations_img_uk}
                                            alt="UK"
                                            isEditing={isEditable}
                                            onSave={(val) => handleImageUpdate(['studio', 'locations_img_uk'], val)}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            settings={getImgSettings(['studio', 'locations_img_uk'])}
                                            onSettingsSave={(s) => handleImageSettingsUpdate(['studio', 'locations_img_uk'], s)}
                                            onOpenLibrary={handleOpenLibrary}
                                        />
                                    </div>
                                    <h4 className="font-serif text-xl md:text-3xl mb-4 md:mb-6 font-normal">United Kingdom</h4>
                                    <ul className="space-y-2 md:space-y-3 text-xs md:text-base text-gray-600 font-light font-sans">
                                        {t.studio.locations_uk.map((loc, i) => (
                                            <li key={i}><EditableText value={loc} onSave={(val) => { const newArr = [...t.studio.locations_uk]; newArr[i] = val; handleContentUpdate(['studio', 'locations_uk'], newArr); }} isEditing={isEditable} tag="span" /></li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Team Image at Bottom */}
                        <div className="mt-32 max-w-6xl mx-auto text-center">
                            <div className="mb-8">
                                <EditableText value={t.studio.team_title || "MEET THE TEAM"} onSave={(val) => handleContentUpdate(['studio', 'team_title'], val)} isEditing={isEditable} tag="h3" className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em] font-serif" />
                            </div>
                            {/* Force Landscape Aspect Ratio (16:9) using aspect-video, but use object-contain to show full image */}
                            <div className="w-full aspect-video relative overflow-hidden rounded-xl shadow-2xl bg-gray-50">
                                <EditableImage
                                    src={t.studio.team_image}
                                    alt="Team"
                                    isEditing={isEditable}
                                    onSave={(val) => handleImageUpdate(['studio', 'team_image'], val)}
                                    className="w-full h-full"
                                    imageClassName="object-contain" // Show full image without cropping
                                    settings={getImgSettings(['studio', 'team_image'])}
                                    onSettingsSave={(s) => handleImageSettingsUpdate(['studio', 'team_image'], s)}
                                    onOpenLibrary={handleOpenLibrary}
                                />
                            </div>
                        </div>
                    </div>
                </>
            )}

            {/* Footer */}
            <footer id="contact" className="bg-[#1A1A1A] text-white py-24 px-6 md:px-12">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
                    <div className="max-w-md">
                        <EditableText value={t.footer.contact} onSave={(val) => handleContentUpdate(['footer', 'contact'], val)} isEditing={isEditable} tag="h2" className="font-serif text-3xl mb-8 font-normal" />
                        <div className="space-y-4 text-sm font-light text-white/70 font-sans">
                            <p className="flex items-center gap-3"><Mail size={16} /> <EditableText value={t.footer.email} onSave={(val) => handleContentUpdate(['footer', 'email'], val)} isEditing={isEditable} tag="a" /></p>
                            <p className="flex items-center gap-3"><Phone size={16} /> <EditableText value={t.footer.phone} onSave={(val) => handleContentUpdate(['footer', 'phone'], val)} isEditing={isEditable} tag="span" /></p>
                            <p className="flex items-center gap-3"><MapPin size={16} /> <EditableText value={t.footer.address_uk} onSave={(val) => handleContentUpdate(['footer', 'address_uk'], val)} isEditing={isEditable} tag="span" /></p>
                            <p className="flex items-center gap-3"><MapPin size={16} /> <EditableText value={t.footer.address_es} onSave={(val) => handleContentUpdate(['footer', 'address_es'], val)} isEditing={isEditable} tag="span" /></p>
                        </div>
                        <div className="flex gap-6 mt-8">
                            <a href="#" className="hover:text-white/70 transition-colors"><Instagram size={20} /></a>
                            <a href="#" className="hover:text-white/70 transition-colors"><Linkedin size={20} /></a>
                        </div>
                    </div>
                    <div className="flex flex-col items-end justify-between h-full gap-12">
                        <button onClick={onNavigateToLogin} className="text-[10px] font-bold uppercase tracking-widest border border-white/20 px-6 py-3 hover:bg-white hover:text-black transition-all font-sans">
                            {t.nav.login}
                        </button>
                        <EditableText value={t.footer.rights} onSave={(val) => handleContentUpdate(['footer', 'rights'], val)} isEditing={isEditable} className="text-[10px] text-white/40 uppercase tracking-widest font-sans" />
                    </div>
                </div>
            </footer>

            {/* Modals & Floating Buttons */}
            {selectedProject && <ProjectDetailView project={selectedProject} onClose={() => setSelectedProject(null)} t={t} />}
            {selectedMoodboard && <MoodboardView item={selectedMoodboard} onClose={() => setSelectedMoodboard(null)} />}
            {showContactModal && <ContactModal onClose={() => setShowContactModal(false)} />}
            <FloatingContactButtons onContactClick={() => setShowContactModal(true)} t={t} isEditable={isEditable} handleContentUpdate={handleContentUpdate} />
            <ImageLibraryModal isOpen={isLibraryOpen} onClose={() => setIsLibraryOpen(false)} onSelect={handleSelectFromLibrary} images={libraryImages} isLoading={isLibraryLoading} onRefresh={fetchLibrary} />
        </div>
    );
};
