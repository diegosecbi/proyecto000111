import svgPaths from "./svg-9sgv3l5l62";
import imgEleanorVance from "./922e56292f90ac8d799d47e27066800422e00023.png";
import imgJulianReed from "./91a82137cc7928c8e9aeb12443919dbb25e50d7b.png";
import imgSarahChen from "./9468a7e0fc3e3d5386975e5ad5f54fd1b6708e04.png";
import imgServerSecurity from "./a4b4d1523c61d9ca7e27404b0dc33db9a904ab21.png";

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[672px] relative shrink-0 w-full" data-name="Heading 2">
      <div className="flex flex-col font-['Noto_Serif:Display_Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#18253e] text-[36px] w-full" style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}>
        <p className="leading-[45px] mb-0">La Continuidad de</p>
        <p className="leading-[45px]">tu Cuidado</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[576px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#615e57] text-[18px] w-full">
        <p className="leading-[28px] mb-0">Configurá en quién confiás tu legado y</p>
        <p className="leading-[28px]">cómo el santuario monitorea tu silencio.</p>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Hero Section">
      <Heading1 />
      <Container />
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[-1px]" data-name="Container">
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[17px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[11px] tracking-[2.2px] uppercase w-[178.72px]">
        <p className="leading-[16.5px]">ESTADO DEL PROTOCOLO</p>
      </div>
    </div>
  );
}

function Background1() {
  return <div className="absolute bg-[#e9c176] inset-0 rounded-[9999px]" data-name="Background" />;
}

function Container6() {
  return (
    <div className="relative rounded-[9999px] shrink-0 size-[12px]" data-name="Container">
      <div className="absolute bg-[#e9c176] blur-[20px] inset-[-9.92%_-10%_-10%_-9.92%] opacity-30 rounded-[7.2px]" data-name="Background+Blur" />
      <Background1 />
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Serif:Display_Regular',sans-serif] font-normal h-[32px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[24px] w-[182.81px]" style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}>
        <p className="leading-[32px]">Guardián Activo</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute content-stretch flex gap-[12px] items-center left-0 right-0 top-[24.5px]" data-name="Container">
      <Container6 />
      <Container7 />
    </div>
  );
}

