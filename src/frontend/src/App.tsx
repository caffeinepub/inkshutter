import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  Award,
  BadgeDollarSign,
  ChevronRight,
  Clock,
  Facebook,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Minus,
  Phone,
  Plus,
  Printer,
  Truck,
  Twitter,
  X,
  Youtube,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ProjectType } from "./backend";
import { useSubmitQuote } from "./hooks/useQueries";

const socialLinks = [
  { Icon: Facebook, href: "#", label: "Facebook" },
  { Icon: Instagram, href: "#", label: "Instagram" },
  { Icon: Twitter, href: "#", label: "Twitter" },
  { Icon: Youtube, href: "#", label: "Youtube" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Catalog", href: "#catalog" },
    { label: "Shop", href: "#wallpaper-shop" },
    { label: "Pricing", href: "#pricing" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-shadow duration-300 bg-white ${
        scrolled ? "shadow-md" : "shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a
            href="#home"
            className="flex items-center gap-2"
            data-ocid="nav.link"
          >
            <div className="w-9 h-9 rounded-md bg-brand-orange flex items-center justify-center">
              <Printer className="w-5 h-5 text-white" />
            </div>
            <span className="font-extrabold text-lg tracking-tight">
              <span className="text-brand-orange">Ink</span>
              <span className="text-foreground">shutter</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-foreground/70 hover:text-brand-orange transition-colors uppercase tracking-wide"
                data-ocid="nav.link"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a href="#quote" className="hidden lg:block">
            <Button
              className="bg-brand-orange hover:bg-brand-orange-dark text-white font-bold uppercase tracking-wide px-5"
              data-ocid="nav.primary_button"
            >
              Request a Quote
            </Button>
          </a>

          <button
            type="button"
            className="lg:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden border-t bg-white px-4 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold uppercase tracking-wide text-foreground/70 hover:text-brand-orange transition-colors"
              onClick={() => setIsOpen(false)}
              data-ocid="nav.link"
            >
              {link.label}
            </a>
          ))}
          <Button
            className="w-full bg-brand-orange hover:bg-brand-orange-dark text-white font-bold uppercase"
            onClick={() => {
              setIsOpen(false);
              document
                .getElementById("quote")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            data-ocid="nav.primary_button"
          >
            Request a Quote
          </Button>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="pt-16 min-h-screen flex flex-col lg:flex-row"
      data-ocid="hero.section"
    >
      <div
        className="bg-navy flex-1 flex items-center relative overflow-hidden order-2 lg:order-1"
        style={{ minHeight: "50vh" }}
      >
        <div
          className="absolute -top-20 -left-20 w-64 h-64 rounded-full opacity-10"
          style={{ background: "oklch(var(--brand-orange))" }}
        />
        <div
          className="absolute -bottom-16 -right-8 w-48 h-48 rounded-full opacity-10"
          style={{ background: "oklch(var(--brand-orange))" }}
        />

        <div className="relative z-10 px-8 sm:px-12 lg:px-16 py-16 max-w-xl">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
            Premium Quality Printing
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white uppercase leading-tight tracking-tight mb-6">
            PREMIUM
            <br />
            <span className="text-brand-orange">PRINTING</span>
            <br />
            SOLUTIONS
          </h1>
          <p className="text-white/70 text-base sm:text-lg leading-relaxed mb-8">
            High-quality flex printing, sunboard signage, and custom wallpaper
            solutions for businesses of all sizes. Fast turnaround, competitive
            pricing, door delivery.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#services">
              <Button
                className="bg-brand-orange hover:bg-brand-orange-dark text-white font-bold uppercase tracking-wide px-7 py-5 text-base"
                data-ocid="hero.primary_button"
              >
                Explore Services
                <ChevronRight className="ml-1 w-4 h-4" />
              </Button>
            </a>
            <a href="#quote">
              <Button
                variant="outline"
                className="border-white/40 text-white bg-transparent hover:bg-white/10 font-semibold uppercase tracking-wide px-7 py-5 text-base"
                data-ocid="hero.secondary_button"
              >
                Get Free Quote
              </Button>
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-8">
            {[
              { value: "500+", label: "Happy Clients" },
              { value: "10K+", label: "Projects Done" },
              { value: "48hr", label: "Avg. Delivery" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-extrabold text-brand-orange">
                  {s.value}
                </div>
                <div className="text-xs text-white/60 uppercase tracking-wider mt-0.5">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="hidden lg:block absolute right-0 top-0 bottom-0 w-20"
          style={{
            background:
              "linear-gradient(to bottom right, transparent 50%, oklch(var(--brand-orange)) 50%)",
            zIndex: 20,
          }}
        />
      </div>

      <div
        className="relative flex-none w-full lg:w-[45%] order-1 lg:order-2"
        style={{ minHeight: "40vh" }}
      >
        <img
          src="/assets/generated/hero-printshop.dim_900x700.jpg"
          alt="Professional print shop with colorful banners and printing rolls"
          className="w-full h-full object-cover"
          style={{ minHeight: "40vh" }}
        />
        <div className="absolute inset-0 bg-navy/20" />
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      title: "Flex Printing",
      desc: "Large-format outdoor banners, hoardings, and advertising flex boards. Weather-resistant, vibrant colors, ideal for outdoor visibility.",
      price: "From \u20b915/sqft",
      gradient:
        "linear-gradient(135deg, #1a6fcf 0%, #0ea5e9 50%, #38bdf8 100%)",
      icon: "\ud83d\udda8\ufe0f",
      features: ["Outdoor Banners", "Hoardings", "Advertising Boards"],
    },
    {
      title: "Sunboard Printing",
      desc: "Rigid sunboard panels for indoor and outdoor signage, shop displays, and directional boards. Durable PVC foam base.",
      price: "From \u20b925/sqft",
      gradient:
        "linear-gradient(135deg, #16a34a 0%, #22c55e 50%, #86efac 100%)",
      icon: "\ud83e\ude9f",
      features: ["Shop Signage", "Indoor Displays", "Direction Boards"],
    },
    {
      title: "Wallpaper Printing",
      desc: "Custom wallpapers and murals for homes, offices, hotels, and commercial spaces. Self-adhesive and paste-the-wall options.",
      price: "From \u20b935/sqft",
      gradient:
        "linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #d8b4fe 100%)",
      icon: "\ud83c\udfa8",
      features: ["Custom Murals", "Office Wallpapers", "Hotel D\u00e9cor"],
    },
  ];

  return (
    <section
      id="services"
      className="py-20 bg-white"
      data-ocid="services.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-brand-orange text-xs font-bold uppercase tracking-widest mb-2">
            What We Offer
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-foreground">
            OUR CORE SERVICES
          </h2>
          <div className="mt-3 mx-auto w-16 h-1 bg-brand-orange rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((svc, i) => (
            <div
              key={svc.title}
              className="rounded-xl border border-border shadow-card overflow-hidden hover:shadow-lg transition-shadow duration-300 group"
              data-ocid={`services.item.${i + 1}`}
            >
              <div
                className="h-44 flex items-center justify-center text-6xl relative overflow-hidden"
                style={{ background: svc.gradient }}
              >
                <span className="drop-shadow-lg">{svc.icon}</span>
                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors" />
              </div>

              <div className="p-6">
                <h3 className="text-base font-extrabold uppercase tracking-wide text-foreground mb-2">
                  {svc.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {svc.desc}
                </p>
                <ul className="flex flex-wrap gap-2 mb-4">
                  {svc.features.map((f) => (
                    <li
                      key={f}
                      className="bg-muted text-muted-foreground text-xs font-semibold px-2.5 py-1 rounded-full"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between">
                  <span className="text-brand-orange font-extrabold text-sm">
                    {svc.price}
                  </span>
                  <a href="#quote">
                    <Button
                      size="sm"
                      className="bg-brand-orange hover:bg-brand-orange-dark text-white text-xs font-bold uppercase"
                      data-ocid={`services.button.${i + 1}`}
                    >
                      Get Quote
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CatalogSection() {
  const items = [
    {
      label: "Outdoor Banners",
      gradient: "linear-gradient(135deg, #f97316, #fb923c)",
      icon: "\ud83c\udff3\ufe0f",
    },
    {
      label: "Indoor Signage",
      gradient: "linear-gradient(135deg, #0284c7, #38bdf8)",
      icon: "\ud83e\udea7",
    },
    {
      label: "Vehicle Wraps",
      gradient: "linear-gradient(135deg, #15803d, #4ade80)",
      icon: "\ud83d\ude90",
    },
    {
      label: "Wall Murals",
      gradient: "linear-gradient(135deg, #7c3aed, #c084fc)",
      icon: "\ud83d\uddbc\ufe0f",
    },
    {
      label: "Event Displays",
      gradient: "linear-gradient(135deg, #dc2626, #f87171)",
      icon: "\ud83c\udfaa",
    },
  ];

  return (
    <section
      id="catalog"
      className="py-20 bg-[#F5F6F8]"
      data-ocid="catalog.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-brand-orange text-xs font-bold uppercase tracking-widest mb-2">
            Browse Our Range
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-foreground">
            FEATURED SERVICE CATALOG
          </h2>
          <div className="mt-3 mx-auto w-16 h-1 bg-brand-orange rounded-full" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {items.map((item, i) => (
            <a
              key={item.label}
              href="#quote"
              className="group rounded-xl overflow-hidden border border-border bg-white shadow-xs hover:shadow-card transition-shadow cursor-pointer"
              data-ocid={`catalog.item.${i + 1}`}
            >
              <div
                className="h-32 flex items-center justify-center text-5xl"
                style={{ background: item.gradient }}
              >
                <span className="drop-shadow-md">{item.icon}</span>
              </div>
              <div className="p-3 text-center">
                <span className="text-xs font-bold uppercase tracking-wide text-foreground group-hover:text-brand-orange transition-colors">
                  {item.label}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUsSection() {
  const features = [
    {
      icon: <Clock className="w-7 h-7" />,
      title: "Fast Turnaround",
      desc: "Most orders ready within 24\u201348 hours",
    },
    {
      icon: <Award className="w-7 h-7" />,
      title: "High Quality Print",
      desc: "UV-resistant inks, vibrant and sharp output",
    },
    {
      icon: <BadgeDollarSign className="w-7 h-7" />,
      title: "Affordable Pricing",
      desc: "Competitive rates with no hidden charges",
    },
    {
      icon: <Truck className="w-7 h-7" />,
      title: "Door Delivery",
      desc: "Pan-India shipping directly to your location",
    },
  ];

  return (
    <section id="pricing" className="py-16 bg-navy" data-ocid="whyus.section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="flex flex-col items-center text-center p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              data-ocid={`whyus.item.${i + 1}`}
            >
              <div className="w-14 h-14 rounded-full bg-brand-orange/20 flex items-center justify-center text-brand-orange mb-4">
                {f.icon}
              </div>
              <h3 className="text-white font-bold uppercase tracking-wide text-sm mb-2">
                {f.title}
              </h3>
              <p className="text-white/60 text-xs leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  const works = [
    {
      label: "Hotel Lobby Mural",
      gradient:
        "linear-gradient(135deg, #f97316 0%, #ef4444 50%, #ec4899 100%)",
    },
    {
      label: "Retail Shop Banner",
      gradient:
        "linear-gradient(135deg, #0ea5e9 0%, #6366f1 50%, #a855f7 100%)",
    },
    {
      label: "Office Wallpaper",
      gradient:
        "linear-gradient(135deg, #16a34a 0%, #0d9488 50%, #0891b2 100%)",
    },
    {
      label: "Event Backdrop",
      gradient:
        "linear-gradient(135deg, #d97706 0%, #ca8a04 50%, #65a30d 100%)",
    },
  ];

  return (
    <section id="about" className="py-20 bg-white" data-ocid="gallery.section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-brand-orange text-xs font-bold uppercase tracking-widest mb-2">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-foreground">
            WORK WITH INKSHUTTER
          </h2>
          <div className="mt-3 mx-auto w-16 h-1 bg-brand-orange rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {works.map((w, i) => (
            <div
              key={w.label}
              className="rounded-2xl overflow-hidden shadow-card group cursor-pointer"
              data-ocid={`gallery.item.${i + 1}`}
            >
              <div
                className="h-52 flex items-end justify-start p-4 relative overflow-hidden transition-transform duration-300 group-hover:scale-[1.02]"
                style={{ background: w.gradient }}
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <span className="relative z-10 text-white font-bold text-sm uppercase tracking-wide drop-shadow-md">
                  {w.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const wallpapers = [
  {
    id: 1,
    name: "Tropical Forest",
    gradient: "linear-gradient(135deg,#16a34a,#4ade80)",
    icon: "🌿",
  },
  {
    id: 2,
    name: "Abstract Waves",
    gradient: "linear-gradient(135deg,#0ea5e9,#6366f1)",
    icon: "🌊",
  },
  {
    id: 3,
    name: "Marble Texture",
    gradient: "linear-gradient(135deg,#e5e7eb,#9ca3af)",
    icon: "🪨",
  },
  {
    id: 4,
    name: "Geometric Noir",
    gradient: "linear-gradient(135deg,#1f2937,#4b5563)",
    icon: "◼",
  },
  {
    id: 5,
    name: "Floral Bloom",
    gradient: "linear-gradient(135deg,#f472b6,#fb923c)",
    icon: "🌸",
  },
  {
    id: 6,
    name: "Brick Wall",
    gradient: "linear-gradient(135deg,#b45309,#d97706)",
    icon: "🧱",
  },
  {
    id: 7,
    name: "Galaxy Dust",
    gradient: "linear-gradient(135deg,#4c1d95,#7c3aed)",
    icon: "✨",
  },
  {
    id: 8,
    name: "Wood Grain",
    gradient: "linear-gradient(135deg,#92400e,#ca8a04)",
    icon: "🪵",
  },
];

type Wallpaper = (typeof wallpapers)[0];
type MaterialType = "Matte" | "Glossy" | "Fabric";
type RoomType = "Bedroom" | "Office" | "Hotel" | "Living Room" | "Retail";
type SizeType = "4x8 ft" | "8x10 ft" | "10x12 ft" | "Custom";

const sqftMap: Record<SizeType, number> = {
  "4x8 ft": 32,
  "8x10 ft": 80,
  "10x12 ft": 120,
  Custom: 0,
};

const materialMultiplier: Record<MaterialType, number> = {
  Matte: 1.0,
  Glossy: 1.2,
  Fabric: 1.5,
};

function WallpaperShopSection() {
  const [selectedWallpaper, setSelectedWallpaper] = useState<Wallpaper | null>(
    null,
  );
  const [dialogOpen, setDialogOpen] = useState(false);
  const [size, setSize] = useState<SizeType>("4x8 ft");
  const [customSqft, setCustomSqft] = useState(50);
  const [material, setMaterial] = useState<MaterialType>("Matte");
  const [quantity, setQuantity] = useState(1);
  const [roomType, setRoomType] = useState<RoomType>("Bedroom");

  const openDialog = (wp: Wallpaper) => {
    setSelectedWallpaper(wp);
    setSize("4x8 ft");
    setMaterial("Matte");
    setQuantity(1);
    setRoomType("Bedroom");
    setDialogOpen(true);
  };

  const effectiveSqft = size === "Custom" ? customSqft : sqftMap[size];
  const total = 35 * effectiveSqft * materialMultiplier[material] * quantity;

  const handlePlaceOrder = () => {
    setDialogOpen(false);
    document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="wallpaper-shop"
      className="py-20 bg-[#F5F6F8]"
      data-ocid="wallpaper.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-brand-orange text-xs font-bold uppercase tracking-widest mb-2">
            Browse &amp; Customize
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-foreground">
            SHOP WALLPAPERS
          </h2>
          <div className="mt-3 mx-auto w-16 h-1 bg-brand-orange rounded-full" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {wallpapers.map((wp, i) => (
            <div
              key={wp.id}
              className="rounded-xl overflow-hidden border border-border bg-white shadow-xs hover:shadow-card transition-shadow group"
              data-ocid={`wallpaper.item.${i + 1}`}
            >
              <div
                className="h-40 flex flex-col items-center justify-center gap-2 relative"
                style={{ background: wp.gradient }}
              >
                <span className="text-4xl drop-shadow-md">{wp.icon}</span>
                <span className="text-white font-bold text-xs uppercase tracking-wide drop-shadow-sm px-2 text-center">
                  {wp.name}
                </span>
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
              </div>
              <div className="p-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white font-bold uppercase text-xs tracking-wide transition-colors"
                  onClick={() => openDialog(wp)}
                  data-ocid={`wallpaper.button.${i + 1}`}
                >
                  Customize &amp; Order
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md w-full" data-ocid="wallpaper.dialog">
          <DialogHeader>
            <DialogTitle className="text-base font-extrabold uppercase tracking-wide">
              Customize Your Wallpaper
            </DialogTitle>
          </DialogHeader>

          {selectedWallpaper && (
            <div className="space-y-5">
              {/* Preview strip */}
              <div
                className="h-16 rounded-lg flex items-center justify-center gap-3"
                style={{ background: selectedWallpaper.gradient }}
              >
                <span className="text-2xl">{selectedWallpaper.icon}</span>
                <span className="text-white font-bold uppercase tracking-wide text-sm">
                  {selectedWallpaper.name}
                </span>
              </div>

              {/* Size */}
              <div>
                <Label className="text-xs font-bold uppercase tracking-wide mb-2 block">
                  Size
                </Label>
                <div className="flex flex-wrap gap-2">
                  {(
                    ["4x8 ft", "8x10 ft", "10x12 ft", "Custom"] as SizeType[]
                  ).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase border transition-colors ${
                        size === s
                          ? "bg-brand-orange border-brand-orange text-white"
                          : "border-border text-foreground/70 hover:border-brand-orange hover:text-brand-orange"
                      }`}
                      data-ocid="wallpaper.toggle"
                    >
                      {s}
                    </button>
                  ))}
                </div>
                {size === "Custom" && (
                  <div className="mt-3">
                    <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
                      Custom Area (sqft)
                    </Label>
                    <Input
                      type="number"
                      min={1}
                      value={customSqft}
                      onChange={(e) =>
                        setCustomSqft(Math.max(1, Number(e.target.value)))
                      }
                      className="w-32"
                      data-ocid="wallpaper.input"
                    />
                  </div>
                )}
              </div>

              {/* Material */}
              <div>
                <Label className="text-xs font-bold uppercase tracking-wide mb-2 block">
                  Material
                </Label>
                <div className="flex gap-2">
                  {(["Matte", "Glossy", "Fabric"] as MaterialType[]).map(
                    (m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMaterial(m)}
                        className={`flex-1 py-2 rounded-lg text-xs font-bold uppercase border transition-colors ${
                          material === m
                            ? "bg-brand-orange border-brand-orange text-white"
                            : "border-border text-foreground/70 hover:border-brand-orange hover:text-brand-orange"
                        }`}
                        data-ocid="wallpaper.toggle"
                      >
                        {m}
                      </button>
                    ),
                  )}
                </div>
              </div>

              {/* Room Type */}
              <div>
                <Label className="text-xs font-bold uppercase tracking-wide mb-2 block">
                  Room Type
                </Label>
                <Select
                  value={roomType}
                  onValueChange={(v) => setRoomType(v as RoomType)}
                >
                  <SelectTrigger data-ocid="wallpaper.select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(
                      [
                        "Bedroom",
                        "Office",
                        "Hotel",
                        "Living Room",
                        "Retail",
                      ] as RoomType[]
                    ).map((r) => (
                      <SelectItem key={r} value={r}>
                        {r}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Quantity */}
              <div>
                <Label className="text-xs font-bold uppercase tracking-wide mb-2 block">
                  Quantity
                </Label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:border-brand-orange hover:text-brand-orange transition-colors"
                    data-ocid="wallpaper.button"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center font-bold text-base">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                    className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:border-brand-orange hover:text-brand-orange transition-colors"
                    data-ocid="wallpaper.button"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Price */}
              <div className="bg-muted rounded-xl p-4 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  Total Price
                </span>
                <span className="text-2xl font-extrabold text-brand-orange">
                  ₹{total.toLocaleString("en-IN")}
                </span>
              </div>

              <Button
                className="w-full bg-brand-orange hover:bg-brand-orange-dark text-white font-bold uppercase tracking-wide py-5"
                onClick={handlePlaceOrder}
                data-ocid="wallpaper.primary_button"
              >
                Place Order
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function QuoteSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: "",
    message: "",
  });
  const { mutate, isPending, isSuccess } = useSubmitQuote();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.projectType) {
      toast.error("Please fill in all required fields.");
      return;
    }
    mutate(
      {
        name: form.name,
        email: form.email,
        projectType: form.projectType as ProjectType,
        message: form.message,
      },
      {
        onSuccess: () => {
          toast.success("Quote request sent! We'll contact you shortly.");
          setForm({ name: "", email: "", projectType: "", message: "" });
        },
        onError: () => {
          toast.error("Failed to send request. Please try again.");
        },
      },
    );
  };

  const contactItems = [
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Phone",
      value: "+91 98765 43210",
    },
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      value: "info@inkshutter.com",
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: "Address",
      value: "123 Print Market, Mumbai 400001",
    },
  ];

  const pricingItems = [
    { type: "Flex", price: "\u20b915/sqft" },
    { type: "Sunboard", price: "\u20b925/sqft" },
    { type: "Wallpaper", price: "\u20b935/sqft" },
  ];

  return (
    <section id="quote" className="py-20 bg-navy" data-ocid="quote.section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-brand-orange text-xs font-bold uppercase tracking-widest mb-2">
            Free Consultation
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
            GET A FREE QUOTE
          </h2>
          <div className="mt-3 mx-auto w-16 h-1 bg-brand-orange rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="text-white">
            <p className="text-white/70 text-base leading-relaxed mb-8">
              Tell us about your project and we&apos;ll get back to you with a
              detailed quote within 2 business hours. No obligations, completely
              free.
            </p>

            <div className="space-y-5">
              {contactItems.map((c) => (
                <div key={c.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-orange/20 flex items-center justify-center text-brand-orange flex-shrink-0">
                    {c.icon}
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wide text-white/50 mb-0.5">
                      {c.label}
                    </div>
                    <div className="text-white font-semibold text-sm">
                      {c.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 p-5 rounded-xl bg-white/5 border border-white/10">
              <div className="text-xs font-bold uppercase tracking-widest text-brand-orange mb-3">
                TRANSPARENT PRICING
              </div>
              <div className="grid grid-cols-3 gap-3">
                {pricingItems.map((p) => (
                  <div key={p.type} className="text-center">
                    <div className="text-brand-orange font-extrabold text-lg">
                      {p.price}
                    </div>
                    <div className="text-white/60 text-xs uppercase tracking-wide">
                      {p.type}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            className="bg-white rounded-2xl p-7 shadow-xl"
            data-ocid="quote.modal"
          >
            {isSuccess ? (
              <div
                className="text-center py-10"
                data-ocid="quote.success_state"
              >
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Quote Sent!
                </h3>
                <p className="text-muted-foreground text-sm">
                  We&apos;ll get back to you within 2 business hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <Label
                    htmlFor="name"
                    className="text-sm font-bold uppercase tracking-wide"
                  >
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, name: e.target.value }))
                    }
                    className="mt-1.5"
                    required
                    data-ocid="quote.input"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="email"
                    className="text-sm font-bold uppercase tracking-wide"
                  >
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, email: e.target.value }))
                    }
                    className="mt-1.5"
                    required
                    data-ocid="quote.input"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="projectType"
                    className="text-sm font-bold uppercase tracking-wide"
                  >
                    Project Type *
                  </Label>
                  <Select
                    value={form.projectType}
                    onValueChange={(v) =>
                      setForm((p) => ({ ...p, projectType: v }))
                    }
                  >
                    <SelectTrigger className="mt-1.5" data-ocid="quote.select">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={ProjectType.flex}>
                        Flex Printing
                      </SelectItem>
                      <SelectItem value={ProjectType.sunboard}>
                        Sunboard Printing
                      </SelectItem>
                      <SelectItem value={ProjectType.wallpaper}>
                        Wallpaper Printing
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label
                    htmlFor="message"
                    className="text-sm font-bold uppercase tracking-wide"
                  >
                    Message / Requirements
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Describe your project: size, quantity, deadline..."
                    value={form.message}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, message: e.target.value }))
                    }
                    className="mt-1.5 min-h-[100px] resize-none"
                    data-ocid="quote.textarea"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isPending}
                  className="w-full bg-brand-orange hover:bg-brand-orange-dark text-white font-bold uppercase tracking-wide py-5 text-base"
                  data-ocid="quote.submit_button"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 w-4 h-4 animate-spin" />{" "}
                      Sending...
                    </>
                  ) : (
                    "SEND REQUEST"
                  )}
                </Button>
                {isPending && (
                  <div
                    className="text-center text-xs text-muted-foreground"
                    data-ocid="quote.loading_state"
                  >
                    Submitting your request...
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="bg-charcoal text-white" data-ocid="footer.section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-md bg-brand-orange flex items-center justify-center">
                <Printer className="w-4 h-4 text-white" />
              </div>
              <span className="font-extrabold text-base">
                <span className="text-brand-orange">Ink</span>shutter
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              Your trusted partner for professional printing services across
              India.
            </p>
            <div className="flex gap-3 mt-5">
              {socialLinks.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-brand-orange flex items-center justify-center transition-colors"
                  data-ocid="footer.link"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/50 mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                "Home",
                "Services",
                "Catalog",
                "Pricing",
                "About Us",
                "Contact",
              ].map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase().replace(/ /g, "-")}`}
                    className="text-sm text-white/70 hover:text-brand-orange transition-colors"
                    data-ocid="footer.link"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/50 mb-5">
              Services
            </h4>
            <ul className="space-y-2.5">
              {[
                "Flex Printing",
                "Sunboard Printing",
                "Wallpaper Printing",
                "Outdoor Banners",
                "Vehicle Wraps",
                "Event Displays",
              ].map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-sm text-white/70 hover:text-brand-orange transition-colors"
                    data-ocid="footer.link"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/50 mb-5">
              Contact Info
            </h4>
            <div className="space-y-3">
              <div className="flex gap-2 text-sm text-white/70">
                <Phone className="w-4 h-4 text-brand-orange flex-shrink-0 mt-0.5" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex gap-2 text-sm text-white/70">
                <Mail className="w-4 h-4 text-brand-orange flex-shrink-0 mt-0.5" />
                <span>info@inkshutter.com</span>
              </div>
              <div className="flex gap-2 text-sm text-white/70">
                <MapPin className="w-4 h-4 text-brand-orange flex-shrink-0 mt-0.5" />
                <span>123 Print Market, Mumbai 400001</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <span>\u00a9 {year} INKSHUTTER. All rights reserved.</span>
          <span>
            Built with \u2764\ufe0f using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noreferrer"
              className="text-brand-orange hover:underline"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Toaster position="top-right" />
      <Navbar />
      <main>
        <Hero />
        <ServicesSection />
        <CatalogSection />
        <WhyUsSection />
        <GallerySection />
        <WallpaperShopSection />
        <QuoteSection />
      </main>
      <Footer />
    </>
  );
}
