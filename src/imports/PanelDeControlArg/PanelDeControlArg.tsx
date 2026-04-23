import svgPaths from "./svg-ephj5krai4";
import imgCartaAntigua from "./512a3be34014cd4f7201e55c9d6b7dbd01fdf572.png";
import imgPlayaAlAtardecer from "./59e490a09451da716f091cc87a11ef991e98516a.png";

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 1">
      <div className="flex flex-col font-['Noto_Serif:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#18253e] text-[48px] tracking-[-1.2px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        <p className="leading-[48px]">Tu Legado</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#615e57] text-[18px] w-full">
        <p className="leading-[29.25px] mb-0">{`"Lo que hoy guardás en silencio, mañana`}</p>
        <p className="leading-[29.25px]">{`será la voz que guíe a quienes amás."`}</p>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <div className="content-stretch flex flex-col gap-[15.125px] items-start max-w-[672px] relative shrink-0 w-full" data-name="Hero Section">
      <Heading />
      <Container />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Paragraph">
      <div className="flex flex-col font-['Noto_Serif:Regular',sans-serif] font-normal h-[32px] justify-center leading-[0] relative shrink-0 text-[24px] text-white w-[132.27px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        <p className="leading-[32px]">Guardianes</p>
      </div>
      <div className="h-[20px] relative shrink-0 w-[16px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
          <path d={svgPaths.p2e0f2ff0} fill="var(--fill-0, white)" id="Icon" />
        </svg>
      </div>
    </div>
  );
}

function Margin() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[24px] relative shrink-0 w-full" data-name="Margin">
      <Paragraph />
    </div>
  );
}

function Overlay() {
  return (
    <div className="bg-[rgba(251,249,246,0.2)] content-stretch flex items-center justify-center pb-[12.5px] pt-[11.5px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Overlay">
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[16px] justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white w-[17.28px]">
        <p className="leading-[16px]">EM</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[14px] text-white w-[97.02px]">
        <p className="leading-[20px]">Elena Martínez</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] relative shrink-0 text-[#98a5c4] text-[12px] w-[114.56px]">
        <p className="leading-[16px]">Confirmada · Familiar</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[114.56px]" data-name="Container">
      <Container4 />
      <Container5 />
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <Overlay />
      <Container3 />
    </div>
  );
}

function Overlay1() {
  return (
    <div className="bg-[rgba(251,249,246,0.2)] content-stretch flex items-center justify-center pb-[12.5px] pt-[11.5px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Overlay">
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[16px] justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white w-[13.67px]">
        <p className="leading-[16px]">JP</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[14px] text-white w-[88.05px]">
        <p className="leading-[20px]">Julián Peralta</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] relative shrink-0 text-[#98a5c4] text-[12px] w-[117.14px]">
        <p className="leading-[16px]">Confirmado · Albacea</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[117.14px]" data-name="Container">
      <Container8 />
      <Container9 />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <Overlay1 />
      <Container7 />
    </div>
  );
}

function Container11() {
  return (
    <div className="relative shrink-0 size-[8.167px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.16667 8.16667">
        <g id="Container">
          <path d={svgPaths.p10ad69c0} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Border() {
  return (
    <div className="content-stretch flex items-center justify-center p-px relative rounded-[9999px] shrink-0 size-[40px]" data-name="Border">
      <div aria-hidden="true" className="absolute border border-[#98a5c4] border-dashed inset-0 pointer-events-none rounded-[9999px]" />
      <Container11 />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] relative shrink-0 text-[14px] text-white w-[142.14px]">
        <p className="leading-[20px]">Invitar tercer guardián</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex gap-[16px] items-center opacity-50 relative shrink-0 w-full" data-name="Container">
      <Border />
      <Container12 />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Container">
      <Container2 />
      <Container6 />
      <Container10 />
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#fbf9f6] content-stretch flex flex-col items-center justify-center py-[12px] relative rounded-[12px] shrink-0 w-full" data-name="Button">
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[14px] text-center w-[125.94px]">
        <p className="leading-[20px]">Gestionar accesos</p>
      </div>
    </div>
  );
}

function ButtonMargin() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[32px] relative shrink-0 w-full" data-name="Button:margin">
      <Button />
    </div>
  );
}