function Container3() {
  return (
    <div className="h-[56.5px] relative shrink-0 w-[206.81px]" data-name="Container">
      <Container4 />
      <Container5 />
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container3 />
      <div className="h-[50px] relative shrink-0 w-[40px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 50">
          <path d={svgPaths.p235d6780} fill="var(--fill-0, #2E3B55)" id="Icon" opacity="0.2" />
        </svg>
      </div>
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Label">
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#615e57] text-[11px] tracking-[2.2px] uppercase w-full">
        <p className="leading-[16.5px]">UMBRAL DE INACTIVIDAD</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-white col-1 content-stretch flex flex-col items-center justify-center justify-self-start pb-[18px] pl-[13.2px] pr-[13.21px] pt-[16px] relative rounded-[8px] row-1 self-start shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#18253e] border-b-2 border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold h-[24px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[16px] text-center w-[55.59px]">
        <p className="leading-[24px]">30 Días</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#eae8e5] col-2 content-stretch flex flex-col items-center justify-center justify-self-start pl-[13.23px] pr-[13.24px] py-[17px] relative rounded-[8px] row-1 self-start shrink-0" data-name="Button">
      <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[24px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[16px] text-center w-[55.53px]">
        <p className="leading-[24px]">90 Días</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#eae8e5] col-3 content-stretch flex flex-col items-center justify-center pl-[23.84px] py-[17px] relative rounded-[8px] row-1 self-start shrink-0 w-[82px]" data-name="Button">
      <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[24px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[16px] text-center w-[105.84px]">
        <p className="leading-[24px]">Personalizado</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[_58px] relative shrink-0 w-full" data-name="Container">
      <Button />
      <Button1 />
      <Button2 />
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Container">
      <Label />
      <Container10 />
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.875px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#615e57] text-[14px] w-full">
        <p className="leading-[22.75px] mb-0">{`"Si no inicio sesión durante 30 días`}</p>
        <p className="leading-[22.75px] mb-0">consecutivos, se les otorgará</p>
        <p className="leading-[22.75px] mb-0">acceso a mis Guardianes a las</p>
        <p className="leading-[22.75px]">{`Cápsulas y cartas especificadas."`}</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="relative shrink-0 size-[11.667px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
        <g id="Container">
          <path d={svgPaths.p3dc33e00} fill="var(--fill-0, #332200)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container13() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pr-[38.66px] relative size-full">
        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal h-[48px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[12px] w-[161.32px]">
          <p className="leading-[16px] mb-0">Se enviará un recordatorio de</p>
          <p className="leading-[16px] mb-0">cortesía 7 días antes de la</p>
          <p className="leading-[16px]">activación.</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="content-stretch flex gap-[16px] items-center pt-[17px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[rgba(197,198,206,0.2)] border-solid border-t inset-0 pointer-events-none" />
      <Container12 />
      <Container13 />
    </div>
  );
}

function Background2() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Background">
      <div className="content-stretch flex flex-col gap-[16px] items-start pb-[24px] pt-[23.125px] px-[24px] relative size-full">
        <Container11 />
        <HorizontalBorder />
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full" data-name="Container">
      <Container9 />
      <Background2 />
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#f5f3f0] relative rounded-[12px] shrink-0 w-full" data-name="Background">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[47px] items-start p-[32px] relative size-full">
          <Container2 />
          <Container8 />
        </div>
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Noto_Serif:Display_Regular',sans-serif] font-normal h-[56px] justify-center leading-[0] relative shrink-0 text-[20px] text-white w-[99.47px]" style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}>
        <p className="leading-[28px] mb-0">Liberación</p>
        <p className="leading-[28px]">Inmediata</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col items-start opacity-70 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal h-[80px] justify-center leading-[0] relative shrink-0 text-[14px] text-white w-[156.05px]">
        <p className="leading-[20px] mb-0">Activá manualmente la</p>
        <p className="leading-[20px] mb-0">transferencia de datos a</p>
        <p className="leading-[20px] mb-0">tus guardianes ahora</p>
        <p className="leading-[20px]">mismo.</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start max-w-[320px] relative shrink-0 w-[156.05px]" data-name="Container">
      <Heading2 />
      <Container15 />
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-[rgba(255,255,255,0.1)] content-stretch flex flex-col items-center justify-center px-[24px] py-[12px] relative rounded-[9999px] shrink-0" data-name="Button">
      <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold h-[20px] justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white w-[56.2px]">
        <p className="leading-[20px]">Ejecutar</p>
      </div>
    </div>
  );
}

function ActionCard() {
  return (
    <div className="bg-[#18253e] relative rounded-[12px] shrink-0 w-full" data-name="Action Card">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between p-[32px] relative size-full">
          <Container14 />
          <Button3 />
        </div>
      </div>
    </div>
  );
}

function DeadMansSwitchConfigurationBentoStyle() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[32px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Dead Man's Switch Configuration (Bento Style)">
      <Background />
      <ActionCard />
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 3">
      <div className="flex flex-col font-['Noto_Serif:Display_Regular',sans-serif] font-normal h-[32px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[24px] w-[175.78px]" style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}>
        <p className="leading-[32px]">Mis Guardianes</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="relative shrink-0 size-[10.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
        <g id="Container">
          <path d={svgPaths.p38ac19c0} fill="var(--fill-0, #18253E)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button4() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Button">
      <Container17 />
      <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold h-[20px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[14px] text-center w-[88.52px]">
        <p className="leading-[20px]">Sumar Nuevo</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-end size-full">
        <div className="content-stretch flex items-end justify-between px-[8px] relative size-full">
          <Heading3 />
          <Button4 />
        </div>
      </div>
    </div>
  );
}

function EleanorVance() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Eleanor Vance">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgEleanorVance} />
      </div>
    </div>
  );
}

function Background3() {
  return (
    <div className="bg-[#e7e2d9] content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-[9999px] shrink-0 size-[48px]" data-name="Background">
      <EleanorVance />
    </div>
  );
}

