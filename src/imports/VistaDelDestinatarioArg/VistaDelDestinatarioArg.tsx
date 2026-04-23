import svgPaths from "./svg-42mjahqj1j";
import imgMemoryImage from "./d6f82eeb6cde193d0ab175fa23ef201ce1a0cb4c.png";

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#615e57] text-[12px] tracking-[2.4px] uppercase w-full">
        <p className="leading-[18px]">TESORO RECIBIDO</p>
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.595px] relative shrink-0 w-full" data-name="Heading 1">
      <div className="flex flex-col font-['Noto_Serif:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#18253e] text-[48px] tracking-[-2.4px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        <p className="leading-[52.8px] mb-0">Un regalo</p>
        <p className="leading-[52.8px] mb-0">de</p>
        <p className="font-['Noto_Serif:Display_Regular',sans-serif] leading-[52.8px]" style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}>
          Alejandro
        </p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Serif:Display_Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#45474d] text-[24px] w-full" style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}>
        <p className="leading-[39px] mb-0">{`"Este recuerdo`}</p>
        <p className="leading-[39px] mb-0">fue guardado</p>
        <p className="leading-[39px] mb-0">para vos con</p>
        <p className="leading-[39px]">{`mucho amor."`}</p>
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#f5f3f0] relative rounded-[12px] shrink-0 w-full" data-name="Background">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pb-[32px] pt-[49.2px] px-[32px] relative size-full">
          <Container2 />
          <div className="absolute bg-[#e9c176] bottom-0 left-0 top-[17.2px] w-[4px]" data-name="Background" />
        </div>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[14.8px] items-start pl-[24px] pr-[64px] relative size-full">
        <Container1 />
        <Heading />
        <Background />
      </div>
    </div>
  );
}

function Margin() {
  return (
    <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch pb-[48px] relative row-1 self-start shrink-0" data-name="Margin">
      <Container />
    </div>
  );
}

function MemoryImage() {
  return (
    <div className="h-[427.5px] relative shrink-0 w-full" data-name="Memory image">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-full left-[-12.5%] max-w-none top-0 w-[125%]" src={imgMemoryImage} />
      </div>
    </div>
  );
}

function BackgroundShadow() {
  return (
    <div className="bg-[#e4e2df] content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-[12px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] shrink-0 w-full" data-name="Background+Shadow">
      <MemoryImage />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[14px] w-[203.16px]">
        <p className="leading-[20px]">Octubre, 2023 • San Gimignano</p>
      </div>
    </div>
  );
}

