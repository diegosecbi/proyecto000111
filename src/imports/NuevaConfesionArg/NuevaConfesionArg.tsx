import svgPaths from "./svg-jdd53on4ny";
import imgImage from "./b86c13badede68191c047e7c457d453ec6706a36.png";
import imgPerfilDeUsuario from "./c9ef85d4fd1cd6696e512148aa31275b423350e7.png";

function Container1() {
  return (
    <div className="h-[12px] relative shrink-0 w-[13.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.5 12">
        <g id="Container">
          <path d={svgPaths.pbd14980} fill="var(--fill-0, #18253E)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold h-[16px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[12px] tracking-[2.4px] uppercase w-[169.22px]">
        <p className="leading-[16px]">PALABRAS NO DICHAS</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex gap-[8px] items-center opacity-60 relative shrink-0 w-full" data-name="Container">
      <Container1 />
      <Container2 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[672px] relative shrink-0 w-full" data-name="Heading 2">
      <div className="flex flex-col font-['Noto_Serif:Display_Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#18253e] text-[36px] w-full" style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}>
        <p className="leading-[45px] mb-0">¿Qué queda</p>
        <p className="leading-[45px] mb-0">guardado entre las</p>
        <p className="leading-[45px] mb-0">líneas de tu</p>
        <p className="leading-[45px]">historia?</p>
      </div>
    </div>
  );
}

function HeaderSection() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Header Section">
      <Container />
      <Heading1 />
    </div>
  );
}

function HeaderSectionMargin() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[48px] relative shrink-0 w-full" data-name="Header Section:margin">
      <HeaderSection />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Serif:Display_Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e4e2df] text-[20px] w-full" style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}>
        <p className="leading-[32.5px]">Escribí tu legado acá...</p>
      </div>
    </div>
  );
}

function Textarea() {
  return (
    <div className="relative shrink-0 w-full" data-name="Textarea">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pb-[181.5px] pt-[7px] px-[12px] relative size-full">
          <Container3 />
        </div>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#615e57] text-[10px] tracking-[1px] uppercase w-full">
        <p className="leading-[15px]">ESTADO</p>
      </div>
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[4px] relative shrink-0 w-full" data-name="Margin">
      <Container5 />
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[35.47px] relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold h-[32px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[12px] w-[87.58px]">
        <p className="leading-[16px] mb-0">Cifrado Privado</p>
        <p className="leading-[16px]">Activo</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Container">
      <div className="bg-[#e9c176] h-[8px] rounded-[9999px] shadow-[0px_0px_12px_0px_rgba(233,193,118,0.6)] shrink-0 w-[7.78px]" data-name="Background+Shadow" />
      <Container7 />
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[138.83px]" data-name="Container">
      <Margin1 />
      <Container6 />
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#615e57] text-[10px] tracking-[1px] uppercase w-full">
        <p className="leading-[15px] mb-0">ÚLTIMO</p>
        <p className="leading-[15px]">GUARDADO</p>
      </div>
    </div>
  );
}

function Margin2() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[4px] relative shrink-0 w-full" data-name="Margin">
      <Container9 />
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold h-[16px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[12px] w-[86.19px]">
        <p className="leading-[16px]">Hace instantes</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[86.19px]" data-name="Container">
      <Margin2 />
      <Container10 />
    </div>
  );
}

