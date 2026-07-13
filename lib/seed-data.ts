import cpuImage from "@/app/assets/img/cpu.jpg";
import gpuImage from "@/app/assets/img/gpu.jpg";
import laptopImage from "@/app/assets/img/laptop.jpg";
import motherboardImage from "@/app/assets/img/motherboard.jpg";
import mouseKeyboardImage from "@/app/assets/img/mouse_keyboard.jpg";
import pcCasingImage from "@/app/assets/img/pc_casing.jpg";
import psuImage from "@/app/assets/img/psu.jpg";
import ramImage from "@/app/assets/img/ram.jpg";
import storageImage from "@/app/assets/img/storage.jpg";
import type { Product, StoreLocation } from "@/lib/types";

export const products: Product[] = [
  {
    id: "cpu-ryzen",
    name: "Performance CPU",
    slug: "performance-cpu",
    category: "Processors",
    description: "High-clock desktop processors for gaming, editing, and office builds.",
    price: "From Rp 2.450.000",
    badge: "Best Seller",
    image: cpuImage,
    specs: ["Up to 16 cores", "AM5 and LGA options", "Thermal paste included"],
  },
  {
    id: "gpu-series",
    name: "Graphics Cards",
    slug: "graphics-cards",
    category: "Graphics",
    description: "Creator and gaming GPUs with verified thermals and warranty support.",
    price: "From Rp 4.900.000",
    badge: "New Stock",
    image: gpuImage,
    specs: ["Ray tracing ready", "8GB to 24GB VRAM", "Burn-in tested"],
  },
  {
    id: "ram-kit",
    name: "Memory Kits",
    slug: "memory-kits",
    category: "Memory",
    description: "DDR4 and DDR5 kits tuned for stable daily performance.",
    price: "From Rp 685.000",
    badge: "Upgrade Pick",
    image: ramImage,
    specs: ["16GB to 64GB", "XMP and EXPO", "Lifetime warranty options"],
  },
  {
    id: "storage-nvme",
    name: "NVMe Storage",
    slug: "nvme-storage",
    category: "Storage",
    description: "Fast SSDs for boot drives, game libraries, and workstation scratch disks.",
    price: "From Rp 720.000",
    badge: "Fast Move",
    image: storageImage,
    specs: ["PCIe 3.0 to 5.0", "500GB to 4TB", "Health checked"],
  },
  {
    id: "motherboard",
    name: "Motherboards",
    slug: "motherboards",
    category: "Boards",
    description: "Reliable boards for compact office PCs through high-airflow gaming rigs.",
    price: "From Rp 1.350.000",
    badge: "Core Part",
    image: motherboardImage,
    specs: ["mATX and ATX", "Wi-Fi options", "BIOS update support"],
  },
  {
    id: "laptop",
    name: "Laptops",
    slug: "laptops",
    category: "Systems",
    description: "Ready-to-use laptops for students, business teams, and mobile creators.",
    price: "From Rp 6.300.000",
    badge: "Ready Unit",
    image: laptopImage,
    specs: ["Setup included", "RAM upgradeable", "Official warranty"],
  },
  {
    id: "psu",
    name: "Power Supplies",
    slug: "power-supplies",
    category: "Power",
    description: "Efficient PSUs matched to your GPU, case airflow, and upgrade path.",
    price: "From Rp 780.000",
    badge: "Protected",
    image: psuImage,
    specs: ["80 Plus options", "Modular cables", "Load planning"],
  },
  {
    id: "case",
    name: "PC Cases",
    slug: "pc-cases",
    category: "Chassis",
    description: "Airflow-focused cases with practical cable room and clean front I/O.",
    price: "From Rp 650.000",
    badge: "Build Ready",
    image: pcCasingImage,
    specs: ["Mesh panels", "ARGB variants", "GPU clearance checked"],
  },
  {
    id: "peripherals",
    name: "Peripherals",
    slug: "peripherals",
    category: "Accessories",
    description: "Keyboard and mouse sets for counters, offices, and gaming desks.",
    price: "From Rp 190.000",
    badge: "Daily Gear",
    image: mouseKeyboardImage,
    specs: ["Wired and wireless", "Office bundles", "Gaming switches"],
  },
];

export const locations: StoreLocation[] = [
  {
    id: "locust-central",
    name: "Locust Store Central",
    address: "Jl. Hardware Raya No. 18, Jakarta Pusat",
    city: "Jakarta",
    phone: "+62 21 7788 4010",
    hours: "Mon-Sat, 09:00-20:00",
    mapUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=106.815%2C-6.215%2C106.855%2C-6.175&layer=mapnik&marker=-6.195%2C106.835",
  },
  {
    id: "locust-service",
    name: "Locust Service Desk",
    address: "Jl. Upgrade Komputer No. 7, Tangerang Selatan",
    city: "Tangerang Selatan",
    phone: "+62 21 6600 1299",
    hours: "Mon-Sun, 10:00-18:00",
    mapUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=106.705%2C-6.335%2C106.745%2C-6.295&layer=mapnik&marker=-6.315%2C106.725",
  },
];
