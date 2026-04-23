import svgPaths from "./svg-ia40d9ebe1";
import imgHeroSection from "./4213ef17ce2c9456c64f8464aee25bfe84828a0c.png";

function Container1() {
  return (
    <div className="h-[12px] relative shrink-0 w-[14.625px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.625 12">
        <g id="Container">
          <path d={svgPaths.p14de5000} fill="var(--fill-0, #1B1C1A)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold h-[15px] justify-center leading-[0] relative shrink-0 text-[#1b1c1a] text-[10px] tracking-[2px] uppercase w-[125.69px]">
        <p className="leading-[15px]">AETERNA HERITAGE</p>
      </div>
    </div>
  );
}

function OverlayOverlayBlur() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(228,226,223,0.3)] content-stretch flex gap-[8px] items-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Overlay+OverlayBlur">
      <Container1 />
      <Container2 />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[672px] pr-[60.12px] relative shrink-0" data-name="Container">
      <OverlayOverlayBlur />
      <div className="flex flex-col font-['Noto_Serif:Display_Regular',sans-serif] font-normal h-[180px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[36px] tracking-[-0.9px] w-[265.88px]" style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}>
        <p className="leading-[45px] mb-0">Tu vida es una</p>
        <p className="leading-[45px] mb-0">historia</p>
        <p className="font-['Noto_Serif:Bold',sans-serif] font-bold leading-[45px] mb-0" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          que merece ser
        </p>
        <p className="font-['Noto_Serif:Bold',sans-serif] font-bold leading-[45px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          preservada.
        </p>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <div className="h-[574px] relative shrink-0 w-full" data-name="Hero Section">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute h-full left-[-23.59%] max-w-none top-0 w-[147.18%]" src={imgHeroSection} />
        </div>
        <div className="absolute bg-gradient-to-b from-[rgba(24,37,62,0.4)] inset-0 to-[#fbf9f6]" />
      </div>
      <div className="flex flex-row items-end size-full">
        <div className="content-stretch flex items-end pb-[48px] px-[32px] relative size-full">
          <Container />
        </div>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Light',sans-serif] font-light justify-center leading-[0] relative shrink-0 text-[#615e57] text-[18px] w-full">
        <p className="mb-0">
          <span className="leading-[29.25px]">{`Bienvenido a tu `}</span>
          <span className="font-['Noto_Serif:Display_Regular',sans-serif] font-normal leading-[29.25px] text-[#18253e]" style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}>
            Santuario Digital
          </span>
          <span className="leading-[29.25px]">. Un</span>
        </p>
        <p className="leading-[29.25px] mb-0">espacio privado diseñado para capturar</p>
        <p className="leading-[29.25px] mb-0">la esencia de tu recorrido: tus</p>
        <p className="leading-[29.25px] mb-0">reflexiones más íntimas, tus</p>
        <p className="leading-[29.25px] mb-0">confesiones más profundas y tus</p>
        <p className="leading-[29.25px]">recuerdos más preciados.</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#45474d] text-[16px] w-full">
        <p className="leading-[26px] mb-0">Almacenadas de forma segura y protegidas</p>
        <p className="leading-[26px] mb-0">por los custodios que elijas, estas cápsulas</p>
        <p className="leading-[26px] mb-0">de legado solo se compartirán cuando el</p>
        <p className="leading-[26px] mb-0">momento sea el adecuado, asegurando que</p>
        <p className="leading-[26px] mb-0">tu voz siga siendo una guía para los que</p>
        <p className="leading-[26px]">amás.</p>
      </div>
    </div>
  );
}

function EditorialIntro() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Editorial Intro">
      <Container4 />
      <Container5 />
    </div>
  );
}