function Heading4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[16px] w-[109.11px]">
        <p className="leading-[24px]">Eleanor Vance</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[12px] w-[116.97px]">
        <p className="leading-[16px]">eleanor.v@email.com</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[116.97px]" data-name="Container">
      <Heading4 />
      <Container20 />
    </div>
  );
}

function Container21() {
  return (
    <div className="h-[15.75px] relative shrink-0 w-[16.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.5 15.75">
        <g id="Container">
          <path d={svgPaths.pf8747d7} fill="var(--fill-0, #332200)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Margin() {
  return (
    <div className="flex-[1_0_0] min-w-[18px] relative" data-name="Margin">
      <div className="flex flex-col items-end min-w-[inherit] size-full">
        <div className="content-stretch flex flex-col items-end min-w-[inherit] pl-[79.031px] relative size-full">
          <Container21 />
        </div>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <Background3 />
      <Container19 />
      <Margin />
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[15px] justify-center leading-[0] relative shrink-0 text-[#cbc6be] text-[10px] tracking-[1px] uppercase w-[130.36px]">
        <p className="leading-[15px]">ACCESO: 12 CÁPSULAS</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <div className="bg-[#22c55e] rounded-[9999px] shrink-0 size-[6px]" data-name="Background" />
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[15px] justify-center leading-[0] relative shrink-0 text-[#cbc6be] text-[10px] tracking-[1px] uppercase w-[68.09px]">
        <p className="leading-[15px]">VERIFICADO</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container23 />
      <Container24 />
    </div>
  );
}

function TrusteeCard() {
  return (
    <div className="bg-white relative rounded-[12px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] shrink-0 w-full" data-name="Trustee Card 1">
      <div className="content-stretch flex flex-col gap-[15.5px] items-start p-[24px] relative size-full">
        <Container18 />
        <Container22 />
      </div>
    </div>
  );
}

function JulianReed() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Julian Reed">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgJulianReed} />
      </div>
    </div>
  );
}

function Background4() {
  return (
    <div className="bg-[#e7e2d9] content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-[9999px] shrink-0 size-[48px]" data-name="Background">
      <JulianReed />
    </div>
  );
}

function Heading5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[16px] w-[89.13px]">
        <p className="leading-[24px]">Julian Reed</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[12px] w-[103.75px]">
        <p className="leading-[16px]">j.reed@lawfirm.org</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[103.75px]" data-name="Container">
      <Heading5 />
      <Container27 />
    </div>
  );
}

function Container28() {
  return (
    <div className="relative shrink-0 size-[15px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
        <g id="Container">
          <path d={svgPaths.p204d7580} fill="var(--fill-0, #75777E)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Margin1() {
  return (
    <div className="flex-[1_0_0] min-w-[18px] relative" data-name="Margin">
      <div className="flex flex-col items-end min-w-[inherit] size-full">
        <div className="content-stretch flex flex-col items-end min-w-[inherit] pl-[92.25px] relative size-full">
          <Container28 />
        </div>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <Background4 />
      <Container26 />
      <Margin1 />
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[15px] justify-center leading-[0] relative shrink-0 text-[#cbc6be] text-[10px] tracking-[1px] uppercase w-[124.84px]">
        <p className="leading-[15px]">ACCESO: 3 CÁPSULAS</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container30 />
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[15px] justify-center leading-[0] relative shrink-0 text-[#cbc6be] text-[10px] tracking-[1px] uppercase w-[154.8px]">
        <p className="leading-[15px]">CONFIRMACIÓN PENDIENTE</p>
      </div>
    </div>
  );
}

function TrusteeCard1() {
  return (
    <div className="bg-white relative rounded-[12px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] shrink-0 w-full" data-name="Trustee Card 2">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[24px] relative size-full">
        <Container25 />
        <Container29 />
      </div>
    </div>
  );
}

function SarahChen() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Sarah Chen">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgSarahChen} />
      </div>
    </div>
  );
}

function Background5() {
  return (
    <div className="bg-[#e7e2d9] content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-[9999px] shrink-0 size-[48px]" data-name="Background">
      <SarahChen />
    </div>
  );
}

function Heading6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[16px] w-[89.58px]">
        <p className="leading-[24px]">Sarah Chen</p>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[12px] w-[125.48px]">
        <p className="leading-[16px]">sarah.chen@archive.io</p>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[125.48px]" data-name="Container">
      <Heading6 />
      <Container33 />
    </div>
  );
}