function Margin1() {
  return (
    <div className="flex-[1_0_0] h-px min-w-px relative" data-name="Margin">
      <div className="content-stretch flex flex-col items-start px-[16px] relative size-full">
        <div className="bg-[#e4e2df] h-px shrink-0 w-full" data-name="Horizontal Divider" />
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="h-[19px] relative shrink-0 w-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 19">
        <g id="Container">
          <path d={svgPaths.p1f93f980} fill="var(--fill-0, #E9C176)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container6 />
      <Margin1 />
      <Container7 />
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Container">
      <BackgroundShadow />
      <Container5 />
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[16px] justify-center leading-[0] relative shrink-0 text-[#320] text-[12px] tracking-[1.2px] uppercase w-[84.23px]">
        <p className="leading-[16px]">LA HISTORIA</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <div className="bg-[#320] h-px shrink-0 w-[48px]" data-name="Horizontal Divider" />
      <Container10 />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#45474d] text-[20px] w-full">
        <p className="leading-[32.5px] mb-0">Te envío este momento porque fue</p>
        <p className="leading-[32.5px] mb-0">cuando entendí que la felicidad no es</p>
        <p className="leading-[32.5px] mb-0">una meta, sino estos ratos de luz</p>
        <p className="leading-[32.5px] mb-0">dorada y silencio. Estábamos</p>
        <p className="leading-[32.5px] mb-0">sentados en ese banco de piedra,</p>
        <p className="leading-[32.5px] mb-0">¿te acordás? El aire olía a romero y a</p>
        <p className="leading-[32.5px]">tierra mojada.</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#45474d] text-[20px] w-full">
        <p className="leading-[32.5px] mb-0">Quiero que guardes esta imagen</p>
        <p className="leading-[32.5px] mb-0">para los días en que el ruido del</p>
        <p className="leading-[32.5px] mb-0">mundo sea demasiado fuerte.</p>
        <p className="leading-[32.5px] mb-0">Acordate que siempre hay un lugar</p>
        <p className="leading-[32.5px] mb-0">de paz esperándote, aunque sea</p>
        <p className="leading-[32.5px] mb-0">solo en tu memoria. Sos lo más</p>
        <p className="leading-[32.5px]">valioso que la vida me dio.</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col gap-[23px] items-start relative shrink-0 w-full" data-name="Container">
      <Container12 />
      <Container13 />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col gap-[23px] items-start max-w-[672px] relative shrink-0 w-full" data-name="Container">
      <Container9 />
      <Container11 />
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[22.269px] relative shrink-0 w-[27.981px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.9807 22.2691">
        <g id="Container">
          <path d={svgPaths.p16714b00} fill="var(--fill-0, #18253E)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Margin2() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[24px] relative shrink-0" data-name="Margin">
      <Container15 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Heading 3">
      <div className="flex flex-col font-['Noto_Serif:Regular',sans-serif] font-normal h-[32px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[24px] text-center w-[218.17px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        <p className="leading-[32px]">Guardá este legado</p>
      </div>
    </div>
  );
}

function Heading3Margin() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[16px] relative shrink-0" data-name="Heading 3:margin">
      <Heading1 />
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-center max-w-[384px] pl-[2.97px] pr-[2.98px] relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal h-[96px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[16px] text-center w-[254.05px]">
        <p className="leading-[24px] mb-0">Esta cápsula ha sido sellada</p>
        <p className="leading-[24px] mb-0">permanentemente en tu Santuario</p>
        <p className="leading-[24px] mb-0">Digital. Podés volver a ella siempre</p>
        <p className="leading-[24px]">que necesites un refugio.</p>
      </div>
    </div>
  );
}

function Margin3() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[384px] pb-[32px] relative shrink-0" data-name="Margin">
      <Container16 />
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center px-[71.16px] py-[16px] relative rounded-[12px] shrink-0" style={{ backgroundImage: "linear-gradient(162.897deg, rgb(24, 37, 62) 0%, rgb(46, 59, 85) 100%)" }} data-name="Button">
      <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[12px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" data-name="Button:shadow" />
      <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[48px] justify-center leading-[0] relative shrink-0 text-[16px] text-center text-white tracking-[0.4px] w-[117.68px]">
        <p className="leading-[24px] mb-0">Guardar en mis</p>
        <p className="leading-[24px]">Recuerdos</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#eae8e5] content-stretch flex flex-col items-center justify-center pl-[60.95px] pr-[60.97px] py-[16px] relative rounded-[12px] shrink-0" data-name="Button">
      <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[24px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[16px] text-center w-[138.08px]">
        <p className="leading-[24px]">Descargar Original</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <Button />
      <Button1 />
    </div>
  );
}

function Container14() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Margin2 />
        <Heading3Margin />
        <Margin3 />
        <Container17 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[rgba(228,226,223,0.2)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_24px_48px_0px_rgba(24,37,62,0.04)]" />
      <div className="content-stretch flex flex-col items-start p-[41px] relative size-full">
        <Container14 />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[64px] items-start justify-self-stretch relative row-2 self-start shrink-0" data-name="Container">
      <Container4 />
      <Container8 />
      <BackgroundBorderShadow />
    </div>
  );
}

function Section() {
  return (
    <div className="gap-x-[48px] gap-y-[48px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[__492.39px_1596.50px] relative shrink-0 w-full" data-name="Section">
      <Margin />
      <Container3 />
    </div>
  );
}