function GuardianesStatus() {
  return (
    <div className="bg-[#2e3b55] col-1 justify-self-stretch relative rounded-[32px] row-2 self-start shrink-0" data-name="Guardianes Status">
      <div className="content-stretch flex flex-col items-start p-[32px] relative size-full">
        <Margin />
        <Container1 />
        <ButtonMargin />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[81.45px] relative shrink-0" data-name="Heading 2">
      <div className="flex flex-col font-['Noto_Serif:Regular',sans-serif] font-normal h-[64px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[24px] w-[100.83px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        <p className="leading-[32px] mb-0">Cápsulas</p>
        <p className="leading-[32px]">activas</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[11.41px] relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[40px] justify-center leading-[0] relative shrink-0 text-[#320] text-[14px] tracking-[1.4px] uppercase w-[84.31px]">
        <p className="leading-[20px] mb-0">3</p>
        <p className="leading-[20px]">MENSAJES</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Heading1 />
      <Container14 />
    </div>
  );
}

function CartaAntigua() {
  return (
    <div className="max-w-[278px] relative rounded-[12px] shrink-0 size-[64px]" data-name="Carta antigua">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[12px]">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgCartaAntigua} />
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#18253e] text-[16px] w-full">
        <p className="leading-[24px] mb-0">Para mis</p>
        <p className="leading-[24px]">nietos</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#615e57] text-[14px] w-full">
        <p className="leading-[20px] mb-0">Apertura:</p>
        <p className="leading-[20px] mb-0">Evento</p>
        <p className="leading-[20px]">específico</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Container">
      <Heading2 />
      <Container17 />
    </div>
  );
}

function Container18() {
  return (
    <div className="h-[12px] relative shrink-0 w-[7.4px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.4 12">
        <g id="Container">
          <path d={svgPaths.p28c84800} fill="var(--fill-0, #C5C6CE)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-white col-1 h-[156px] justify-self-stretch relative rounded-[16px] row-1 shrink-0" data-name="Background">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[24px] items-center p-[24px] relative size-full">
          <CartaAntigua />
          <Container16 />
          <Container18 />
        </div>
      </div>
    </div>
  );
}

function PlayaAlAtardecer() {
  return (
    <div className="max-w-[278px] relative rounded-[12px] shrink-0 size-[64px]" data-name="Playa al atardecer">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[12px]">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgPlayaAlAtardecer} />
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#18253e] text-[16px] w-full">
        <p className="leading-[24px] mb-0">Viaje a la</p>
        <p className="leading-[24px]">costa</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#615e57] text-[14px] w-full">
        <p className="leading-[20px] mb-0">Apertura: 20</p>
        <p className="leading-[20px]">de Mayo 2026</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Container">
      <Heading3 />
      <Container20 />
    </div>
  );
}

function Container21() {
  return (
    <div className="h-[12px] relative shrink-0 w-[7.4px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.4 12">
        <g id="Container">
          <path d={svgPaths.p28c84800} fill="var(--fill-0, #C5C6CE)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-white col-1 h-[136px] justify-self-stretch relative rounded-[16px] row-2 shrink-0" data-name="Background">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[24px] items-center p-[24px] relative size-full">
          <PlayaAlAtardecer />
          <Container19 />
          <Container21 />
        </div>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[__156px_136px] pt-[8px] relative shrink-0 w-full" data-name="Container">
      <Background />
      <Background1 />
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Button">
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[14px] text-center w-[151.92px]">
        <p className="[text-decoration-skip-ink:none] decoration-[#ffdea5] decoration-solid leading-[20px] underline">Ver todas tus cápsulas</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex items-start justify-center relative shrink-0 w-full" data-name="Container">
      <Button1 />
    </div>
  );
}

function ActiveCapsules() {
  return (
    <div className="bg-[#e4e2df] col-1 justify-self-stretch relative rounded-[32px] row-3 self-start shrink-0" data-name="Active Capsules">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[32px] relative size-full">
        <Container13 />
        <Container15 />
        <Container22 />
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="flex flex-col font-['Noto_Serif:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#18253e] text-[24px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        <p className="leading-[32px]">El pulso de tu historia</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[384px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#45474d] text-[16px] w-full">
        <p className="leading-[24px] mb-0">Tu tranquilidad está activa. Si dejás</p>
        <p className="leading-[24px] mb-0">de responder por 30 días, tus</p>
        <p className="leading-[24px] mb-0">guardianes recibirán tus últimas</p>
        <p className="leading-[24px]">voluntades.</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading4 />
      <Container24 />
    </div>
  );
}

function Container27() {
  return (
    <div className="h-[22.938px] relative shrink-0 w-[25px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 22.9375">
        <g id="Container">
          <path d={svgPaths.p1946a600} fill="var(--fill-0, #332200)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Background2() {
  return (
    <div className="bg-[#ffdea5] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[64px]" data-name="Background">
      <div className="absolute bg-[rgba(255,255,255,0)] left-0 rounded-[9999px] shadow-[0px_0px_40px_10px_#e9c176] size-[64px] top-0" data-name="Overlay+Shadow" />
      <Container27 />
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Background2 />
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[28px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[20px] w-[147.69px]">
        <p className="leading-[28px]">Estado: Sereno</p>
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[14px] w-[169.75px]">
        <p className="leading-[20px]">Última señal hace 14 horas</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[169.75px]" data-name="Container">
      <Container29 />
      <Container30 />
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-name="Container">
      <Container26 />
      <Container28 />
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[32px] relative shrink-0 w-full" data-name="Margin">
      <Container25 />
    </div>
  );
}

function PulseSectionDeadMansSwitch() {
  return (
    <div className="bg-[#f5f3f0] col-1 justify-self-stretch min-h-[320px] relative rounded-[32px] row-1 self-start shrink-0" data-name="Pulse Section (Dead Man's Switch)">
      <div className="min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-between min-h-[inherit] p-[32px] relative size-full">
          <div className="absolute bg-[rgba(24,37,62,0.05)] blur-[32px] bottom-[-80px] right-[-80px] rounded-[9999px] size-[320px]" data-name="Abstract Decorative Background" />
          <div className="absolute bg-[rgba(233,193,118,0.2)] blur-[20px] right-[40px] rounded-[9999px] size-[160px] top-[40px]" data-name="Overlay+Blur" />
          <Container23 />
          <Margin1 />
        </div>
      </div>
    </div>
  );
}

function Heading5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 2">
      <div className="flex flex-col font-['Noto_Serif:Regular',sans-serif] font-normal h-[32px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[24px] w-[228.36px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        <p className="leading-[32px]">Últimas confesiones</p>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="h-[16px] relative shrink-0 w-[19.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.5 16">
        <g id="Container">
          <path d={svgPaths.p29002e00} fill="var(--fill-0, #18253E)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Heading5 />
      <Container32 />
    </div>
  );
}

function Margin2() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[32px] relative shrink-0 w-full" data-name="Margin">
      <Container31 />
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#18253e] text-[16px] w-full">
        <p className="leading-[24px] mb-0">{`"Hoy encontré la paz en aquel`}</p>
        <p className="leading-[24px]">{`recuerdo del patio de mi abuela..."`}</p>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#615e57] text-[10px] tracking-[1px] uppercase w-full">
        <p className="leading-[15px]">AYER, 22:15</p>
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[8px] items-start pl-[24px] relative size-full">
        <Container35 />
        <Container36 />
        <div className="absolute bg-[#e9c176] bottom-[8px] left-0 top-[8px] w-[2px]" data-name="Vertical Divider" />
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#615e57] text-[16px] w-full">
        <p className="leading-[24px] mb-0">{`"Perdonar es un acto de liberación`}</p>
        <p className="leading-[24px]">{`personal, ahora lo entiendo..."`}</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#615e57] text-[10px] tracking-[1px] uppercase w-full">
        <p className="leading-[15px]">12 MAR, 2024</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[8px] items-start pl-[24px] relative size-full">
        <Container38 />
        <Container39 />
        <div className="absolute bg-[#c5c6ce] bottom-[8px] left-0 top-[8px] w-[2px]" data-name="Vertical Divider" />
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#615e57] text-[16px] w-full">
        <p className="leading-[24px] mb-0">{`"Mis deseos finales para la`}</p>
        <p className="leading-[24px]">{`biblioteca familiar son..."`}</p>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#615e57] text-[10px] tracking-[1px] uppercase w-full">
        <p className="leading-[15px]">05 MAR, 2024</p>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[8px] items-start pl-[24px] relative size-full">
        <Container41 />
        <Container42 />
        <div className="absolute bg-[#c5c6ce] bottom-[8px] left-0 top-[8px] w-[2px]" data-name="Vertical Divider" />
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Container">
      <Container34 />
      <Container37 />
      <Container40 />
    </div>
  );
}