function Container34() {
  return (
    <div className="h-[15.75px] relative shrink-0 w-[16.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.5 15.75">
        <g id="Container">
          <path d={svgPaths.pf8747d7} fill="var(--fill-0, #332200)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Margin2() {
  return (
    <div className="flex-[1_0_0] min-w-[18px] relative" data-name="Margin">
      <div className="flex flex-col items-end min-w-[inherit] size-full">
        <div className="content-stretch flex flex-col items-end min-w-[inherit] pl-[70.516px] relative size-full">
          <Container34 />
        </div>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <Background5 />
      <Container32 />
      <Margin2 />
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[15px] justify-center leading-[0] relative shrink-0 text-[#cbc6be] text-[10px] tracking-[1px] uppercase w-[161.55px]">
        <p className="leading-[15px]">ACCESO: HEREDERA GLOBAL</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <div className="bg-[#22c55e] rounded-[9999px] shrink-0 size-[6px]" data-name="Background" />
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[15px] justify-center leading-[0] relative shrink-0 text-[#cbc6be] text-[10px] tracking-[1px] uppercase w-[68.09px]">
        <p className="leading-[15px]">VERIFICADO</p>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container36 />
      <Container37 />
    </div>
  );
}

function TrusteeCard2() {
  return (
    <div className="bg-white relative rounded-[12px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] shrink-0 w-full" data-name="Trustee Card 3">
      <div className="content-stretch flex flex-col gap-[15.5px] items-start p-[24px] relative size-full">
        <Container31 />
        <Container35 />
      </div>
    </div>
  );
}

function TrusteeList() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Trustee List">
      <TrusteeCard />
      <TrusteeCard1 />
      <TrusteeCard2 />
    </div>
  );
}

function Container38() {
  return (
    <div className="h-[16px] relative shrink-0 w-[22px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 16">
        <g id="Container">
          <path d={svgPaths.pe7a2f00} fill="var(--fill-0, #18253E)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function BackgroundBorder1() {
  return (
    <div className="bg-[#fbf9f6] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#c5c6ce] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-px relative size-full">
        <Container38 />
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[14px] w-[204.69px]">
        <p className="leading-[20px]">Agregar Guardián de Respaldo</p>
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[10px] w-[175.23px]">
        <p className="leading-[15px]">Recomendado para máxima seguridad</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="relative shrink-0 w-[204.69px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container40 />
        <Container41 />
      </div>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#f5f3f0] relative rounded-[12px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[rgba(197,198,206,0.5)] border-dashed inset-0 pointer-events-none rounded-[12px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center p-[25px] relative size-full">
          <BackgroundBorder1 />
          <Container39 />
        </div>
      </div>
    </div>
  );
}

function TrusteesManagement() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[24px] items-start justify-self-stretch relative row-2 self-start shrink-0" data-name="Trustees Management">
      <Container16 />
      <TrusteeList />
      <BackgroundBorder />
    </div>
  );
}

function Container1() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[__754.50px_583px] relative shrink-0 w-full" data-name="Container">
      <DeadMansSwitchConfigurationBentoStyle />
      <TrusteesManagement />
    </div>
  );
}

function Heading7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Noto_Serif:Display_Regular',sans-serif] font-normal h-[72px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[30px] w-[207.48px]" style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}>
        <p className="leading-[36px] mb-0">Privacidad por</p>
        <p className="leading-[36px]">Diseño</p>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[7.5px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal h-[260px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[16px] w-[242.7px]">
        <p className="leading-[26px] mb-0">Utilizamos cifrado de</p>
        <p className="leading-[26px] mb-0">conocimiento cero para todas las</p>
        <p className="leading-[26px] mb-0">cápsulas del legado. Esto</p>
        <p className="leading-[26px] mb-0">significa que solo vos y tus</p>
        <p className="leading-[26px] mb-0">Guardianes designados poseen</p>
        <p className="leading-[26px] mb-0">las llaves para descifrar tus</p>
        <p className="leading-[26px] mb-0">archivos. Digital Sanctuary no</p>
        <p className="leading-[26px] mb-0">tiene la capacidad de leer tus</p>
        <p className="leading-[26px] mb-0">mensajes ni acceder a tus</p>
        <p className="leading-[26px]">contenidos multimedia.</p>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-name="Container">
      <Heading7 />
      <Container43 />
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[14px] w-[223.05px]">
        <p className="[text-decoration-skip-ink:none] decoration-[#320] decoration-solid leading-[20px] underline">Leé nuestro Protocolo de Cifrado</p>
      </div>
    </div>
  );
}

