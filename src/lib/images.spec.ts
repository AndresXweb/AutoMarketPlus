describe("compressImageFile (camino feliz mockeado)", () => {
  it("comprime una imagen válida", async () => {
    const file = new File(["fake"], "foto.jpg", { type: "image/jpeg" });

    // Mock mínimo de Image + canvas en jsdom
    const originalImage = global.Image;
    class FakeImage {
      width = 2000;
      height = 1000;
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      set src(_: string) {
        queueMicrotask(() => this.onload?.());
      }
    }
    // @ts-expect-error mock
    global.Image = FakeImage;

    const originalCreate = URL.createObjectURL;
    const originalRevoke = URL.revokeObjectURL;
    URL.createObjectURL = () => "blob:mock";
    URL.revokeObjectURL = () => {};

    const fakeCtx = {
      drawImage: () => {},
    };
    const originalGetContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = (() => fakeCtx) as any;
    const originalToDataURL = HTMLCanvasElement.prototype.toDataURL;
    HTMLCanvasElement.prototype.toDataURL = () =>
      "data:image/jpeg;base64," + "x".repeat(600);

    try {
      const { compressImageFile } = await import("./images");
      const out = await compressImageFile(file, 1400, 0.72);
      expect(out.startsWith("data:image/jpeg")).toBe(true);
      expect(out.length).toBeGreaterThan(500);
    } finally {
      global.Image = originalImage;
      URL.createObjectURL = originalCreate;
      URL.revokeObjectURL = originalRevoke;
      HTMLCanvasElement.prototype.getContext = originalGetContext;
      HTMLCanvasElement.prototype.toDataURL = originalToDataURL;
    }
  });
});