const {
  app,
  BrowserWindow,
  Menu,
  shell,
  ipcMain,
  dialog,
} = require("electron");

const path = require("path");

app.setName("Tropical Ceylon Voyages");

require("dotenv").config({
  path: path.join(__dirname, ".env"),
});

const nodemailer = require("nodemailer");

const log = require("electron-log/main");

log.initialize();

// Save logs in the application's user data folder.
log.transports.file.resolvePathFn = () =>
  path.join(
    app.getPath("userData"),
    "logs",
    "main.log"
  );

// Keep up to 5 MB per log file.
log.transports.file.maxSize = 5 * 1024 * 1024;

// Save INFO and higher-level messages.
log.transports.file.level = "info";

// Show detailed logs in the terminal during development only.
log.transports.console.level = app.isPackaged
  ? false
  : "debug";

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,

    minWidth: 1100,
    minHeight: 700,

    title: "Tropical Ceylon Voyages",

    autoHideMenuBar: true,

    icon: path.join(__dirname, "assets", "app-icon.png"),

    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  Menu.setApplicationMenu(null);
 
  // Start maximized
  mainWindow.maximize();

  const isDev = !app.isPackaged;

  if (isDev) {
    mainWindow.loadURL("http://localhost:5175");
  } else {
    mainWindow.loadFile(
      path.join(__dirname, "../dist/index.html")
    );
  }

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);

    return {
      action: "deny",
    };
  });

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

// =========================================================
// PDF GENERATION
// =========================================================

