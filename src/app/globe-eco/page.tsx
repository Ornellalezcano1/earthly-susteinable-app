"use client";

import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import Link from 'next/link';
import { csvParse } from 'd3-dsv'; 
import { 
  Globe as GlobeIcon, 
  Wind, 
  Zap, 
  Droplets, 
  X, 
  Award, 
  Compass, 
  Search, 
  Activity, 
  Trees, 
  TrendingUp, 
  Scale, 
  Building2, 
  Heart, 
  User, 
  Menu, 
  Trophy, 
  ArrowUpRight, 
  Leaf, 
  Navigation, 
  Layers, 
  Star, 
  Info, 
  ChevronUp
} from 'lucide-react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

/* ==========================================================================
   TYPES & INTERFACES
   ========================================================================== */
interface EcoPoint {
  id: number;
  iso: string;
  name: string;
  lat: number;
  lon: number;
  score: number;
  co2: string;
  renewables: string;
  hdi: string;
  epi: string;
  pollution: string;
  forest: string;
  life: string;
  water: string;
  gdp: string;
  gini: string;
  governance: string;
  trivia: string;
  color: string;
  dist?: number; 
}

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filteredPoints: EcoPoint[];
  focusOnCountry: (point: EcoPoint) => void;
}

interface MetricBoxProps {
  icon: React.ElementType;
  label: string;
  value: string | number;
  color: string;
}

/* ==========================================================================
   COMPONENT: Header with Search
   ========================================================================== */
