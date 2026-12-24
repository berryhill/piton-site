/// <reference types="astro/client" />

declare namespace astroHTML.JSX {
  interface FormHTMLAttributes {
    toolname?: string | null;
    tooldescription?: string | null;
    toolautosubmit?: boolean | string | null;
  }

  interface InputHTMLAttributes {
    toolparamdescription?: string | null;
  }
}
