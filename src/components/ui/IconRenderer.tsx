import {
  Smartphone, Star, Shield, Zap, Heart, Bell, Clock, Camera, ChartBar,
  Globe, Lock, Palette, Settings, Share2, Sparkles, Target, Trophy,
  Users, Wifi, Download, Eye, FileText, Flame, Gift, Headphones,
  Image, Layers, Layout, Mail, Map, MessageCircle, Mic, Moon, Music,
  PenTool, Percent, RefreshCw, Search, Send, Sun, Tag, TrendingUp,
  Upload, Volume2, Wand2, Battery, BookOpen, Calendar, Check, Cloud,
  type LucideIcon, type LucideProps,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  smartphone: Smartphone,
  star: Star,
  shield: Shield,
  zap: Zap,
  heart: Heart,
  bell: Bell,
  clock: Clock,
  camera: Camera,
  'chart-bar': ChartBar,
  globe: Globe,
  lock: Lock,
  palette: Palette,
  settings: Settings,
  share: Share2,
  sparkles: Sparkles,
  target: Target,
  trophy: Trophy,
  users: Users,
  wifi: Wifi,
  download: Download,
  eye: Eye,
  file: FileText,
  flame: Flame,
  gift: Gift,
  headphones: Headphones,
  image: Image,
  layers: Layers,
  layout: Layout,
  mail: Mail,
  map: Map,
  message: MessageCircle,
  mic: Mic,
  moon: Moon,
  music: Music,
  pen: PenTool,
  percent: Percent,
  refresh: RefreshCw,
  search: Search,
  send: Send,
  sun: Sun,
  tag: Tag,
  trending: TrendingUp,
  upload: Upload,
  volume: Volume2,
  wand: Wand2,
  battery: Battery,
  book: BookOpen,
  calendar: Calendar,
  check: Check,
  cloud: Cloud,
};

interface IconRendererProps extends LucideProps {
  name: string;
}

export function IconRenderer({ name, ...props }: IconRendererProps) {
  const Icon = iconMap[name] ?? Sparkles;
  return <Icon {...props} />;
}