function ServerSecurity() {
  return (
    <div className="h-[246px] relative shrink-0 w-full" data-name="Server Security">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgServerSecurity} />
      </div>
    </div>
  );
}

function Background6() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center opacity-80 overflow-clip relative rounded-[16px] shrink-0 w-full" data-name="Background">
      <div aria-hidden="true" className="absolute bg-white inset-0 mix-blend-saturation pointer-events-none rounded-[16px]" />
      <ServerSecurity />
    </div>
  );
}

function SecurityNoticeSection() {
  return (
    <div className="bg-[rgba(228,226,223,0.3)] relative rounded-[16px] shrink-0 w-full" data-name="Security Notice Section">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[48px] items-center pb-[48px] pt-[64px] px-[48px] relative size-full">
          <Container42 />
          <Background6 />
        </div>
      </div>
    </div>
  );
}

function Main() {
  return (
    <div className="max-w-[1024px] relative shrink-0 w-full" data-name="Main">
      <div className="content-stretch flex flex-col gap-[48px] items-start max-w-[inherit] pt-[112px] px-[24px] relative size-full">
        <HeroSection />
        <Container1 />
        <SecurityNoticeSection />
      </div>
    </div>
  );
}

function Container45() {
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

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[32.5px] relative shrink-0" data-name="Heading 1">
      <div className="flex flex-col font-['Noto_Serif:Bold',sans-serif] font-bold h-[32px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[24px] tracking-[-0.6px] w-[197.53px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        <p className="leading-[32px]">Santuario Digital</p>
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container">
      <Container45 />
      <Heading />
    </div>
  );
}

function Button5() {
  return (
    <div className="h-[20px] relative shrink-0 w-[20.1px]" data-name="Button">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.1 20">
        <g id="Button">
          <path d={svgPaths.p3cdadd00} fill="var(--fill-0, #18253E)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function HeaderTopAppBar() {
  return (
    <div className="absolute backdrop-blur-[12px] bg-[rgba(251,249,246,0.8)] content-stretch flex items-center justify-between left-0 px-[24px] py-[16px] top-0 w-[390px]" data-name="Header - TopAppBar">
      <Container44 />
      <Button5 />
    </div>
  );
}

function Container46() {
  return (
    <div className="h-[19.5px] mb-[-0.211px] relative shrink-0 w-[22px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 19.5">
        <g id="Container">
          <path d={svgPaths.p1382b180} fill="var(--fill-0, #615E57)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container47() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[17px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[11px] text-center tracking-[1.1px] uppercase w-[66.2px]">
        <p className="leading-[16.5px]">REFLEXIÓN</p>
      </div>
    </div>
  );
}

function Margin3() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-0.211px] pt-[3.211px] relative shrink-0" data-name="Margin">
      <Container47 />
    </div>
  );
}

function Button6() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center opacity-60 pb-[0.211px] relative" data-name="Button">
      <Container46 />
      <Margin3 />
    </div>
  );
}

function ButtonCssTransform() {
  return (
    <div className="content-stretch flex flex-col h-[60.5px] items-start justify-center pb-[9.12px] pt-[9.11px] relative shrink-0" data-name="Button:css-transform">
      <div className="flex h-[37.525px] items-center justify-center relative shrink-0 w-[62.89px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "43" } as React.CSSProperties}>
        <div className="flex-none scale-x-95 scale-y-95">
          <Button6 />
        </div>
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div className="h-[16px] mb-[-0.211px] relative shrink-0 w-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 16">
        <g id="Container">
          <path d={svgPaths.p1b961100} fill="var(--fill-0, #615E57)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[17px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[11px] text-center tracking-[1.1px] uppercase w-[70.653px]">
        <p className="leading-[16.5px]">CONFESIÓN</p>
      </div>
    </div>
  );
}

