
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  isElectron: true,

  generateVoucherPdf: async (reservationId) => {
    return ipcRenderer.invoke(
      "voucher:generate-pdf",
      reservationId
    );
  },

  sendVoucherEmail: async (reservationId, emailOptions) => {
    return ipcRenderer.invoke(
      "voucher:generate-pdf",
      reservationId,
      emailOptions
    );
  },

  openLogsFolder: async () =>
    ipcRenderer.invoke("app:open-logs-folder"),

  logVoucherEvent: (eventType, reservationId) =>
    ipcRenderer.send("voucher:log-event", eventType, reservationId),
});