function Button2() {
  return (
    <div className="content-stretch flex items-center justify-center py-[16px] relative rounded-[12px] shrink-0 w-full" style={{ backgroundImage: "linear-gradient(168.611deg, rgb(24, 37, 62) 0%, rgb(46, 59, 85) 100%)" }} data-name="Button">
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[16px] text-center text-white tracking-[0.4px] w-[199.02px]">
        <p className="leading-[24px]">Escribir nueva confesión</p>
      </div>
    </div>
  );
}

function Margin3() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[32px] relative shrink-0 w-full" data-name="Margin">
      <Button2 />
    </div>
  );
}

function RecentConfessions() {
  return (
    <div className="bg-[#f5f3f0] col-1 justify-self-stretch relative rounded-[32px] row-4 self-start shrink-0" data-name="Recent Confessions">
      <div className="content-stretch flex flex-col items-start p-[32px] relative size-full">
        <Margin2 />
        <Container33 />
        <Margin3 />
      </div>
    </div>
  );
}

function BentoLayout() {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[____320px_364px_512px_477px] relative shrink-0 w-full" data-name="Bento Layout">
      <GuardianesStatus />
      <ActiveCapsules />
      <PulseSectionDeadMansSwitch />
      <RecentConfessions />
    </div>
  );
}

