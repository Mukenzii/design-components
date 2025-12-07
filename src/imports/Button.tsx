import svgPaths from "./svg-p1tkaq66yi";

function Component() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="component">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_1_3852)" id="component">
          <g id="Vector">
            <path d={svgPaths.p3abe400} fill="var(--fill-0, white)" />
            <path d={svgPaths.p3cc7600} fill="var(--fill-0, white)" />
            <path d={svgPaths.p3d28b580} fill="var(--fill-0, white)" />
            <path d={svgPaths.p3f5a0a00} fill="var(--fill-0, white)" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_3852">
            <rect fill="white" height="24" width="24" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex gap-[8px] items-center leading-[0] not-italic px-[8px] py-0 relative shrink-0 text-[16px] text-center text-nowrap" data-name="Label">
      <div className="flex flex-col font-['Inter_Display:Medium',sans-serif] justify-center relative shrink-0 text-white">
        <p className="leading-[24px] text-nowrap whitespace-pre">Button</p>
      </div>
      <div className="flex flex-col font-['Inter_Display:Regular',sans-serif] justify-center relative shrink-0 text-[rgba(255,255,255,0.72)] tracking-[-0.25px]">
        <p className="leading-[24px] text-nowrap whitespace-pre">Description</p>
      </div>
    </div>
  );
}

export default function Button() {
  return (
    <div className="relative rounded-[9999px] size-full" data-name="Button" style={{ backgroundImage: "linear-gradient(rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0) 100%), linear-gradient(90deg, rgb(247, 42, 86) 0%, rgb(247, 42, 86) 100%)" }}>
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center overflow-clip p-[8px] relative size-full">
          <Component />
          <Label />
          <Component />
        </div>
      </div>
      <div className="absolute inset-0 pointer-events-none shadow-[0px_-1px_1px_0px_inset_rgba(16,16,18,0.12)]" />
    </div>
  );
}