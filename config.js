/* ---------------------------------------------------------------
   Meltwater settings. Edit this file to change the pond's pictures.

   1. Put the picture in the "images" folder.
   2. Write its path in the list below. Each list can hold several
      pictures, and the pond takes turns using them.
   3. Save. An empty list [] brings back the version drawn in code.

   Use PNG or WebP with a transparent background, seen from above.
   Fish and swans should face UP. Branches: stem end on the left.
   --------------------------------------------------------------- */
window.MELTWATER = {
  images: {
    background: "",
    fish:   ["fish1.webp", "fish3.webp", "fish2.webp", "fish4.webp"],
    lily:   ["lily3.webp", "lily2.webp", "lily4.webp", "lily1.webp"],
    swan:   ["swan2.webp", "swan1.webp"],
    pearl:  ["pearl1.webp", "pearl2.webp"],
    bubble: ["bubble1.webp", "bubble2.webp"],
    shell:  ["shell1.webp", "shell2.webp"],
    lotus:  [],
    branch: []
  },
  // How strongly things react to the mouse. 1 is normal, 0.5 is calmer, 2 is livelier.
  mouse: 1.6,
  // Your repository address. Left empty, it is worked out on GitHub Pages.
  repo: ""
};
