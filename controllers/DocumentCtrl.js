const multer = require('multer');
const fs = require('fs');
const path = require('path');
const { PDFDocument } = require('pdf-lib');
const libre = require('libreoffice-convert');
const { upload, storageFolder } = require('../services/DocumentStoreService')
require('dotenv').config();
const puppeteer = require('puppeteer');
const AgreementFilesService = require('../services/AgreementFilesService');

class DocumentController {


    // Use this middleware in your route
    static uploadMiddleware = upload.single('file');


    static async uploadDocument(req, res) {

        const file = req.file;
        if (!file) return res.status(400).send('No file uploaded');

        const ext = path.extname(file.originalname).toLowerCase();

        if (ext === '.pdf') {
            return res.send({ statusCode: 201, filename: file.filename });
        }

        const inputPath = path.resolve(file.path);
        const outputFilename = file.filename.replace(/\.(docx|doc)$/i, '.pdf');

        try {
            // const fileBuf = fs.readFileSync(inputPath);
            // const pdfBuf = await new Promise((resolve, reject) => {
            //     libre.convert(fileBuf, '.pdf', undefined, (err, done) => {
            //         if (err) reject(err);
            //         else resolve(done);
            //     });
            // });

            // fs.writeFileSync(outputPath, pdfBuf);
            // fs.unlink(inputPath, (err) => {
            //     if (err) {
            //         console.error('Error deleting the file:', err);
            //     } else {
            //         //   console.log('Original .doc file deleted successfully.');
            //     }
            // });
            // return res.send({ statusCode: 201, filename: outputFilename });

            const fileBuf = fs.readFileSync(inputPath);
            const pdfBuf = await new Promise((resolve, reject) => {
                libre.convert(fileBuf, '.pdf', undefined, (err, done) => {
                    if (err) reject(err);
                    else resolve(done);
                });
            });

            fs.unlinkSync(inputPath);

            // Set headers to return the PDF as a Blob
            res.setHeader('Content-Type', 'application/pdf');
            res.setHeader('Content-Disposition', `inline; filename="${outputFilename}"`);
            res.setHeader('Access-Control-Expose-Headers', 'Content-Disposition');
            res.end(pdfBuf);
        } catch (err) {
            return res.status(500).send('Conversion failed.');
        }

    }



    static async getDocument(req, res) {

        const filename = req.headers.filename;
        const filePath = path.join(process.cwd(), process.env.FILESTORAGEFOLDER, filename);

        res.sendFile(filePath, (err) => {
            if (err) {
                return res.status(500).json({ statusCode: 500, message: 'File not found', error: err });
            }
        });

    }


    static async generatePdf(req, res) {

        const { fullHTMLContent, agr_id } = req.body;

        if (!fullHTMLContent) return res.status(400).send('HTML content is missing');

        try {
            const browser = await puppeteer.launch({
                headless: 'new',
                args: ['--no-sandbox', '--disable-setuid-sandbox'],
            });
            const page = await browser.newPage();
            await page.setContent(fullHTMLContent, { waitUntil: 'networkidle0' });

            const pdfBuffer = await page.pdf({
                format: 'A4',
                printBackground: true,
                margin: {
                    top: '2mm',
                    right: '2mm',
                    bottom: '2mm',
                    left: '2mm',
                },
            });

            await browser.close();

            if (agr_id) {
                const existingFiles = await AgreementFilesService.getAgreementFilesList(agr_id);
                const mergedPdf = await PDFDocument.create();

                // Load and add the generated PDF first
                const generatedPdfDoc = await PDFDocument.load(pdfBuffer);
                const generatedPages = await mergedPdf.copyPages(generatedPdfDoc, generatedPdfDoc.getPageIndices());
                generatedPages.forEach((page) => mergedPdf.addPage(page));

                // Loop through all existing files and add their pages
                if (existingFiles.length > 0) {
                    for (const file of existingFiles) {
                        const existingPdfBuffer = file.blob_cnt;

                        // Ensure buffer is valid before loading
                        if (existingPdfBuffer) {
                            const existingPdfDoc = await PDFDocument.load(existingPdfBuffer);
                            const existingPages = await mergedPdf.copyPages(existingPdfDoc, existingPdfDoc.getPageIndices());
                            existingPages.forEach((page) => mergedPdf.addPage(page));
                        }
                    }
                }

                const finalPdfBuffer = await mergedPdf.save();

                res.set({
                    'Content-Type': 'application/pdf',
                    'Content-Disposition': 'attachment; filename=document.pdf',
                    'Content-Length': finalPdfBuffer.length,
                });

                res.end(finalPdfBuffer);
            } else {

                res.set({
                    'Content-Type': 'application/pdf',
                    'Content-Disposition': 'attachment; filename=document.pdf',
                    'Content-Length': pdfBuffer.length,
                });

                res.end(pdfBuffer);

            }

        } catch (err) {
            console.error('PDF generation failed:', err);
            res.status(500).send('Failed to generate PDF');
        }

    }


}

module.exports = DocumentController;