const Header = ({ searchQuery, setSearchQuery, filteredPoints, focusOnCountry }: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navItems = [
    { name: 'About Us', href: '/about-us' },
    { name: 'Globe', href: '/globe-eco' }, 
    { name: 'Settings', href: '/settings' },
    { name: 'Help/FAQ', href: '/help' },
    { name: 'Sign Up', href: '/sign-up' }
  ];

  return (
    <>
      <header className="absolute top-0 left-0 w-full z-50 px-[30px] py-6 flex justify-between items-center h-auto pointer-events-none animate-fade-in-down">
        
        <Link href="/" className="flex items-center gap-2 group cursor-pointer no-underline relative z-50 pointer-events-auto">
          <GlobeIcon className="w-7 h-7 md:w-8 md:h-8 text-white transition-all duration-500 group-hover:scale-110 group-hover:rotate-12" strokeWidth={1.5} />
          <span className="text-white font-bold text-lg md:text-xl tracking-wide font-sans text-white">EARTHLY</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 bg-white/10 backdrop-blur-md px-8 py-3 rounded-full border border-white/10 shadow-lg pointer-events-auto">
          {navItems.map((item) => (
            <Link key={item.name} href={item.href} className="text-white text-sm font-medium transition-all duration-300 hover:scale-110 transform no-underline">
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4 z-50 pointer-events-auto">
          
          <div className="flex items-center relative">
            <div className={`flex items-center transition-all duration-500 ease-in-out ${isSearchOpen ? 'w-[160px] md:w-[350px] opacity-100 mr-2' : 'w-0 opacity-0'} overflow-hidden`}>
               <input
                type="text"
                placeholder="Search country..."
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-5 py-2 text-sm text-white w-full outline-none placeholder:text-white/30 font-light"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <button onClick={() => setIsSearchOpen(!isSearchOpen)} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white transition-all duration-300 hover:bg-white/20 hover:scale-110 active:scale-95 border border-white/5 shadow-lg">
              <Search size={18} />
            </button>
            
            {isSearchOpen && filteredPoints.length > 0 && (
              <div className="absolute top-full right-0 mt-3 w-[250px] md:w-[350px] bg-black/85 backdrop-blur-md rounded-[22px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-50 border border-white/10 animate-in fade-in slide-in-from-top-2">
                {filteredPoints.map((p) => (
                  <button key={p.id} onClick={() => { focusOnCountry(p); setIsSearchOpen(false); }} className="w-full px-6 py-4 text-left hover:bg-white/[0.08] flex items-center justify-between border-b border-white/5 last:border-none transition-colors duration-150 group">
                    <div className="flex flex-col">
                      <span className="font-semibold text-sm group-hover:text-emerald-400 transition-colors text-white">{p.name}</span>
                      <span className="text-[10px] text-white/30 uppercase tracking-widest">{p.iso}</span>
                    </div>
                    <ArrowUpRight size={14} className="text-white/20 group-hover:text-blue-400 transition-colors" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link href="/profile" className="hidden md:flex w-10 h-10 rounded-full bg-white/10 items-center justify-center text-white transition-all duration-300 hover:bg-white/20 hover:scale-110 active:scale-95 border border-white/5 no-underline">
            <User size={18} />
          </Link>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white transition-all duration-300 active:scale-95 border border-white/5">
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <div className={`fixed inset-0 z-[100] bg-[#050609] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] md:hidden flex flex-col items-center justify-center ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="absolute top-6 right-[30px] z-50">
            <button onClick={() => setIsMobileMenuOpen(false)} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white transition-all duration-300 active:scale-95 border border-white/5">
                <X size={20} />
            </button>
        </div>
        <nav className="flex flex-col items-center gap-6">
          {navItems.map((item) => (
            <Link key={item.name} href={item.href} onClick={() => setIsMobileMenuOpen(false)} className="text-white text-sm font-medium tracking-widest transition-all duration-300 hover:text-white/70 no-underline uppercase">{item.name}</Link>
          ))}
          <Link 
              href="/profile"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-white text-sm font-medium tracking-widest transition-all duration-300 hover:text-white/70 flex items-center gap-2 mt-4 border-t border-white/10 pt-6 no-underline uppercase"
          >
            <User size={16} />
            <span>Profile</span>
          </Link>
        </nav>
      </div>
    </>
  );
};

/* ==========================================================================
   MAIN COMPONENT: App
   ========================================================================== */
export default function App() {
  const mountRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const routeGroupRef = useRef<THREE.Group | null>(null);
  const starsRef = useRef<THREE.Points | null>(null);
  const cloudsRef = useRef<THREE.Mesh | null>(null);

  const [ecoPoints, setEcoPoints] = useState<EcoPoint[]>([]);
  
  const [selectedPoint, setSelectedPoint] = useState<EcoPoint | null>(null);
  const [activeRouteOrigin, setActiveRouteOrigin] = useState<EcoPoint | null>(null); 
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showInfoModal, setShowInfoModal] = useState<boolean>(false);
  const [isRouteMode, setIsRouteMode] = useState<boolean>(false);
  const [isSheetExpanded, setIsSheetExpanded] = useState<boolean>(false);

  // --- CARGA DE DATOS
  useEffect(() => {
    async function loadData() {
        try {
            // 1. Cargar coordenadas
            const coordsRes = await fetch('https://gist.githubusercontent.com/tadast/8827699/raw/f5cac3d42d16b78348610fc4ec301e9234f82821/countries_codes_and_coordinates.csv');
            const coordsText = await coordsRes.text();
            const coordsData = csvParse(coordsText);
            const coordsMap: Record<string, {lat: number, lon: number, name: string}> = {};
            
            coordsData.forEach((row: any) => {
                const iso3 = row["Alpha-3 code"] ? row["Alpha-3 code"].replace(/"/g, "").trim() : null;
                const lat = row["Latitude (average)"] ? parseFloat(row["Latitude (average)"].replace(/"/g, "")) : 0;
                const lon = row["Longitude (average)"] ? parseFloat(row["Longitude (average)"].replace(/"/g, "")) : 0;
                const name = row["Country"];

                if (iso3) {
                    coordsMap[iso3] = { lat, lon, name };
                }
            });

            // 2. Cargar CSV
            const res = await fetch('/data/sustainability_index.csv');
            const text = await res.text();
            const rawData = csvParse(text);

            // 3. Unir todo
            const points: EcoPoint[] = rawData
                .map((row: any, index: number) => {
                    const iso = row.isoA3 ? row.isoA3.trim() : ""; 
                    const geo = coordsMap[iso];

                    if (!geo) return null;

                    const scoreVal = parseFloat(row.score || "0") * 100;
                    
                    return {
                        id: index,
                        iso: iso,
                        name: geo.name,
                        lat: geo.lat,
                        lon: geo.lon,
                        score: Math.round(scoreVal),
                        
                        // Mapeo de datos
                        co2: row.co2_per_capita ? parseFloat(row.co2_per_capita).toFixed(1) : "N/A",
                        renewables: row.renewables_elec_pct ? Math.round(row.renewables_elec_pct) + "%" : "N/A",
                        hdi: row.hdi ? parseFloat(row.hdi).toFixed(2) : "N/A",
                        epi: "N/A",
                        pollution: row.pm25 ? parseFloat(row.pm25).toFixed(1) : "N/A",
                        forest: row.protected_land_pct ? Math.round(row.protected_land_pct) + "%" : "N/A",
                        life: row.life_expectancy_yrs ? Math.round(row.life_expectancy_yrs).toString() : "N/A",
                        water: row.safe_water_pct ? Math.round(row.safe_water_pct) + "%" : "N/A",
                        gdp: "N/A", gini: "N/A", governance: "N/A",
                        trivia: "Data provided by Earthly Analysis Engine.",
                        color: scoreVal > 75 ? "#facc15" : scoreVal > 45 ? "#60a5fa" : "#10b981"
                    };
                })
                .filter((p): p is EcoPoint => p !== null) 
                .sort((a, b) => b.score - a.score);      

            console.log("¡Éxito! Puntos generados y ordenados:", points.length);
            setEcoPoints(points);
        } catch (error) {
            console.error("Error cargando datos:", error);
        }
    }

    loadData();
  }, []);

  const latLonToVector3 = useCallback((lat: number, lon: number, radius: number): THREE.Vector3 => {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);
    return new THREE.Vector3(x, y, z);
  }, []);

  const getPointColor = useCallback((score: number) => {
    if (score > 75) return "#facc15"; 
    if (score > 45) return "#60a5fa"; 
    return "#10b981"; 
  }, []);

  const getRankPosColor = useCallback((idx: number) => {
    if (idx === 0) return "#facc15"; 
    if (idx === 1) return "#60a5fa"; 
    return "#10b981"; 
  }, []);

  const filteredPoints = useMemo(() => {
    if (!searchQuery) return [];
    const query = searchQuery.toLowerCase();
    return ecoPoints.filter(p => 
      p.name.toLowerCase().includes(query) || 
      p.iso.toLowerCase().includes(query)
    ).slice(0, 10);
  }, [searchQuery, ecoPoints]);

  const topSustainability = useMemo(() => {
    return [...ecoPoints]
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
  }, [ecoPoints]);

  const recommendedRoutes = useMemo(() => {
    const origin = activeRouteOrigin || selectedPoint;
    if (!origin) return topSustainability;
    
    return [...ecoPoints]
      .filter(p => p.iso !== origin.iso)
      .map(p => {
        const d = Math.sqrt(Math.pow(p.lat - origin.lat, 2) + Math.pow(p.lon - origin.lon, 2));
        return { ...p, dist: d };
      })
      .sort((a, b) => {
        const scoreA = a.score * 0.8;
        const scoreB = b.score * 0.8;
        const distA = (a.dist || 0) * 1.2;
        const distB = (b.dist || 0) * 1.2;
        
        return (distA - scoreA) - (distB - scoreB);
      })
      .slice(0, 5);
  }, [activeRouteOrigin, selectedPoint, topSustainability, ecoPoints]);

  const displaySidebarList = useMemo(() => {
    return isRouteMode ? recommendedRoutes : topSustainability;
  }, [isRouteMode, recommendedRoutes, topSustainability]);

  const createCircleTexture = useCallback(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 64; canvas.height = 64;
    const context = canvas.getContext('2d');
    if (!context) return null;
    const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.2, 'rgba(255, 255, 255, 0.8)');
    gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.3)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    context.fillStyle = gradient;
    context.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(canvas);
  }, []);

  const drawEcoRoutes = useCallback((startPoint: EcoPoint, targets: EcoPoint[]) => {
    if (!routeGroupRef.current) return;
    const routesGroup = routeGroupRef.current;
    
    while(routesGroup.children.length > 0){ 
      const child = routesGroup.children[0];
      if (child instanceof THREE.Mesh || child instanceof THREE.Line) {
        child.geometry.dispose();
        if (Array.isArray(child.material)) {
          child.material.forEach(m => m.dispose());
        } else {
          child.material.dispose();
        }
      }
      routesGroup.remove(child); 
    }
    
    const radius = 85;
    const startVec = latLonToVector3(startPoint.lat, startPoint.lon, radius + 1.2);
    
    targets.forEach((target, idx) => {
      const endVec = latLonToVector3(target.lat, target.lon, radius + 1.2);
      const distance = startVec.distanceTo(endVec);
      const midPointDir = new THREE.Vector3().addVectors(startVec, endVec).normalize();
      const archHeightFactor = Math.min(75, distance * 0.55); 
      const archHeight = radius + 12 + archHeightFactor;
      const zenith = midPointDir.clone().multiplyScalar(archHeight);

      const controlRadialOffset = Math.min(55, distance * 0.45);
      const cp1 = startVec.clone().normalize().multiplyScalar(radius + 15 + controlRadialOffset).lerp(zenith, 0.5);
      const cp2 = endVec.clone().normalize().multiplyScalar(radius + 15 + controlRadialOffset).lerp(zenith, 0.5);
      
      const curve = new THREE.CubicBezierCurve3(startVec, cp1, cp2, endVec);
      const points = curve.getPoints(75); 
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      
      const routeHex = getRankPosColor(idx);
      const material = new THREE.LineBasicMaterial({ 
        color: new THREE.Color(routeHex), 
        transparent: true, 
        opacity: 0.9,
        linewidth: 3 
      });
      
      const line = new THREE.Line(geometry, material);
      routesGroup.add(line);
      
      const endDot = new THREE.Mesh(
        new THREE.SphereGeometry(1.8, 16, 16), 
        new THREE.MeshBasicMaterial({ color: material.color })
      );
      endDot.position.copy(endVec);
      routesGroup.add(endDot);
    });
  }, [latLonToVector3, getRankPosColor]);

  const focusOnCountry = useCallback((point: EcoPoint) => {
    if (!controlsRef.current) return;
    setIsRouteMode(false);
    setActiveRouteOrigin(null);
    setSelectedPoint(point);
    setSearchQuery("");
    const currentDistance = controlsRef.current.object.position.length();
    const pos = latLonToVector3(point.lat, point.lon, currentDistance);
    controlsRef.current.object.position.set(pos.x, pos.y, pos.z);
  }, [latLonToVector3]);

  const handleActivateRoute = () => {
    if (selectedPoint) {
      setIsRouteMode(true);
      setActiveRouteOrigin(selectedPoint); 
      setSelectedPoint(null); 
    }
  };

  useEffect(() => {
    if (isRouteMode && activeRouteOrigin) {
      drawEcoRoutes(activeRouteOrigin, recommendedRoutes);
    } else if (!isRouteMode && routeGroupRef.current) {
      while(routeGroupRef.current.children.length > 0){ routeGroupRef.current.remove(routeGroupRef.current.children[0]); }
    }
  }, [isRouteMode, activeRouteOrigin, recommendedRoutes, drawEcoRoutes]);

  useEffect(() => {
    if (!mountRef.current || ecoPoints.length === 0) return;
    const currentMount = mountRef.current;
    const width = currentMount.clientWidth;
    const height = currentMount.clientHeight;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 10000);
    const initialZ = width < 768 ? 420 : 320; 
    camera.position.set(0, 0, initialZ);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    currentMount.innerHTML = ''; 
    currentMount.appendChild(renderer.domElement);
    const circleTexture = createCircleTexture();
    
    const starsCount = 20000;
    const starsGeometry = new THREE.BufferGeometry();
    const starsPositions = new Float32Array(starsCount * 3);
    const starsColors = new Float32Array(starsCount * 3);
    for (let i = 0; i < starsCount; i++) {
      const radius = 1300 + Math.random() * 4500;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starsPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      starsPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      starsPositions[i * 3 + 2] = radius * Math.cos(phi);
      const rand = Math.random();
      if (rand > 0.98) { starsColors[i * 3] = 1.0; starsColors[i * 3 + 1] = 0.95; starsColors[i * 3 + 2] = 0.5; } 
      else { const b = 0.95 + Math.random() * 0.05; starsColors[i * 3] = b; starsColors[i * 3 + 1] = b; starsColors[i * 3 + 2] = b; }
    }
    starsGeometry.setAttribute('position', new THREE.BufferAttribute(starsPositions, 3));
    starsGeometry.setAttribute('color', new THREE.BufferAttribute(starsColors, 3));
    
    const starField = new THREE.Points(starsGeometry, new THREE.PointsMaterial({ size: 8.0, vertexColors: true, transparent: true, opacity: 1.0, map: circleTexture, depthWrite: false, sizeAttenuation: true }));
    scene.add(starField);
    starsRef.current = starField;

    scene.add(new THREE.AmbientLight(0xffffff, 0.4));
    const sunLight = new THREE.DirectionalLight(0xffffff, 1.2);
    sunLight.position.set(5, 3, 5);
    scene.add(sunLight);

    const world = new THREE.Group();
    scene.add(world);
    const routeGroup = new THREE.Group();
    world.add(routeGroup);
    routeGroupRef.current = routeGroup;

    const loader = new THREE.TextureLoader();
    const earthTexture = loader.load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg');
    const cloudTexture = loader.load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_clouds_1024.png');

    const globeRadius = 85; 
    const earthMesh = new THREE.Mesh(new THREE.SphereGeometry(globeRadius, 64, 64), new THREE.MeshPhongMaterial({ map: earthTexture, shininess: 25, specular: new THREE.Color(0x333333) }));
    world.add(earthMesh);

    const cloudMesh = new THREE.Mesh(new THREE.SphereGeometry(globeRadius + 0.8, 64, 64), new THREE.MeshPhongMaterial({ map: cloudTexture, transparent: true, opacity: 0.4, depthWrite: false }));
    world.add(cloudMesh);
    cloudsRef.current = cloudMesh;

    const markers = new THREE.Group();
    world.add(markers);

    ecoPoints.forEach((point) => {
      const pos = latLonToVector3(point.lat, point.lon, globeRadius + 1);
      const dotColor = getPointColor(point.score);
      const dot = new THREE.Mesh(new THREE.CircleGeometry(1.0, 32), new THREE.MeshBasicMaterial({ color: dotColor, side: THREE.DoubleSide }));
      dot.position.copy(pos);
      dot.lookAt(new THREE.Vector3(0,0,0));
      dot.userData = point;
      markers.add(dot);
      const ring = new THREE.Mesh(new THREE.RingGeometry(1.3, 1.7, 32), new THREE.MeshBasicMaterial({ color: dotColor, transparent: true, opacity: 0.4, side: THREE.DoubleSide }));
      ring.position.copy(pos);
      ring.lookAt(new THREE.Vector3(0,0,0));
      markers.add(ring);
    });

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; 
    controls.autoRotate = true; 
    controls.autoRotateSpeed = 0.3;
    controls.minDistance = 140; 
    controls.maxDistance = 600;
    controls.enablePan = window.innerWidth >= 768;
    controlsRef.current = controls;

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onPointerDown = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(markers.children);
      
      const marker = intersects.find((i) => i.object.userData?.iso);
      
      if (marker) focusOnCountry(marker.object.userData as EcoPoint);
    };

    const onMouseDown = (event: MouseEvent) => onPointerDown(event.clientX, event.clientY);
    const onTouchStart = (event: TouchEvent) => {
        if(event.touches.length > 0) {
            onPointerDown(event.touches[0].clientX, event.touches[0].clientY);
        }
    };

    renderer.domElement.addEventListener('mousedown', onMouseDown);
    renderer.domElement.addEventListener('touchstart', onTouchStart);

    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      controls.update();
      if (starsRef.current) starsRef.current.rotation.y += 0.00005;
      if (cloudsRef.current) cloudsRef.current.rotation.y += 0.00015;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
      camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
      camera.updateProjectionMatrix();
      if (controlsRef.current) {
        controlsRef.current.enablePan = window.innerWidth >= 768;
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('mousedown', onMouseDown);
      renderer.domElement.removeEventListener('touchstart', onTouchStart);
      cancelAnimationFrame(animationId);
      if (currentMount.contains(renderer.domElement)) currentMount.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, [ecoPoints, latLonToVector3, createCircleTexture, focusOnCountry, getPointColor]);

  const getRankIcon = (idx: number) => {
    if (idx === 0) return <Trophy size={16} />;
    if (idx === 1) return <Star size={16} />;
    return <Award size={16} />;
  };

  return (
    <div className="relative w-full h-screen bg-[#050609] overflow-hidden font-sans text-white selection:bg-emerald-500/30">
      <style dangerouslySetInnerHTML={{ __html: `
        html, body, #__next { margin: 0; padding: 0; background-color: #050609; overflow: hidden; }
        .glass-base { background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); }
        .glass-card-static { background: rgba(10, 11, 15, 0.85); border: 1px solid rgba(255, 255, 255, 0.08); }
        .rank-item { transition: background-color 0.15s ease; }
        .rank-item:hover { background: rgba(255, 255, 255, 0.08); }
        .btn-hover { transition: transform 0.2s ease, background-color 0.2s ease; }
        .btn-hover:hover { transform: translateY(-1px); background-color: rgba(255, 255, 255, 0.12); }
        .no-underline { text-decoration: none !important; }
        @keyframes shine-pulse {
          0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.4); transform: scale(1); }
          50% { box-shadow: 0 0 20px 10px rgba(16, 185, 129, 0); transform: scale(1.1); }
          100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); transform: scale(1); }
        }
        .animate-shine-pulse { animation: shine-pulse 2s infinite ease-in-out; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }

        /* ANIMACIONES AGREGADAS (Solo Load) */
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-down {
          animation: fadeInDown 0.8s ease-out forwards;
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-slide-in-right {
          animation: slideInRight 0.8s ease-out forwards;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 1.2s ease-out forwards;
        }

        /* FIX URGENTE MOBILE (LENTITUD EXTREMA) */
        @media (max-width: 768px) {
          @keyframes mobileSlowUp { 
            0% { opacity: 0; transform: translateY(20px); } 
            100% { opacity: 1; transform: translateY(0); } 
          }
          @keyframes mobileSlowDown { 
            0% { opacity: 0; transform: translateY(-15px); } 
            100% { opacity: 1; transform: translateY(0); } 
          }
          .animate-fade-in-down {
            opacity: 0;
            animation-name: mobileSlowDown !important;
            animation-duration: 2s !important;
            animation-timing-function: cubic-bezier(0.25, 1, 0.5, 1) !important;
            animation-fill-mode: both !important;
          }
          .animate-fade-in-up {
            opacity: 0;
            animation-name: mobileSlowUp !important;
            animation-duration: 2s !important;
            animation-timing-function: cubic-bezier(0.25, 1, 0.5, 1) !important;
            animation-fill-mode: both !important;
          }
          .animate-slide-in-right {
            opacity: 0;
            animation-name: mobileSlowUp !important;
            animation-duration: 2.5s !important;
            animation-timing-function: ease-out !important;
            animation-fill-mode: both !important;
          }
          .animate-fade-in {
            opacity: 0;
            animation-duration: 1.5s !important;
            animation-fill-mode: both !important;
          }
        }
      `}} />

      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} filteredPoints={filteredPoints} focusOnCountry={focusOnCountry} />

      {/* POSICIÓN MÓVIL: top-28 (Ajustado) */}
      <div className="absolute top-28 md:top-24 lg:top-32 left-0 w-full px-[30px] z-30 pointer-events-none flex flex-col md:flex-row justify-between items-start gap-6 text-white">
        {/* LEFT SECTION (Animado Up) */}
        <div className="flex flex-col gap-4 md:gap-8 w-full md:w-[400px]">
          <div className="space-y-3 md:space-y-4 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="flex w-full justify-between items-center md:w-auto md:justify-start md:gap-3 pointer-events-auto">
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-[11px] font-bold uppercase tracking-[0.1em] text-emerald-400 cursor-default hover:bg-white/10 transition-all duration-500 hover:-translate-y-0.5">
                 <Leaf size={14} /> The Earthly Analytics
               </div>
               <button 
                 onClick={() => setShowInfoModal(true)} 
                 className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 btn-hover pointer-events-auto animate-shine-pulse shadow-emerald-500/20"
               >
                 <Info size={18} />
               </button>
              </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-medium tracking-tighter leading-[1.05] pointer-events-auto text-white">
              Eco Travel <br /> <span className="text-white/40 italic font-light hover:text-emerald-400 transition-colors duration-500 cursor-default lowercase">interactive globe</span>
            </h1>
          </div>

          <div className="flex items-center gap-4 pointer-events-auto bg-white/[0.03] border border-white/10 p-1.5 rounded-full w-fit mx-auto md:mx-0 mt-2 md:mt-0 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <button onClick={() => setIsRouteMode(false)} className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-200 ${!isRouteMode ? 'bg-emerald-500 text-white shadow-lg' : 'text-white/40 hover:text-white'}`}>Analysis</button>
            <button onClick={() => setIsRouteMode(true)} className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-200 ${isRouteMode ? 'bg-emerald-500 text-white shadow-lg' : 'text-white/40 hover:text-white'}`}>Eco-Routes</button>
          </div>

          {/* DESKTOP ONLY: Sustainability Tiers Card */}
          <div className="hidden md:flex pointer-events-auto glass-card-static p-6 md:p-8 rounded-[40px] shadow-2xl flex-col border-white/10 mt-2 h-auto md:h-[370px] justify-between opacity-0 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
              <div className="flex items-center gap-4 mb-2 shrink-0">
                <div className="w-11 h-11 rounded-2xl bg-white/[0.03] flex items-center justify-center border border-white/10 shadow-inner">
                  <Layers className="text-emerald-400" size={24} />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-white/90">Sustainability</h3>
                  <p className="text-[10px] text-white/30 uppercase tracking-widest mt-1 font-medium">Performance Tiers</p>
                </div>
              </div>

              <div className="flex flex-col gap-3 flex-1 justify-center py-1">
                <div className="rank-item flex items-center gap-5 p-4 rounded-[25px] bg-white/[0.01] border border-white/5 cursor-default group/tier">
                  <div className="w-10 h-10 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center transition-all duration-300 group-hover/tier:bg-yellow-500/20 shrink-0">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#facc15] shadow-[0_0_12px_#facc15]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-yellow-400 group-hover/tier:text-white transition-colors">High Tier</p>
                      <span className="text-[11px] font-black text-yellow-400/50">76% - 100%</span>
                    </div>
                  </div>
                </div>

                <div className="rank-item flex items-center gap-5 p-4 rounded-[25px] bg-white/[0.01] border border-white/5 cursor-default group/tier">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center transition-all duration-300 group-hover/tier:bg-blue-500/20 shrink-0">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#60a5fa] shadow-[0_0_12px_#60a5fa]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-blue-400 group-hover/tier:text-white transition-colors">Mid Tier</p>
                      <span className="text-[11px] font-black text-blue-400/50">46% - 75%</span>
                    </div>
                  </div>
                </div>

                <div className="rank-item flex items-center gap-5 p-4 rounded-[25px] bg-white/[0.01] border border-white/5 cursor-default group/tier">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center transition-all duration-300 group-hover/tier:bg-emerald-500/20 shrink-0">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#10b981] shadow-[0_0_12px_#10b981]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-emerald-400 group-hover/tier:text-white transition-colors">Low Tier</p>
                      <span className="text-[11px] font-black text-emerald-400/50">0% - 45%</span>
                    </div>
                  </div>
                </div>
              </div>
          </div>
        </div>

        {/* DESKTOP ONLY: Right Sidebar (Top 5) */}
        <div className="hidden lg:flex flex-col gap-4 w-[380px] pointer-events-auto opacity-0 animate-slide-in-right" style={{ animationDelay: '0.6s' }}>
          <div className="glass-card-static p-8 md:p-10 rounded-[45px] relative overflow-hidden h-fit flex flex-col shadow-2xl border-white/10">
            <div className="flex items-center gap-4 mb-8 shrink-0">
              <div className={`w-12 h-12 rounded-2xl bg-white/[0.03] flex items-center justify-center border border-white/10 shadow-inner`}>
                {isRouteMode ? <Compass className="text-blue-400" size={26} /> : <Trophy className="text-yellow-400" size={26} />}
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-white/90">{isRouteMode ? 'Nearby Eco Routes' : 'Global Leaders'}</h3>
                <p className="text-[10px] text-white/30 uppercase tracking-widest mt-1 font-medium text-white">
                  {isRouteMode ? `Top 5 near ${activeRouteOrigin?.name || selectedPoint?.name}` : 'Top 5 Sustainability'}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              {displaySidebarList.map((p, idx) => {
                const posColor = getRankPosColor(idx);
                const rankIcon = getRankIcon(idx);
                
                return (
                  <button key={p.id} onClick={() => focusOnCountry(p)} className="rank-item flex items-center gap-5 p-4.5 rounded-[25px] bg-white/[0.02] border border-white/5 group/item">
                    <div 
                      className="w-11 h-11 rounded-xl border flex items-center justify-center transition-colors"
                      style={{ 
                        backgroundColor: `${posColor}1A`, 
                        borderColor: `${posColor}33` 
                      }}
                    >
                      <span className="text-base font-black" style={{ color: posColor }}>0{idx + 1}</span>
                    </div>
                    
                    <div className="flex-1 text-left">
                      <p className="text-sm font-bold tracking-tight text-white/80 group-hover/item:text-white transition-colors duration-150 uppercase text-white">{p.name}</p>
                      <div className="h-1.5 bg-white/5 rounded-full mt-3 overflow-hidden w-full">
                        <div 
                          className="h-full transition-all duration-500" 
                          style={{ width: `${p.score}%`, backgroundColor: posColor }} 
                        />
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-end gap-1.5 min-w-[50px]">
                      <div style={{ color: posColor }}>{rankIcon}</div>
                      <span className="text-xs font-bold tracking-tighter" style={{ color: posColor }}>{p.score}%</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* GLOBE CONTAINER */}
      <div ref={mountRef} className="absolute left-0 w-full transition-all duration-500 ease-in-out top-[20vh] h-[80vh] md:top-0 md:h-full cursor-grab active:cursor-grabbing opacity-0 animate-fade-in" style={{ animationDelay: '0.2s' }} />

      {/* MOBILE ONLY: Bottom Overview Sheet (Darker Background) */}
      {!selectedPoint && (
        <div 
            className={`md:hidden fixed inset-x-0 bottom-0 z-[90] glass-card-static !bg-[#050609]/95 rounded-t-[30px] shadow-[0_-10px_40px_rgba(0,0,0,0.6)] border-b-0 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                isSheetExpanded ? 'h-[60vh]' : 'h-[85px]'
            } opacity-0 animate-fade-in-up`} style={{ animationDelay: '0.8s' }}
        >
           <button 
                onClick={() => setIsSheetExpanded(!isSheetExpanded)}
                className="w-full flex flex-col items-center justify-center pt-6 pb-4 active:opacity-70 transition-opacity"
           >
             <div className="w-12 h-1.5 rounded-full bg-white/20 mb-5" />
             <div className="flex items-center gap-2 text-emerald-400">
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">
                    {isSheetExpanded ? 'Close Analytics' : 'Explore Data'}
                </span>
                <ChevronUp 
                    size={16} 
                    className={`transition-transform duration-500 ${isSheetExpanded ? 'rotate-180' : 'rotate-0'}`}
                />
             </div>
           </button>

           <div className={`px-6 pb-10 overflow-y-auto h-full transition-opacity duration-300 delay-100 ${isSheetExpanded ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
             
             <div className="mb-8 pt-2">
                <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-white/80 mb-4 flex items-center gap-2">
                  <Layers size={14} className="text-emerald-400"/> Performance Tiers
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-yellow-500/10 border border-yellow-500/20 p-2 rounded-xl text-center">
                    <div className="w-2 h-2 rounded-full bg-[#facc15] mx-auto mb-1 shadow-[0_0_8px_#facc15]" />
                    <span className="text-xs font-bold text-yellow-400 block">High</span>
                    <span className="text-[10px] text-yellow-400/60">76-100%</span>
                  </div>
                  <div className="bg-blue-500/10 border border-blue-500/20 p-2 rounded-xl text-center">
                    <div className="w-2 h-2 rounded-full bg-[#60a5fa] mx-auto mb-1 shadow-[0_0_8px_#60a5fa]" />
                    <span className="text-xs font-bold text-blue-400 block">Mid</span>
                    <span className="text-[10px] text-blue-400/60">46-75%</span>
                  </div>
                  <div className="bg-emerald-500/10 border border-emerald-500/20 p-2 rounded-xl text-center">
                    <div className="w-2 h-2 rounded-full bg-[#10b981] mx-auto mb-1 shadow-[0_0_8px_#10b981]" />
                    <span className="text-xs font-bold text-emerald-400 block">Low</span>
                    <span className="text-[10px] text-emerald-400/60">0-45%</span>
                  </div>
                </div>
             </div>

             <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-white/80 mb-4 flex items-center gap-2">
                  {isRouteMode ? <Compass size={14} className="text-blue-400"/> : <Trophy size={14} className="text-yellow-400"/>}
                  {isRouteMode ? 'Nearby Routes' : 'Global Leaders'}
                </h3>
                <div className="flex flex-col gap-3 pb-12">
                  {displaySidebarList.map((p, idx) => {
                      const posColor = getRankPosColor(idx);
                      return (
                        <button key={p.id} onClick={() => focusOnCountry(p)} className="flex items-center gap-3 p-3 rounded-[20px] bg-white/[0.03] border border-white/5 active:bg-white/[0.08] transition-colors">
                          <div className="w-8 h-8 rounded-lg border flex items-center justify-center font-black text-xs" style={{ backgroundColor: `${posColor}1A`, borderColor: `${posColor}33`, color: posColor }}>
                            0{idx + 1}
                          </div>
                          <div className="flex-1 text-left">
                            <p className="text-xs font-bold text-white uppercase">{p.name}</p>
                             <div className="h-1 bg-white/5 rounded-full mt-1.5 overflow-hidden w-full">
                              <div className="h-full" style={{ width: `${p.score}%`, backgroundColor: posColor }} />
                             </div>
                          </div>
                           <span className="text-xs font-black" style={{ color: posColor }}>{p.score}%</span>
                        </button>
                      );
                  })}
                </div>
             </div>
           </div>
        </div>
      )}

      {/* Country Details Modal */}
      {selectedPoint && (
        <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-0 md:p-6 bg-black/60 transition-opacity duration-300">
          <div className="w-full md:w-[95%] max-w-4xl !bg-[#050609] md:!bg-[rgba(10,11,15,0.85)] glass-card-static p-5 md:p-12 rounded-t-[30px] md:rounded-[50px] shadow-[0_30px_100px_rgba(0,0,0,0.8)] overflow-y-auto max-h-[85dvh] md:max-h-[90vh] animate-in slide-in-from-bottom-full duration-300">
            <div className="flex justify-between items-start mb-6 md:mb-10">
              <div className="flex gap-4 md:gap-8 items-center">
                <div className={`w-14 h-14 md:w-20 md:h-20 rounded-[20px] md:rounded-[28px] flex items-center justify-center border shrink-0`} style={{ backgroundColor: `${getPointColor(selectedPoint.score)}1A`, borderColor: `${getPointColor(selectedPoint.score)}33` }}>
                  <span className="text-xl md:text-3xl font-bold text-white/90 uppercase tracking-tighter text-white">{selectedPoint.iso}</span>
                </div>
                <div>
                  <h2 className="text-2xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-none mb-2 md:mb-4 uppercase text-white">{selectedPoint.name}</h2>
                  <div className="flex flex-wrap gap-2 md:gap-3">
                      <div className="px-3 py-1.5 md:px-5 md:py-2 rounded-full text-[9px] md:text-[10px] font-black uppercase tracking-[0.15em] border text-white" style={{ color: getPointColor(selectedPoint.score), borderColor: `${getPointColor(selectedPoint.score)}4D`, backgroundColor: `${getPointColor(selectedPoint.score)}1A` }}>Score: {selectedPoint.score}%</div>
                      <div className="px-3 py-1.5 md:px-5 md:py-2 bg-white/5 border border-white/10 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-[0.15em] text-white/40">Global Rank #{ecoPoints.findIndex(p => p.iso === selectedPoint.iso) + 1}</div>
                  </div>
                </div>
              </div>
              <button onClick={() => setSelectedPoint(null)} className="p-3 bg-white/5 rounded-full text-white/30 hover:text-red-400 hover:bg-red-500/10 border border-white/10 btn-hover shrink-0"><X size={20} /></button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4 mb-6 md:mb-10">
              <MetricBox icon={Wind} label="CO2 Emissions" value={selectedPoint.co2} color="text-blue-400" />
              <MetricBox icon={Zap} label="Renewables" value={selectedPoint.renewables} color="text-yellow-400" />
              <MetricBox icon={Trees} label="Forest Cover" value={selectedPoint.forest} color="text-emerald-400" />
              <MetricBox icon={Compass} label="Air Quality" value={selectedPoint.pollution} color="text-rose-400" />
              <MetricBox icon={Heart} label="Life Expectancy" value={selectedPoint.life} color="text-pink-400" />
              <MetricBox icon={TrendingUp} label="GDP (PPP)" value={selectedPoint.gdp} color="text-cyan-400" />
              <MetricBox icon={Scale} label="Gini Index" value={selectedPoint.gini} color="text-orange-400" />
              <MetricBox icon={Building2} label="Governance" value={selectedPoint.governance} color="text-indigo-400" />
              <MetricBox icon={Droplets} label="Water Access" value={selectedPoint.water} color="text-blue-500" />
              <MetricBox icon={Activity} label="EPI Index" value={selectedPoint.epi} color="text-teal-400" />
            </div>

            <div className="flex flex-col lg:flex-row gap-6 md:gap-8 items-stretch lg:items-center pt-6 md:pt-10 border-t border-white/10">
              <div className="flex-1 flex gap-4 md:gap-6 items-center">
                <div className="shrink-0 w-12 h-12 md:w-16 md:h-16 bg-white/[0.03] rounded-2xl flex items-center justify-center border border-white/10"><Award className="text-emerald-400" size={30} /></div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400/60 mb-2">Sustainable Insight</p>
                  <p className="text-white/60 text-xs md:text-sm font-light leading-relaxed tracking-wide max-w-xl text-white">&quot;{selectedPoint.trivia}&quot;</p>
                </div>
              </div>
              <button onClick={handleActivateRoute} className={`px-6 py-4 md:px-8 md:py-4.5 border rounded-[24px] font-black text-[10px] tracking-[0.15em] uppercase btn-hover flex items-center gap-3 justify-center ${isRouteMode ? 'bg-emerald-500 border-emerald-400 text-white shadow-lg' : 'bg-white/5 border-white/10 text-white/50 hover:text-white'}`}>
                <Navigation size={18} /> Activate Routes
              </button>
            </div>
          </div>
        </div>
      )}

      {showInfoModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-6 bg-black/70 transition-opacity duration-300 backdrop-blur-sm">
          <div className="glass-card-static max-w-xl w-full rounded-[40px] shadow-2xl relative border-white/10 overflow-hidden flex flex-col max-h-[85dvh] md:max-h-none">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-[80px] -mr-32 -mt-32" />
            
            <button onClick={() => setShowInfoModal(false)} className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors z-10"><X size={24} /></button>
            
            <div className="p-6 md:p-10 overflow-y-auto max-h-[75vh] scrollbar-hide">
              <div className="w-16 h-16 rounded-[24px] bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 mb-8 relative">
                 <GlobeIcon className="text-emerald-400" size={32} />
              </div>
              
              <h3 className="text-3xl md:text-4xl font-bold tracking-tighter mb-8 uppercase tracking-widest text-white">The Eco Travel Globe</h3>
              
              <div className="space-y-8 text-white/70 font-normal leading-relaxed text-sm md:text-base">
                <section>
                  <p className="mb-4 text-white/90 font-medium">Eco Travel Globe is a real-time environmental intelligence platform designed for regenerative exploration. It integrates data from every corner of the planet to prioritize destinations where tourism fosters conservation.</p>
                </section>

                <section className="space-y-6">
                  <h4 className="text-emerald-400 font-black text-xs uppercase tracking-[0.2em] border-b border-white/10 pb-2">Understanding the Country Metrics</h4>
                  
                  <div className="grid gap-6">
                    <div>
                      <span className="text-white font-bold block mb-1">CO2 Emissions</span>
                      <p className="text-xs text-white/50 leading-relaxed">Measures annual metric tons per capita. Lower emissions indicate cleaner energy infrastructures and efficient transport systems.</p>
                    </div>
                    <div>
                      <span className="text-white font-bold block mb-1">Renewables</span>
                      <p className="text-xs text-white/50 leading-relaxed">Percentage of total energy consumption derived from clean sources like wind, solar, and hydro power.</p>
                    </div>
                    <div>
                      <span className="text-white font-bold block mb-1">Forest Cover</span>
                      <p className="text-xs text-white/50 leading-relaxed">The percentage of land area covered by forests, critical for biodiversity and carbon sequestration.</p>
                    </div>
                    <div>
                      <span className="text-white font-bold block mb-1">Air Quality</span>
                      <p className="text-xs text-white/50 leading-relaxed">Pollution levels based on particle concentration (PM2.5), indicating the safety and purity of the environment.</p>
                    </div>
                    <div>
                      <span className="text-white font-bold block mb-1">Environmental Performance Index (EPI)</span>
                      <p className="text-xs text-white/50 leading-relaxed">A summary score that ranks how well countries protect ecosystems and human health through policy.</p>
                    </div>
                    <div>
                      <span className="text-white font-bold block mb-1">Gini Index & Governance</span>
                      <p className="text-xs text-white/50 leading-relaxed">Socio-economic indicators measuring income equality and the quality of public services/policies.</p>
                    </div>
                  </div>
                </section>

                <section className="bg-white/5 p-6 rounded-[30px] border border-white/10">
                  <h4 className="text-blue-400 font-bold text-xs uppercase tracking-widest mb-3 flex items-center gap-2"><Navigation size={14}/> Regional Eco-Routes</h4>
                  <p className="text-xs text-white/50 leading-relaxed">Our regional logic suggests the top 5 most sustainable destinations near your selection. It calculates paths that balance geographical proximity with environmental performance, encouraging lower-impact regional travel.</p>
                </section>

                <section className="pt-4">
                  <h4 className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">Sustainability Formula</h4>
                  <div className="bg-black/40 p-5 rounded-2xl font-mono text-[10px] md:text-xs text-yellow-400/80 border border-yellow-400/10">
                    Eco Score = (CO2 reduction x 0.3) + (Renewables x 0.3) + (Forest Cover x 0.2) + (Air Quality x 0.2)
                  </div>
                </section>
              </div>
            </div>

            <div className="p-6 md:p-10 pt-0">
              <button 
                onClick={() => setShowInfoModal(false)} 
                className="w-full py-3.5 md:py-5 bg-emerald-500 text-white font-black uppercase text-xs tracking-[0.2em] rounded-[20px] hover:bg-emerald-400 hover:scale-[1.02] hover:shadow-[0_10px_40px_rgba(16,185,129,0.4)] transition-all duration-300 active:scale-95 text-white"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MetricBox({ icon: Icon, label, value, color }: MetricBoxProps) {
  return (
    <div className="bg-white/[0.03] p-3 md:p-6 rounded-[20px] md:rounded-[28px] border border-white/5 text-center transform translateZ(0)">
      <div className={`mb-2 md:mb-3.5 flex justify-center ${color}`}><Icon size={24} className="w-5 h-5 md:w-6 md:h-6" /></div>
      <p className="text-[8px] md:text-[9px] text-white/30 uppercase font-black tracking-[0.15em] mb-1 md:mb-2 leading-none text-white">{label}</p>
      <div className="text-sm md:text-base md:text-lg font-bold text-white/90 truncate w-full tracking-tight text-white">{value}</div>
    </div>
  );
}