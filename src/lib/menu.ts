import { Activity, BarChart3, Bot, LayoutGrid, MessageSquare, Plus, Settings, ShieldCheck, type LucideIcon } from "lucide-react";
export const MENU: { t: string | null; itens: { href: string; label: string; icon: LucideIcon }[] }[] = [
  { t: null, itens: [{ href: "/painel", label: "Visão geral", icon: LayoutGrid }, { href: "/painel/bots", label: "Bots", icon: Bot }, { href: "/painel/novo", label: "Novo bot", icon: Plus }] },
  { t: "Acompanhar", itens: [{ href: "/painel/estado", label: "Vigia", icon: Activity }, { href: "/painel/numeros", label: "Números", icon: BarChart3 }, { href: "/painel/mensagens", label: "Mensagens", icon: MessageSquare }] },
  { t: "Sistema", itens: [{ href: "/painel/seguranca", label: "Segurança", icon: ShieldCheck }, { href: "/painel/ajustes", label: "Ajustes", icon: Settings }] },
];