function Container19() {
  return (
    <div className="h-[11.05px] relative shrink-0 w-[8.75px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.74996 11.0496">
        <g id="Container">
          <path d={svgPaths.p37f16f58} fill="var(--fill-0, #CBC6BE)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col items-center pl-[3.07px] pr-[3.08px] relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal h-[30px] justify-center leading-[0] relative shrink-0 text-[#cbc6be] text-[10px] text-center tracking-[3px] uppercase w-[309.83px]">
        <p className="leading-[15px] mb-0">AUTENTICIDAD PROTEGIDA POR SANTUARIO</p>
        <p className="leading-[15px]">DIGITAL</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
        <Container19 />
        <Container20 />
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="opacity-60 relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <div className="flex flex-col font-['Noto_Serif:Display_Regular',sans-serif] font-normal h-[24px] justify-center leading-[0] relative shrink-0 text-[#45474d] text-[16px] text-center w-[246.14px]" style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}>
          <p className="leading-[24px]">Lo esencial es invisible a los ojos.</p>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start pt-[65px] relative shrink-0 w-full" data-name="Footer">
      <div aria-hidden="true" className="absolute border-[rgba(228,226,223,0.5)] border-solid border-t inset-0 pointer-events-none" />
      <Container18 />
      <Container21 />
    </div>
  );
}

function Main() {
  return (
    <div className="max-w-[1280px] relative shrink-0 w-full" data-name="Main">
      <div className="content-stretch flex flex-col gap-[128px] items-start max-w-[inherit] pb-[96px] pt-[128px] px-[24px] relative size-full">
        <div className="absolute bg-[#e9c176] blur-[40px] left-[-80px] opacity-15 rounded-[150px] size-[300px] top-[80px]" data-name="Background+Blur" />
        <div className="absolute bg-[#e9c176] blur-[40px] bottom-[160px] opacity-15 right-[-80px] rounded-[150px] size-[300px]" data-name="Background+Blur" />
        <Section />
        <Footer />
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="h-[18.346px] relative shrink-0 w-[18.615px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.6153 18.346">
        <g id="Container">
          <path d={svgPaths.p24de1c00} fill="var(--fill-0, #18253E)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Serif:Display_SemiBold',sans-serif] font-semibold h-[28px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[20px] tracking-[-0.5px] w-[163.41px]" style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}>
        <p className="leading-[28px]">Santuario Digital</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <Container23 />
      <Container24 />
    </div>
  );
}

function Header() {
  return (
    <div className="absolute backdrop-blur-[6px] bg-[rgba(251,249,246,0.8)] content-stretch flex items-center left-0 px-[24px] py-[32px] top-0 w-[390px]" data-name="Header">
      <Container22 />
    </div>
  );
}

function Container26() {
  return (
    <div className="h-[13.154px] relative shrink-0 w-[17px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.9999 13.1538">
        <g id="Container">
          <path d={svgPaths.p32ac6f00} fill="var(--fill-0, #18253E)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container27() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pl-[10.34px] pr-[10.36px] relative size-full">
        <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold h-[60px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[14px] text-center tracking-[0.7px] uppercase w-[88.28px]">
          <p className="leading-[20px] mb-0">RESPONDER</p>
          <p className="leading-[20px] mb-0">CON</p>
          <p className="leading-[20px]">GRATITUD</p>
        </div>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="backdrop-blur-[12px] bg-[rgba(255,255,255,0.8)] content-stretch flex gap-[12px] items-center px-[25px] py-[13px] relative rounded-[9999px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[rgba(228,226,223,0.5)] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_-0.02px_0_0] rounded-[9999px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]" data-name="Button:shadow" />
      <Container26 />
      <Container27 />
    </div>
  );
}

function Container25() {
  return (
    <div className="absolute bottom-[32px] content-stretch flex flex-col items-start left-[97.5px] w-[195px]" data-name="Container">
      <Button2 />
    </div>
  );
}

export default function VistaDelDestinatarioArg() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(251, 249, 246) 0%, rgb(251, 249, 246) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="Vista del Destinatario (Arg)">
      <Main />
      <Header />
      <Container25 />
    </div>
  );
}