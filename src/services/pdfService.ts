// PDF generation + sharing for Passport, Stats, Match Day Prep, Evaluation, Lineup, etc.
// Renders an HTML template to a PDF on-device with expo-print, then hands it to the
// system share sheet (which includes "Save to Files" / "Download" and email).
// No data leaves the device unless the user explicitly shares.
import * as FileSystem from "expo-file-system/legacy";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";
import { Alert, Platform, Share } from "react-native";
import { shell } from "./pdfTemplates";

const PDF_DIR = `${FileSystem.cacheDirectory}touches-pdf/`;

function safeFilename(title: string): string {
  const slug = title
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return `${slug || "touches-export"}.pdf`;
}

async function ensureDir(): Promise<void> {
  const info = await FileSystem.getInfoAsync(PDF_DIR);
  if (!info.exists) {
    await FileSystem.makeDirectoryAsync(PDF_DIR, { intermediates: true });
  }
}

/** Produce a readable file:// path to a freshly written PDF (with a friendly name). */
async function writePdfFile(title: string, printedUri: string, base64?: string): Promise<string> {
  await ensureDir();
  const dest = `${PDF_DIR}${safeFilename(title)}`;
  // Remove a previous export with the same name so the share sheet picks up new content.
  try {
    const prev = await FileSystem.getInfoAsync(dest);
    if (prev.exists) await FileSystem.deleteAsync(dest, { idempotent: true });
  } catch {
    /* ignore */
  }
  if (base64) {
    await FileSystem.writeAsStringAsync(dest, base64, { encoding: FileSystem.EncodingType.Base64 });
  } else {
    await FileSystem.copyAsync({ from: printedUri, to: dest });
  }
  return dest;
}

/**
 * Render `body` (HTML fragment) inside the FA-branded shell and export it as a PDF.
 * Opens the share sheet so the user can save to Files/Downloads or email it.
 */
export async function exportPdf(title: string, body: string): Promise<void> {
  try {
    const printed = await Print.printToFileAsync({
      html: shell(title, body),
      base64: Platform.OS === "android",
    });

    const fileUri = await writePdfFile(title, printed.uri, Platform.OS === "android" ? printed.base64 : undefined);

    if (!(await Sharing.isAvailableAsync())) {
      Alert.alert("Saved", `PDF created:\n${fileUri}`);
      return;
    }

    await Sharing.shareAsync(fileUri, {
      mimeType: "application/pdf",
      dialogTitle: title,
      UTI: "com.adobe.pdf",
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not create or share the PDF.";
    Alert.alert("PDF export failed", message);
  }
}

export async function shareText(message: string): Promise<void> {
  try {
    await Share.share({ message });
  } catch {
    /* user cancelled */
  }
}