function Main() {
  return (
    <div className="max-w-[1280px] relative shrink-0 w-full" data-name="Main">
      <div className="content-stretch flex flex-col gap-[48px] items-start max-w-[inherit] px-[24px] py-[128px] relative size-full">
        <HeroSection />
        <BentoLayout />
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Container">
          <path d={svgPaths.p2bb32400} fill="var(--fill-0, #261900)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function ButtonFabSuppressedOnDashboardAsPerGuidelinesButAddingHereAsASecondaryLegacyActionExamp() {
  return (
    <div className="absolute bg-[#ffdea5] bottom-[128px] content-stretch flex items-center justify-center right-[24px] rounded-[9999px] size-[56px]" data-name="Button - FAB (Suppressed on Dashboard as per guidelines, but adding here as a secondary 'Legacy Action' examp...">
      <div className="absolute bg-[rgba(255,255,255,0)] bottom-0 right-0 rounded-[9999px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] size-[56px]" data-name="Button - FAB (Suppressed on Dashboard as per guidelines, but adding here as a secondary 'Legacy Action' examp...:shadow" />
      <Container43 />
    </div>
  );
}

function Container45() {
  return (
    <div className="relative shrink-0 size-[25px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 25">
        <g id="Container">
          <path d={svgPaths.p35fdb380} fill="var(--fill-0, #18253E)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container46() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold h-[32px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[24px] tracking-[-0.6px] w-[181.31px]">
        <p className="leading-[32px]">Santuario Digital</p>
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container">
      <Container45 />
      <Container46 />
    </div>
  );
}

function Button3() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Button">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Button">
          <path d={svgPaths.p3de21300} fill="var(--fill-0, #18253E)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function HeaderTopAppBar() {
  return (
    <div className="absolute backdrop-blur-[6px] bg-[rgba(251,249,246,0.8)] content-stretch flex items-center justify-between left-0 px-[24px] py-[16px] top-0 w-[390px]" data-name="Header - TopAppBar">
      <Container44 />
      <Button3 />
    </div>
  );
}