function WritingMetadata() {
  return (
    <div className="relative shrink-0" data-name="Writing Metadata">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center relative size-full">
        <Container4 />
        <div className="bg-[#e4e2df] h-[32px] shrink-0 w-[0.97px]" data-name="Vertical Divider" />
        <Container8 />
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="h-[13.333px] relative shrink-0 w-[18.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3333 13.3333">
        <g id="Container">
          <path d={svgPaths.p1e861900} fill="var(--fill-0, #18253E)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[60px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[14px] text-center w-[61.91px]">
        <p className="leading-[20px] mb-0">Asignar</p>
        <p className="leading-[20px] mb-0">a</p>
        <p className="leading-[20px]">Guardián</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="-translate-y-1/2 absolute bg-[#e4e2df] content-stretch flex gap-[8px] items-center justify-center left-0 px-[24px] py-[12px] right-[140.09px] rounded-[12px] top-1/2" data-name="Button">
      <Container11 />
      <Container12 />
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[17.5px] relative shrink-0 w-[13.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 17.5">
        <g id="Container">
          <path d={svgPaths.p2eed4060} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[40px] justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white w-[89.26px]">
        <p className="leading-[20px] mb-0">Cifrar</p>
        <p className="leading-[20px]">Pensamiento</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex gap-[8px] items-center justify-center left-[149.91px] px-[32px] py-[12px] right-[-53.18px] rounded-[12px] top-1/2" style={{ backgroundImage: "linear-gradient(160.554deg, rgb(24, 37, 62) 0%, rgb(46, 59, 85) 100%)" }} data-name="Button">
      <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[12px] shadow-[0px_10px_15px_-3px_rgba(24,37,62,0.1),0px_4px_6px_-4px_rgba(24,37,62,0.1)]" data-name="Button:shadow" />
      <Container13 />
      <Container14 />
    </div>
  );
}

function Actions() {
  return (
    <div className="h-[84px] relative shrink-0 w-full" data-name="Actions">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Button />
        <Button1 />
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="content-stretch flex flex-col items-start justify-between pt-[33px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[rgba(228,226,223,0.3)] border-solid border-t inset-0 pointer-events-none" />
      <WritingMetadata />
      <Actions />
    </div>
  );
}

function Margin() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[32px] relative shrink-0 w-full" data-name="Margin">
      <HorizontalBorder />
    </div>
  );
}

function Background() {
  return (
    <div className="bg-white min-h-[500px] relative rounded-[12px] shrink-0 w-full" data-name="Background">
      <div className="content-stretch flex flex-col items-start min-h-[inherit] p-[32px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[12px] shadow-[0px_32px_64px_-12px_rgba(24,37,62,0.06)]" data-name="Overlay+Shadow" />
        <Textarea />
        <Margin />
      </div>
    </div>
  );
}

function ContextualNote() {
  return (
    <div className="relative shrink-0 w-full" data-name="Contextual Note">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center px-[8px] relative size-full">
          <div className="flex flex-col font-['Noto_Serif:Display_Regular',sans-serif] font-normal h-[40px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[14px] text-center w-[265.2px]" style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}>
            <p className="leading-[20px] mb-0">{`"Las palabras que no se dicen pesan. Acá`}</p>
            <p className="leading-[20px]">{`encuentran su ancla."`}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContextualNoteMargin() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[16px] relative shrink-0 w-full" data-name="Contextual Note:margin">
      <ContextualNote />
    </div>
  );
}

function EditorContainer() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Editor Container">
      <div className="absolute bg-size-[512px_512px] bg-top-left inset-0 opacity-20 rounded-[12px]" style={{ backgroundImage: `url('${imgImage}')` }} data-name="Image" />
      <Background />
      <ContextualNoteMargin />
    </div>
  );
}

function MainContentCanvas() {
  return (
    <div className="max-w-[896px] relative shrink-0 w-full" data-name="Main Content Canvas">
      <div className="content-stretch flex flex-col items-start max-w-[inherit] px-[24px] relative size-full">
        <HeaderSectionMargin />
        <EditorContainer />
      </div>
    </div>
  );
}

function Container16() {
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
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 1">
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold h-[32px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[24px] tracking-[-0.6px] w-[190.67px]">
        <p className="leading-[32px]">Digital Sanctuary</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container">
      <Container16 />
      <Heading />
    </div>
  );
}

function PerfilDeUsuario() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Perfil de usuario">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgPerfilDeUsuario} />
      </div>
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#e4e2df] content-stretch flex items-center justify-center overflow-clip relative rounded-[9999px] shrink-0 size-[40px]" data-name="Background">
      <PerfilDeUsuario />
    </div>
  );
}

function HeaderTopAppBar() {
  return (
    <div className="absolute backdrop-blur-[12px] bg-[rgba(251,249,246,0.8)] content-stretch flex items-center justify-between left-0 px-[24px] py-[16px] top-0 w-[390px]" data-name="Header - TopAppBar">
      <Container15 />
      <Background1 />
    </div>
  );
}

function Container18() {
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

function Margin3() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-0.211px] pt-[4px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[17px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[11px] tracking-[1.1px] uppercase w-[66.2px]">
        <p className="leading-[16.5px]">REFLEXIÓN</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center opacity-60 pb-[0.211px] relative" data-name="Container">
      <Container18 />
      <Margin3 />
    </div>
  );
}

