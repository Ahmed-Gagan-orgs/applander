import { Inter, DM_Sans, Space_Grotesk, Poppins, Raleway, Montserrat, Playfair_Display, Outfit, Sora, Plus_Jakarta_Sans, Manrope, Geist, Geist_Mono } from 'next/font/google';
type FontWithVariable = { className: string; style: { fontFamily: string }; variable?: string };

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans', display: 'swap' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk', display: 'swap' });
const poppins = Poppins({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'], variable: '--font-poppins', display: 'swap' });
const raleway = Raleway({ subsets: ['latin'], variable: '--font-raleway', display: 'swap' });
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat', display: 'swap' });
const playfairDisplay = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit', display: 'swap' });
const sora = Sora({ subsets: ['latin'], variable: '--font-sora', display: 'swap' });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' });
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' });
const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' });

const fontMap: Record<string, FontWithVariable> = {
  'Inter': inter,
  'DM Sans': dmSans,
  'Space Grotesk': spaceGrotesk,
  'Poppins': poppins,
  'Raleway': raleway,
  'Montserrat': montserrat,
  'Playfair Display': playfairDisplay,
  'Outfit': outfit,
  'Sora': sora,
  'Plus Jakarta Sans': plusJakarta,
  'Manrope': manrope,
  'Geist': geist,
  'Geist Mono': geistMono,
};

export function resolveFont(name: string): FontWithVariable {
  return fontMap[name] ?? inter;
}

export function getFontVariables(headingName: string, bodyName: string): string {
  const heading = resolveFont(headingName);
  const body = resolveFont(bodyName);
  const classes = [heading.variable, body.variable].filter(Boolean);
  return classes.join(' ');
}

export { inter as defaultFont };
