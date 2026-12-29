import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./globals.css";
import { Progresso } from "@/components/ui/progresso";
import { URL_SITE } from "@/lib/marca";
import Abertura from "@/components/abertura";
const D = "Bots de Telegram feitos por Estevam Souza para restaurante, estudo, ar-condicionado e servidor. Veja o que cada um faz, os comandos e se está no ar agora.";
export const metadata: Metadata = {
  metadataBase: new URL(URL_SITE), title: { default: "Plantão: bots de Telegram e o estado de cada um", template: "%s | Plantão" }, description: D, applicationName: "Plantão",
  authors: [{ name: "Estevam Souza", url: "https://www.estevamsouza.com.br" }], keywords: ["bot de Telegram", "bots do Telegram", "automação por mensagem", "estado dos bots", "bot para restaurante"], alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "Plantão", locale: "pt_BR", title: "Plantão: bots de Telegram", description: D, url: "/", images: [{ url: "/brand/og.png", width: 1200, height: 630, alt: "Plantão, bots de Telegram" }] }, twitter: { card: "summary_large_image", images: ["/brand/og.png"] },
};
export const viewport: Viewport = { themeColor: "#0F0F0F", width: "device-width", initialScale: 1 };
export default function Raiz({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR"><body><Abertura /><a className="pular" href="#conteudo">Pular para o conteúdo</a><Suspense><Progresso /></Suspense>{children}</body></html>;
}
