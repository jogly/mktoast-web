/// <reference types="vite/client" />

declare module "*&as=srcset" {
  const src: string;
  export default src;
}

declare module "*&as=metadata" {
  const meta: { src: string; width: number; height: number; format: string };
  export default meta;
}

declare module "*&imagetools" {
  const src: string;
  export default src;
}

declare module "*.md?raw" {
  const content: string;
  export default content;
}