ipcMain.handle(
  "voucher:generate-pdf",
  async (event, reservationId, emailOptions = null) => {
    let printWindow = null;

    const operationType = emailOptions ? "EMAIL" : "PDF";
    const startedAt = new Date().toISOString();

    log.info(
      `[Voucher ${operationType}] Started | Reservation ID: ${reservationId} | Time: ${startedAt}`
    );

    try {
      const numericReservationId =
        Number(reservationId);

      if (
        !Number.isInteger(numericReservationId) ||
        numericReservationId <= 0
      ) {
        throw new Error(
          "Invalid reservation ID."
        );
      }

      const parentWindow =
        BrowserWindow.fromWebContents(
          event.sender
        );

      if (!parentWindow) {
        throw new Error(
          "Could not find the main Electron window."
        );
      }

      /*
       * IMPORTANT:
       * Use exactly the same Electron session
       * as the logged-in application window.
       */
      const sharedSession =
        parentWindow.webContents.session;

      printWindow = new BrowserWindow({
        width: 1000,
        height: 1300,

        show: !emailOptions,

        webPreferences: {
          session: sharedSession,

          preload: path.join(
            __dirname,
            "preload.cjs"
          ),

          contextIsolation: true,
          nodeIntegration: false,
        },
      });

      const isDev = !app.isPackaged;

      const printUrl = isDev
        ? `http://localhost:5175/voucher-print/${numericReservationId}`
        : null;

      if (isDev) {
        await printWindow.loadURL(
          printUrl
        );
      } else {
        await printWindow.loadFile(
          path.join(
            __dirname,
            "../dist/index.html"
          ),
          {
            hash:
              `/voucher-print/${numericReservationId}`,
          }
        );
      }

      /*
       * Wait for VoucherPrint.tsx to tell
       * Electron that Supabase data has
       * loaded and PrintableVoucher rendered.
       */
      await printWindow.webContents
        .executeJavaScript(`
          new Promise((resolve, reject) => {
            const startedAt = Date.now();

            const check = () => {
              const root =
                document.documentElement;

              const ready =
                root.getAttribute(
                  "data-voucher-ready"
                );

              const failed =
                root.getAttribute(
                  "data-voucher-error"
                );

              if (failed === "true") {
                reject(
                  new Error(
                    "Voucher renderer reported an error."
                  )
                );

                return;
              }

              if (
                ready === "true" &&
                document.querySelector(
                  ".print-voucher"
                )
              ) {
                resolve(true);

                return;
              }

              if (
                Date.now() - startedAt >
                15000
              ) {
                reject(
                  new Error(
                    "Voucher renderer timed out."
                  )
                );

                return;
              }

              setTimeout(
                check,
                100
              );
            };

            check();
          });
        `);

      /*
       * Wait for fonts.
       */
      await printWindow.webContents
        .executeJavaScript(`
          document.fonts
            ? document.fonts.ready.then(
                () => true
              )
            : Promise.resolve(true);
        `);

      /*
       * Wait for ALL voucher images.
       */
      await printWindow.webContents
        .executeJavaScript(`
          Promise.all(
            Array.from(
              document.images
            ).map((image) => {
              if (
                image.complete &&
                image.naturalWidth > 0
              ) {
                return Promise.resolve();
              }

              return new Promise(
                (resolve) => {
                  image.addEventListener(
                    "load",
                    resolve,
                    {
                      once: true,
                    }
                  );

                  image.addEventListener(
                    "error",
                    resolve,
                    {
                      once: true,
                    }
                  );
                }
              );
            })
          ).then(() => true);
        `);

      /*
       * Force the voucher to be visible in
       * print media.
       */
      await printWindow.webContents
        .executeJavaScript(`
          (() => {
            const voucher =
              document.querySelector(
                ".print-voucher"
              );

            if (!voucher) {
              throw new Error(
                "Printable voucher element was not found."
              );
            }

            voucher.style.display =
              "block";

            voucher.style.visibility =
              "visible";

            voucher.style.opacity =
              "1";

            return {
              textLength:
                voucher.innerText.length,

              width:
                voucher.getBoundingClientRect()
                  .width,

              height:
                voucher.getBoundingClientRect()
                  .height
            };
          })();
        `);

      /*
       * Force Chromium to calculate the
       * print layout.
       */
      await printWindow.webContents
        .executeJavaScript(`
          new Promise((resolve) => {
            requestAnimationFrame(() => {
              requestAnimationFrame(
                () => resolve(true)
              );
            });
          });
        `);

      await new Promise(
        (resolve) =>
          setTimeout(
            resolve,
            500
          )
      );

      /*
       * Generate actual PDF.
       */
      const pdfBuffer =
        await printWindow.webContents
          .printToPDF({
            printBackground: true,

            landscape: false,

            pageSize: "Letter",

            preferCSSPageSize: true,

            margins: {
              top: 0,
              bottom: 0,
              left: 0,
              right: 0,
            },
          });

          log.info(
            `[Voucher PDF] Generated successfully | Reservation ID: ${numericReservationId}`
          );

          
          // Send the generated PDF through Gmail SMTP when requested.
          if (emailOptions) {
            const recipient = String(emailOptions.to || "").trim();
            const subject = String(emailOptions.subject || "").trim();
            const message = String(emailOptions.text || "");

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)) {
              throw new Error("Please enter a valid recipient email address.");
            }

            if (!subject) {
              throw new Error("The email subject is required.");
            }

            const gmailUser = process.env.GMAIL_USER;
            const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;

            if (!gmailUser || !gmailAppPassword) {
              throw new Error(
                "Gmail SMTP is not configured. Check electron/.env."
              );
            }

            const transporter = nodemailer.createTransport({
              service: "gmail",
              auth: {
                user: gmailUser,
                pass: gmailAppPassword.replace(/\s/g, ""),
              },
            });

            const fileName = `TCV-Voucher-${numericReservationId}.pdf`;

            const info = await transporter.sendMail({
              from: gmailUser,
              to: recipient,
              subject,
              text: message,
              attachments: [
                {
                  filename: fileName,
                  content: pdfBuffer,
                  contentType: "application/pdf",
                },
              ],
            });

            log.info(
              `[Voucher EMAIL] Sent successfully | Reservation ID: ${numericReservationId} | Message ID: ${info.messageId}`
            );

            return {
              success: true,
              sent: true,
              fileName,
              messageId: info.messageId,
            };
          }

      /*
       * TEMPORARY:
       * Save dialog only while we're
       * verifying the generated PDF.
       */
      const {
        canceled,
        filePath,
      } =
        await dialog.showSaveDialog(
          parentWindow,
          {
            title:
              "Save Voucher PDF",

            defaultPath:
              path.join(
                app.getPath(
                  "downloads"
                ),

                `TCV-Voucher-${numericReservationId}.pdf`
              ),

            filters: [
              {
                name:
                  "PDF Document",

                extensions: [
                  "pdf",
                ],
              },
            ],
          }
        );

      if (
        canceled ||
        !filePath
      ) {
        return {
          success: false,
          cancelled: true,
        };
      }

      const fs =
        require("fs");

      fs.writeFileSync(
        filePath,
        pdfBuffer
      );

      log.info(
        `[Voucher PDF] Saved successfully | Reservation ID: ${numericReservationId}`
      );

      return {
        success: true,

        data:
          Array.from(
            pdfBuffer
          ),

        fileName:
          path.basename(
            filePath
          ),

        filePath,
      };
    } catch (error) {
      log.error(
        `[Voucher ${operationType}] Failed | Reservation ID: ${reservationId}`,
        error
      );

      return {
        success: false,

        error:
          error instanceof Error
            ? error.message
            : "Failed to generate voucher PDF.",
      };
    } finally {
      if (
        printWindow &&
        !printWindow.isDestroyed()
      ) {
        printWindow.destroy();
      }
    }
  }
);

// =========================================================
// VOUCHER PREVIEW AND PRINT LOGGING
// =========================================================

ipcMain.on(
  "voucher:log-event",
  (event, eventType, reservationId) => {
    const allowedEvents = [
      "Preview Opened",
      "Print Dialog Requested",
    ];

    const numericReservationId = Number(reservationId);

    if (
      !allowedEvents.includes(eventType) ||
      !Number.isInteger(numericReservationId) ||
      numericReservationId <= 0
    ) {
      return;
    }

    log.info(
      `[Voucher] ${eventType} | Reservation ID: ${numericReservationId}`
    );
  }
);

// =========================================================
// OPEN APPLICATION LOGS FOLDER
// =========================================================

ipcMain.handle("app:open-logs-folder", async () => {
  try {
    const logFilePath = log.transports.file.getFile().path;
    const logsFolder = path.dirname(logFilePath);

    const errorMessage = await shell.openPath(logsFolder);

    if (errorMessage) {
      throw new Error(errorMessage);
    }

    return { success: true };
  } catch (error) {
    log.error("Failed to open logs folder:", error);

    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Unable to open the logs folder.",
    };
  }
});

app.whenReady().then(() => {
  log.info(
    "Application started. Logging initialized."
  );

  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});