function Container47() {
  return (
    <div className="h-[16px] relative shrink-0 w-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 16">
        <g id="Container">
          <path d={svgPaths.p9ab9180} fill="var(--fill-0, #615E57)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Margin4() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[17px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[11px] tracking-[1.1px] uppercase w-[66.2px]">
        <p className="leading-[16.5px]">REFLEXIÓN</p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center opacity-60 relative shrink-0" data-name="Link">
      <Container47 />
      <Margin4 />
    </div>
  );
}

function Container48() {
  return (
    <div className="h-[16px] relative shrink-0 w-[19.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.5 16">
        <g id="Container">
          <path d={svgPaths.p29002e00} fill="var(--fill-0, #615E57)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Margin5() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[17px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[11px] tracking-[1.1px] uppercase w-[70.66px]">
        <p className="leading-[16.5px]">CONFESIÓN</p>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center opacity-60 relative shrink-0" data-name="Link">
      <Container48 />
      <Margin5 />
    </div>
  );
}

function Container49() {
  return (
    <div className="h-[20px] relative shrink-0 w-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
        <g id="Container">
          <path d={svgPaths.p2e0f2ff0} fill="var(--fill-0, #18253E)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Margin6() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[17px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[11px] tracking-[1.1px] uppercase w-[78.5px]">
        <p className="leading-[16.5px]">GUARDIANES</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Link">
      <Container49 />
      <Margin6 />
      <div className="absolute bg-[#320] bottom-[-3.5px] left-[37.25px] rounded-[9999px] size-[4px]" data-name="Background" />
    </div>
  );
}

function Container50() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Container">
          <path d={svgPaths.p643d217} fill="var(--fill-0, #615E57)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Margin7() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[17px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[11px] tracking-[1.1px] uppercase w-[64.66px]">
        <p className="leading-[16.5px]">CÁPSULAS</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center opacity-60 relative shrink-0" data-name="Link">
      <Container50 />
      <Margin7 />
    </div>
  );
}

function BottomNavBar() {
  return (
    <div className="absolute backdrop-blur-[6px] bg-[rgba(251,249,246,0.8)] bottom-0 content-stretch flex gap-[19.5px] items-center left-0 pb-[32px] pl-[25.73px] pr-[25.79px] pt-[12px] rounded-tl-[32px] rounded-tr-[32px] shadow-[0px_-4px_24px_0px_rgba(24,37,62,0.06)] w-[390px]" data-name="BottomNavBar">
      <Link />
      <Link1 />
      <Link2 />
      <Link3 />
    </div>
  );
}

export default function PanelDeControlArg() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(251, 249, 246) 0%, rgb(251, 249, 246) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="Panel de Control (Arg)">
      <Main />
      <ButtonFabSuppressedOnDashboardAsPerGuidelinesButAddingHereAsASecondaryLegacyActionExamp />
      <HeaderTopAppBar />
      <BottomNavBar />
    </div>
  );
}