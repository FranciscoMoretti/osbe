# Factory hero artwork

`factory-machine.webp` is the standalone machine and empty conveyor used by
the website hero. It is 1060 × 940 pixels, approximately 49 KB, and has a white
background matching the website. The five output icons are canonical SVGs
rendered by React; they are not baked into this image.

The illustration was produced with the built-in ImageGen tool from the approved
conveyor mockup. Transparent output attempts returned a visible checkerboard,
so the final asset uses the approved white background.

Final edit prompt:

> Replace only the gray-and-white checkerboard background with a uniform pure
> white background (#FFFFFF). Preserve the navy machine, paper brief, dark glass
> window, feet, empty conveyor belt, metal rails, rollers, camera angle,
> proportions, placement, lighting, and subject detail. Keep the belt empty.
> No checkerboard, gray tint, cream, gradient, backdrop seam, texture, border,
> vignette, extension icons, labels, watermark, page UI, or new objects.
> A restrained contact shadow beneath the machine and conveyor is allowed.

The result was cropped to the standalone object and compressed with Sharp WebP
quality 88. Keep the image dimensions and conveyor coordinate system synchronized
with `FactoryMachine` and its CSS when replacing the artwork.
