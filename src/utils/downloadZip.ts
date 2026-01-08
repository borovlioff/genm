import JSZip from "jszip";
import { saveAs } from "file-saver";

export async function downloadZip(files: Array<{ title: string; code: string }>, zipName = "project.zip") {
  const zip = new JSZip();
  files.forEach(file => zip.file(file.title, file.code));
  saveAs(await zip.generateAsync({ type: "blob" }), zipName);
}