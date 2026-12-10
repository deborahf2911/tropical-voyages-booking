/// <reference types="vite/client" />

interface VoucherPdfResult {
  success: boolean;
  data?: number[];
  fileName?: string;
  filePath?: string;
  cancelled?: boolean;
  error?: string;
}

interface ElectronAPI {
  isElectron: boolean;

  generateVoucherPdf: (
    reservationId: number
  ) => Promise<VoucherPdfResult>;
}

interface Window {
  electronAPI?: {
    isElectron: boolean;

    generateVoucherPdf: (
      reservationId: number | string
    ) => Promise<{
      success: boolean;
      cancelled?: boolean;
      error?: string;
      fileName?: string;
      filePath?: string;
      data?: number[];
    }>;

    sendVoucherEmail: (
      reservationId: number | string,
      emailOptions: {
        to: string;
        subject: string;
        text: string;
      }
    ) => Promise<{
      success: boolean;
      sent?: boolean;
      error?: string;
      fileName?: string;
      messageId?: string;
    }>;

    logVoucherEvent: (
      eventType: "Preview Opened" | "Print Dialog Requested",
      reservationId: number
    ) => void;

    openLogsFolder: () => Promise<{
      success: boolean;
      error?: string;
    }>;
  };
}