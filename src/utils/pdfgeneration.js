import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";
import { certificateHTML } from "../templates/certificatetemplate.js";

export const generateCertificatePDF = async (data) => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  const html = certificateHTML(data);
  await page.setContent(html, { waitUntil: "networkidle0" });

  const fileName = `certificate-${data.certificateId}.pdf`;
  const outputPath = path.join("certificates", fileName);

  if (!fs.existsSync("certificates")) {
    fs.mkdirSync("certificates");
  }

  await page.pdf({
    path: outputPath,
    format: "A4",
    printBackground: true
  });

  await browser.close();

  return `/certificates/${fileName}`;
};