function Margin4() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-0.211px] pt-[3.211px] relative shrink-0" data-name="Margin">
      <Container49 />
    </div>
  );
}

function Button7() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center opacity-60 pb-[0.211px] relative" data-name="Button">
      <Container48 />
      <Margin4 />
    </div>
  );
}

function ButtonCssTransform1() {
  return (
    <div className="content-stretch flex flex-col h-[60.5px] items-start justify-center pb-[9.12px] pt-[9.11px] relative shrink-0" data-name="Button:css-transform">
      <div className="flex h-[34.2px] items-center justify-center relative shrink-0 w-[67.12px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "43" } as React.CSSProperties}>
        <div className="flex-none scale-x-95 scale-y-95">
          <Button7 />
        </div>
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="h-[20px] mb-[-0.211px] relative shrink-0 w-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
        <g id="Container">
          <path d={svgPaths.p15aec574} fill="var(--fill-0, #18253E)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container51() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[17px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[11px] text-center tracking-[1.1px] uppercase w-[78.505px]">
        <p className="leading-[16.5px]">GUARDIANES</p>
      </div>
    </div>
  );
}

function Margin5() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-0.211px] pt-[3.211px] relative shrink-0" data-name="Margin">
      <Container51 />
    </div>
  );
}

function Button8() {
  return (
    <div className="bg-[#e4e2df] content-stretch flex flex-col items-center justify-center pb-[8.211px] pt-[8px] px-[20px] relative rounded-[9999px]" data-name="Button">
      <Container50 />
      <Margin5 />
    </div>
  );
}

function ButtonCssTransform2() {
  return (
    <div className="content-stretch flex flex-col h-[60.5px] items-start justify-center pl-[1.31px] py-[1.51px] relative shrink-0" data-name="Button:css-transform">
      <div className="flex h-[53.2px] items-center justify-center relative shrink-0 w-[112.58px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "43" } as React.CSSProperties}>
        <div className="flex-none scale-x-95 scale-y-95">
          <Button8 />
        </div>
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="mb-[-0.211px] relative shrink-0 size-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Container">
          <path d={svgPaths.p643d217} fill="var(--fill-0, #615E57)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container53() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[17px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[11px] text-center tracking-[1.1px] uppercase w-[64.663px]">
        <p className="leading-[16.5px]">CÁPSULAS</p>
      </div>
    </div>
  );
}

function Margin6() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-0.211px] pt-[3.211px] relative shrink-0" data-name="Margin">
      <Container53 />
    </div>
  );
}

function Button9() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center opacity-60 pb-[0.211px] relative" data-name="Button">
      <Container52 />
      <Margin6 />
    </div>
  );
}

function ButtonCssTransform3() {
  return (
    <div className="content-stretch flex flex-col h-[60.5px] items-start justify-center pb-[9.12px] pl-[1.17px] pt-[9.11px] relative shrink-0" data-name="Button:css-transform">
      <div className="flex h-[38px] items-center justify-center relative shrink-0 w-[61.43px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "43" } as React.CSSProperties}>
        <div className="flex-none scale-x-95 scale-y-95">
          <Button9 />
        </div>
      </div>
    </div>
  );
}

function BottomNavBar() {
  return (
    <div className="absolute backdrop-blur-[12px] bg-[rgba(251,249,246,0.8)] bottom-[-0.5px] content-stretch flex gap-[12.9px] items-center left-0 pl-[22.39px] pr-[22.41px] py-[12px] shadow-[0px_-4px_24px_0px_rgba(24,37,62,0.06)] w-[390px]" data-name="BottomNavBar">
      <ButtonCssTransform />
      <ButtonCssTransform1 />
      <ButtonCssTransform2 />
      <ButtonCssTransform3 />
    </div>
  );
}

export default function GuardianesYSeguridadArg() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[132.5px] relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(251, 249, 246) 0%, rgb(251, 249, 246) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="Guardianes y Seguridad (Arg)">
      <Main />
      <HeaderTopAppBar />
      <BottomNavBar />
    </div>
  );
}