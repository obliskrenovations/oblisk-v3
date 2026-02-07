import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
    X, Mail, Phone, MapPin, Instagram, Linkedin,
    Edit2, Upload, LayoutGrid, ZoomIn, ZoomOut,
    Loader2, RefreshCw, ChevronLeft, ChevronRight,
    CheckCircle2, MessageCircle, ArrowRight
} from 'lucide-react';
import { WhatsAppIcon } from '../utils';
import { supabase } from '../lib/supabase';
import { uploadImage } from '../lib/uploadImage';
import SEO from './SEO';

// --- Types ---
export type Lang = 'EN' | 'ES' | 'CA';
export type ImageSettings = { scale: number; x: number; y: number };

// --- HELPER COMPONENTS ---

interface EditableTextProps {
    value: string;
    onSave: (val: string) => void;
    isEditing: boolean;
    className?: string;
    tag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "div" | "button" | "a";
    multiline?: boolean;
    href?: string;
}

export const EditableText: React.FC<EditableTextProps> = ({
    value,
    onSave,
    isEditing,
    className = "",
    tag = "div",
    multiline = false,
    href
}) => {
    const [isHovered, setIsHovered] = useState(false);
    const Tag = tag as any;

    if (!isEditing) {
        return <Tag href={href} className={`${className} ${multiline ? 'whitespace-pre-line' : ''}`}>{value}</Tag>;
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

export const FadeSection: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => {
    const domRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) entry.target.classList.add('in-view');
            });
        }, { threshold: 0.1 });
        const current = domRef.current;
        if (current) observer.observe(current);
        return () => { if (current) observer.unobserve(current); };
    }, []);
    return <div ref={domRef} className={`fade-up-element ${className}`}>{children}</div>;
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