function ContainerCssTransform() {
  return (
    <div className="content-stretch flex flex-col h-[60.5px] items-start justify-center py-[9.11px] relative shrink-0" data-name="Container:css-transform">
      <div className="flex h-[38.275px] items-center justify-center relative shrink-0 w-[62.89px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "43" } as React.CSSProperties}>
        <div className="flex-none scale-x-95 scale-y-95">
          <Container17 />
        </div>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="h-[16px] mb-[-0.211px] relative shrink-0 w-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 16">
        <g id="Container">
          <path d={svgPaths.p1b961100} fill="var(--fill-0, #18253E)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Margin4() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-0.211px] pt-[4px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[17px] justify-center leading-[0] relative shrink-0 text-[#18253e] text-[11px] tracking-[1.1px] uppercase w-[70.653px]">
        <p className="leading-[16.5px]">CONFESIÓN</p>
      </div>
    </div>
  );
}

function Background2() {
  return (
    <div className="bg-[#e4e2df] content-stretch flex flex-col items-center justify-center pb-[8.211px] pt-[8px] px-[20px] relative rounded-[9999px]" data-name="Background">
      <Container19 />
      <Margin4 />
    </div>
  );
}

function BackgroundCssTransform() {
  return (
    <div className="content-stretch flex flex-col h-[60.5px] items-start justify-center pl-[0.81px] py-[1.51px] relative shrink-0" data-name="Background:css-transform">
      <div className="flex h-[50.15px] items-center justify-center relative shrink-0 w-[105.12px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "43" } as React.CSSProperties}>
        <div className="flex-none scale-x-95 scale-y-95">
          <Background2 />
        </div>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="h-[20px] mb-[-0.211px] relative shrink-0 w-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
        <g id="Container">
          <path d={svgPaths.p15aec574} fill="var(--fill-0, #615E57)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Margin5() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-0.211px] pt-[4px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[17px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[11px] tracking-[1.1px] uppercase w-[78.505px]">
        <p className="leading-[16.5px]">GUARDIANES</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center opacity-60 pb-[0.211px] relative" data-name="Container">
      <Container21 />
      <Margin5 />
    </div>
  );
}

function ContainerCssTransform1() {
  return (
    <div className="content-stretch flex flex-col h-[60.5px] items-start justify-center pl-[1.11px] py-[9.11px] relative shrink-0" data-name="Container:css-transform">
      <div className="flex h-[38.75px] items-center justify-center relative shrink-0 w-[74.58px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "43" } as React.CSSProperties}>
        <div className="flex-none scale-x-95 scale-y-95">
          <Container20 />
        </div>
      </div>
    </div>
  );
}

function Container23() {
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

function Margin6() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-0.211px] pt-[4px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium h-[17px] justify-center leading-[0] relative shrink-0 text-[#615e57] text-[11px] tracking-[1.1px] uppercase w-[64.663px]">
        <p className="leading-[16.5px]">CÁPSULAS</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center opacity-60 pb-[0.211px] relative" data-name="Container">
      <Container23 />
      <Margin6 />
    </div>
  );
}

function ContainerCssTransform2() {
  return (
    <div className="content-stretch flex flex-col h-[60.5px] items-start justify-center py-[9.11px] relative shrink-0" data-name="Container:css-transform">
      <div className="flex h-[38.75px] items-center justify-center relative shrink-0 w-[61.43px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "43" } as React.CSSProperties}>
        <div className="flex-none scale-x-95 scale-y-95">
          <Container22 />
        </div>
      </div>
    </div>
  );
}

function BottomNavBar() {
  return (
    <div className="absolute backdrop-blur-[12px] bg-[rgba(251,249,246,0.8)] bottom-0 content-stretch flex gap-[13.1px] items-center left-0 pl-[22.39px] pr-[22.41px] py-[12px] shadow-[0px_-4px_24px_0px_rgba(24,37,62,0.06)] w-[390px]" data-name="BottomNavBar">
      <ContainerCssTransform />
      <BackgroundCssTransform />
      <ContainerCssTransform1 />
      <ContainerCssTransform2 />
    </div>
  );
}

export default function NuevaConfesionArg() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[128px] pt-[96px] relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(251, 249, 246) 0%, rgb(251, 249, 246) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="Nueva Confesión (Arg)">
      <MainContentCanvas />
      <div className="absolute bg-[#e9c176] blur-[50px] bottom-[-160px] left-[-160px] opacity-10 rounded-[9999px] size-[384px]" data-name="Decorative Element: Peace of Mind Pulse" />
      <HeaderTopAppBar />
      <BottomNavBar />
    </div>
  );
}