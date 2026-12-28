// The animated region sits on an opaque canvas. No frame needs the previous
// one to be erased first. Keep the previous frame visible between paints,
// including on decoders that present a clear before drawing the new frame.
export function retainFrames(webp) {
  if (webp.toString("ascii", 8, 12) !== "WEBP") throw Error("Expected WebP");
  for (let i = 12; i + 8 <= webp.length; ) {
    const chunk = webp.toString("ascii", i, i + 4);
    const size = webp.readUInt32LE(i + 4);
    if (chunk === "ANMF" && size >= 16) webp[i + 8 + 15] &= ~1;
    if (chunk === "ANIM" && size >= 6) webp.writeUInt32LE(0, i + 8);
    i += 8 + size + (size % 2);
  }
  return webp;
}
