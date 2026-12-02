function applyFormat(
  template: string,
  year: number,
  sequence: number,
  prefix?: string
): string {
  const paddedSeq = String(sequence).padStart(4, "0");
  let output = template
    .replace(/\{YEAR\}/g, String(year))
    .replace(/\{SEQ\}/g, paddedSeq);
  if (prefix !== undefined) {
    output = output.replace(/\{PREFIX\}/g, prefix);
  }
  return output;
}

export function generateStudentId(
  year: number,
  sequence: number,
  format = "STU-{YEAR}-{SEQ}"
): string {
  return applyFormat(format, year, sequence);
}

export function generateReceiptNo(
  year: number,
  sequence: number,
  format = "RCP-{YEAR}-{SEQ}"
): string {
  return applyFormat(format, year, sequence);
}

export function generateApplicationNo(
  year: number,
  sequence: number,
  format = "ADM-{YEAR}-{SEQ}"
): string {
  return applyFormat(format, year, sequence);
}

export function generateEmployeeId(
  prefix: "TCH" | "STF",
  year: number,
  sequence: number,
  format = "{PREFIX}-{YEAR}-{SEQ}"
): string {
  return applyFormat(format, year, sequence, prefix);
}

export function generateCertificateNo(
  prefix: string,
  year: number,
  sequence: number,
  format = "{PREFIX}-{YEAR}-{SEQ}"
): string {
  return applyFormat(format, year, sequence, prefix);
}