function Container7() {
  return (
    <div className="h-[20px] relative shrink-0 w-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
        <g id="Container">
          <path d={svgPaths.p2e0f2ff0} fill="var(--fill-0, #332200)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Container">
      <div className="absolute bg-[#e9c176] blur-[20px] left-[-12px] opacity-40 rounded-[9999px] size-[48px] top-[-12px]" data-name="Background+Blur" />
      <Container7 />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Noto_Serif:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[14px] w-[122.08px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        <p className="leading-[20px]">Sagrado y Seguro</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal h-[36px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[12px] w-[175.93px]">
        <p className="leading-[18px] mb-0">Cifrado de grado militar para tus</p>
        <p className="leading-[18px]">narrativas más personales.</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[175.93px]" data-name="Container">
      <Heading />
      <Container9 />
    </div>
  );
}

function PeaceOfMindPulseIndicator() {
  return (
    <div className="bg-[#f5f3f0] relative rounded-[24px] shrink-0 w-full" data-name="Peace of Mind Pulse Indicator">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[24px] items-center p-[24px] relative size-full">
          <Container6 />
          <Container8 />
        </div>
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Noto_Serif:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#18253e] text-[16px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        <p className="leading-[24px]">La Biblioteca del Ser</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#45474d] text-[12px] w-full">
        <p className="leading-[19.5px] mb-0">Catalogá tus hitos en un formato editorial</p>
        <p className="leading-[19.5px]">atemporal.</p>
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#e4e2df] col-1 justify-self-stretch relative rounded-[24px] row-1 self-start shrink-0" data-name="Background">
      <div className="content-stretch flex flex-col gap-[12px] items-start p-[24px] relative size-full">
        <div className="h-[19.5px] relative shrink-0 w-[22px]" data-name="Icon">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 19.5">
            <path d={svgPaths.p1382b180} fill="var(--fill-0, #18253E)" id="Icon" />
          </svg>
        </div>
        <Heading1 />
        <Container10 />
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Noto_Serif:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#18253e] text-[16px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        <p className="leading-[24px]">Cápsulas Temporales</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#45474d] text-[12px] w-full">
        <p className="leading-[19.5px] mb-0">Designá fechas específicas o condiciones para</p>
        <p className="leading-[19.5px]">que tus mensajes se abran.</p>
      </div>
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#e4e2df] col-1 justify-self-stretch relative rounded-[24px] row-2 self-start shrink-0" data-name="Background">
      <div className="content-stretch flex flex-col gap-[12px] items-start p-[24px] relative size-full">
        <div className="relative shrink-0 size-[20px]" data-name="Icon">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <path d={svgPaths.p643d217} fill="var(--fill-0, #18253E)" id="Icon" />
          </svg>
        </div>
        <Heading2 />
        <Container11 />
      </div>
    </div>
  );
}

function BentoStyleFeaturesSubtle() {
  return (
    <div className="gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[__159px_159px] relative shrink-0 w-full" data-name="Bento Style Features (Subtle)">
      <Background />
      <Background1 />
    </div>
  );
}

function Container12() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Container">
          <path d={svgPaths.p1a406200} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex gap-[12px] items-center justify-center py-[20px] relative rounded-[24px] shrink-0 w-full" style={{ backgroundImage: "linear-gradient(168.893deg, rgb(24, 37, 62) 0%, rgb(46, 59, 85) 100%)" }} data-name="Button">
      <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[24px] shadow-[0px_10px_15px_-3px_rgba(24,37,62,0.1),0px_4px_6px_-4px_rgba(24,37,62,0.1)]" data-name="Button:shadow" />
      <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold h-[24px] justify-center leading-[0] relative shrink-0 text-[16px] text-center text-white tracking-[0.4px] w-[141.33px]">
        <p className="leading-[24px]">Empezá tu legado</p>
      </div>
      <Container12 />
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex items-start justify-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[14px] text-center tracking-[0.7px] w-[53px]">
        <p className="[text-decoration-skip-ink:none] decoration-[#e9c176] decoration-solid leading-[20px] underline">Ingresá</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Button">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[14px] text-center tracking-[0.7px] w-[163px]">
        <p className="leading-[20px]">{`¿Ya tenés una cuenta? `}</p>
      </div>
      <Container14 />
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex items-start justify-center pt-[8px] relative shrink-0 w-full" data-name="Container">
      <Button1 />
    </div>
  );
}

function MainCtaArea() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start pt-[32px] relative shrink-0 w-full" data-name="Main CTA Area">
      <Button />
      <Container13 />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col gap-[48px] items-start max-w-[576px] relative shrink-0 w-full" data-name="Container">
      <EditorialIntro />
      <PeaceOfMindPulseIndicator />
      <BentoStyleFeaturesSubtle />
      <MainCtaArea />
    </div>
  );
}

function SectionContentCanvas() {
  return (
    <div className="absolute bg-[#fbf9f6] content-stretch flex flex-col items-start left-0 pb-[180.5px] pt-[47.125px] px-[32px] right-0 rounded-tl-[40px] rounded-tr-[40px] top-[-32px]" data-name="Section - Content Canvas">
      <Container3 />
    </div>
  );
}

function SectionContentCanvasMargin() {
  return (
    <div className="h-[1274px] relative shrink-0 w-full" data-name="Section - Content Canvas:margin">
      <SectionContentCanvas />
    </div>
  );
}

function MainTopAppBarSuppressedForOnboardingTransactionalJourney() {
  return (
    <div className="content-stretch flex flex-col items-start min-h-[1848px] relative shrink-0 w-full" data-name="Main - TopAppBar suppressed for Onboarding/Transactional journey">
      <HeroSection />
      <SectionContentCanvasMargin />
    </div>
  );
}

function FooterDecoration() {
  return (
    <div className="bg-[#fbf9f6] content-stretch flex flex-col items-center opacity-30 pb-[48px] relative shrink-0 w-full" data-name="Footer Decoration">
      <div className="flex flex-col font-['Noto_Serif:Display_Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[14px] text-center w-[330.67px]" style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}>
        <p className="leading-[20px]">Est. MMXXIV • Para quien cuenta historias eternas</p>
      </div>
    </div>
  );
}

export default function OnboardingArg() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(251, 249, 246) 0%, rgb(251, 249, 246) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="Onboarding (Arg)">
      <MainTopAppBarSuppressedForOnboardingTransactionalJourney />
      <FooterDecoration />
    </div>
  );
}