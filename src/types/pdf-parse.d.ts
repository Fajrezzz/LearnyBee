declare module 'pdf-parse' {
  interface PdfParseResult {
    text: string;
    numpages: number;
    info?: Record<string, unknown>;
  }
  interface PdfParse {
    (buffer: Buffer): Promise<PdfParseResult>;
  }
  const pdfParse: PdfParse;
  export default pdfParse;
}