export const EditableImage: React.FC<EditableImageProps> = ({ src, alt, className, imageClassName = "object-cover", onSave, isEditing, settings = { scale: 1, x: 0, y: 0 }, onSettingsSave, onOpenLibrary }) => {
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

            {isEditing && !isUploading && (
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-white font-bold text-lg uppercase tracking-widest mb-2 drop-shadow-lg">Click to Replace</span>
                    <span className="text-white/80 text-xs font-medium uppercase tracking-wide">Drag to Move</span>
                </div>
            )}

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

export const BeforeAfterSlider = ({ beforeSrc, afterSrc, onBeforeSave, onAfterSave, isEditable, className = "", beforeLabel = "BEFORE", afterLabel = "AFTER", title = "SEE THE TRANSFORMATION", onTitleSave }: any) => {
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

    return (
        <div className="py-24 px-6 md:px-12 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <EditableText value={title} onSave={onTitleSave} isEditing={isEditable} tag="h2" className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em] font-serif" />
                </div>
                <div className={`relative w-full aspect-video md:aspect-[2/1] overflow-hidden select-none group cursor-ew-resize shadow-2xl rounded-xl touch-none ${className}`} ref={containerRef} onMouseMove={(e) => handleMove(e.clientX)} onTouchMove={(e) => handleMove(e.touches[0].clientX)}>
                    <div className="absolute inset-0 w-full h-full">
                        <EditableImage src={afterSrc} alt="After" isEditing={isEditable} onSave={onAfterSave} className="w-full h-full object-cover" />
                        <div className="absolute bottom-6 right-6 bg-black/50 backdrop-blur-md text-white px-4 py-2 text-xs font-bold tracking-[0.2em] rounded-full pointer-events-none border border-white/10 shadow-lg">{afterLabel}</div>
                    </div>
                    <div className="absolute inset-0 w-full h-full" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
                        <div className="relative w-full h-full">
                            <EditableImage src={beforeSrc} alt="Before" isEditing={isEditable} onSave={onBeforeSave} className="w-full h-full object-cover object-left" />
                            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md text-black px-4 py-2 text-xs font-bold tracking-[0.2em] rounded-full pointer-events-none shadow-lg border border-gray-200">{beforeLabel}</div>
                        </div>
                    </div>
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

export const ContactModal = ({ onClose }: { onClose: () => void }) => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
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
                            <input type="text" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full p-3 bg-white border-b border-gray-300 focus:border-[#545e46] outline-none transition-all placeholder-gray-400 text-sm font-light" placeholder="Name" />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <input type="email" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} className="w-full p-3 bg-white border-b border-gray-300 focus:border-[#545e46] outline-none transition-all placeholder-gray-400 text-sm font-light" placeholder="Email" />
                                <input type="tel" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} className="w-full p-3 bg-white border-b border-gray-300 focus:border-[#545e46] outline-none transition-all placeholder-gray-400 text-sm font-light" placeholder="Phone" />
                            </div>
                            <textarea required value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} className="w-full p-3 bg-white border-b border-gray-300 focus:border-[#545e46] outline-none transition-all h-24 resize-none placeholder-gray-400 text-sm font-light" placeholder="Project Location & Details..." />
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

export const FloatingContactButtons = ({ onContactClick, t, isEditable, handleContentUpdate }: any) => {
    const [isWhatsappOpen, setIsWhatsappOpen] = useState(false);
    return (
        <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end gap-4 pointer-events-none">
            <button onClick={onContactClick} className="w-12 h-12 bg-[#1A1A1A] rounded-full shadow-lg flex items-center justify-center text-white hover:bg-gray-800 hover:scale-110 transition-all duration-300 group relative pointer-events-auto">
                <Mail size={20} />
                <span className="absolute right-14 bg-[#1A1A1A] text-white text-[10px] font-bold px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none uppercase tracking-widest">Contact</span>
            </button>
            <a href="https://instagram.com/oblisk_renovations" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] rounded-full shadow-lg flex items-center justify-center text-white hover:scale-110 transition-all duration-300 group relative pointer-events-auto">
                <Instagram size={24} />
                <span className="absolute right-14 bg-white text-black text-[10px] font-bold px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-sm uppercase tracking-widest">Instagram</span>
            </a>
            <div className="relative pointer-events-auto">
                {isWhatsappOpen && (
                    <div className="absolute bottom-0 right-16 mb-0 origin-bottom-right animate-in zoom-in-0 slide-in-from-bottom-4 duration-500">
                        <div className="bg-[#d2d0c5] rounded-2xl shadow-2xl w-72 sm:w-80 overflow-hidden relative border border-white/20">
                            <button onClick={() => setIsWhatsappOpen(false)} className="absolute top-2 right-2 text-white/50 hover:text-white z-10 p-1"><X size={14} /></button>
                            <div className="bg-[#d2d0c5] p-4 flex items-center gap-3 border-b border-black/5">
                                <WhatsAppIcon size={24} className="text-white" />
                                <EditableText value={t.whatsapp_widget.header} onSave={(val) => handleContentUpdate(['whatsapp_widget', 'header'], val)} isEditing={isEditable} className="font-bold text-white text-sm" />
                            </div>
                            <div className="p-5 space-y-3 bg-[#d2d0c5]">
                                <div className="bg-white p-3 rounded-xl rounded-tl-none text-sm text-gray-800 shadow-sm relative"><EditableText value={t.whatsapp_widget.message1} onSave={(val) => handleContentUpdate(['whatsapp_widget', 'message1'], val)} isEditing={isEditable} /></div>
                                <div className="bg-white p-3 rounded-xl rounded-tl-none text-sm text-gray-800 shadow-sm relative"><EditableText value={t.whatsapp_widget.message2} onSave={(val) => handleContentUpdate(['whatsapp_widget', 'message2'], val)} isEditing={isEditable} /></div>
                            </div>
                            <div className="p-4 bg-[#d2d0c5] flex justify-center pb-6">
                                <a href="https://wa.me/34656340330" target="_blank" rel="noopener noreferrer" className="bg-white hover:bg-gray-50 text-gray-900 px-6 py-2.5 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md group w-full">
                                    <EditableText value={t.whatsapp_widget.button} onSave={(val) => handleContentUpdate(['whatsapp_widget', 'button'], val)} isEditing={isEditable} tag="span" />
                                    <MessageCircle size={16} />
                                </a>
                            </div>
                        </div>
                    </div>
                )}
                <button onClick={() => setIsWhatsappOpen(!isWhatsappOpen)} className="w-14 h-14 bg-[#25D366] hover:bg-[#20b858] text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 z-20 relative group"><WhatsAppIcon size={28} /></button>
            </div>
        </div>
    );
};

export const ImageLibraryModal = ({ isOpen, onClose, onSelect, images, isLoading, onRefresh }: any) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-4xl h-[80vh] rounded-lg shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-300 relative">
                <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-10">
                    <h3 className="font-bold text-lg text-gray-900">Image Library</h3>
                    <div className="flex gap-2">
                        <button onClick={onRefresh} className="p-2 hover:bg-gray-100 rounded-full text-gray-500"><RefreshCw size={20} className={isLoading ? "animate-spin" : ""} /></button>
                        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-500"><X size={20} /></button>
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
                    {isLoading ? (
                        <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-2"><Loader2 size={32} className="animate-spin" /><span className="text-xs font-bold uppercase tracking-wider">Loading Library...</span></div>
                    ) : (
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                            {images.map((img: any, idx: number) => (
                                <button key={idx} onClick={() => onSelect(img.url)} className="group aspect-square relative rounded-lg overflow-hidden border border-gray-200 hover:border-black hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-black cursor-pointer">
                                    <img src={img.url} alt={img.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center"><div className="bg-white text-black px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all shadow-sm">Select</div></div>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export const ProjectDetailView = ({ project, onClose, t }: any) => (
    <div className="fixed inset-0 bg-white z-[60] overflow-y-auto animate-in fade-in slide-in-from-bottom-8 duration-500">
        <button onClick={onClose} className="fixed top-6 right-6 z-50 p-2 bg-white/20 backdrop-blur rounded-full text-white hover:bg-white/40 transition-colors shadow-lg border border-white/20"><X size={24} /></button>
        <div className="relative h-[70vh] w-full">
            <img src={project.img} alt={project.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/30 flex flex-col justify-end p-8 md:p-16">
                <h1 className="text-white font-serif text-5xl md:text-7xl mb-4 max-w-4xl leading-tight uppercase font-normal">{project.title}</h1>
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
                    <p className="text-lg leading-relaxed font-sans font-light text-gray-600 mb-12 whitespace-pre-line text-justify">{project.full_text || project.description || "Detailed description coming soon."}</p>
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
                </div>
            </div>
            {project.gallery && project.gallery.length > 0 && (
                <div className="space-y-24">
                    {project.gallery.map((img: string, idx: number) => (
                        <div key={idx} className="relative w-full"><img src={img} alt={`Gallery ${idx}`} className="w-full h-auto object-cover rounded-none shadow-sm" /></div>
                    ))}
                </div>
            )}
            <div className="mt-24 pt-12 border-t border-gray-100 flex justify-between items-center text-xs font-bold uppercase tracking-widest">
                <button onClick={onClose} className="flex items-center gap-2 text-gray-500 hover:text-black transition-colors"><ChevronLeft size={16} /> Back to Projects</button>
            </div>
        </div>
    </div>
);

export const MoodboardView = ({ item, onClose }: any) => (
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
