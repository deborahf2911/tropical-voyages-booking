import { useState } from "react";
import "./Settings.scss";

export default function Settings() {
  const [message, setMessage] = useState("");

  const handleOpenLogsFolder = async () => {
    setMessage("");

    try {
      const result = await window.electronAPI?.openLogsFolder();

      if (!result) {
        setMessage("Logs folder access is unavailable in this environment.");
        return;
      }

      if (!result.success) {
        throw new Error(result.error || "Unable to open the logs folder.");
      }
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to open the logs folder."
      );
    }
  };

  return (
    <main className="settings-page">
      <section className="settings-section">
        <div className="settings-section-header">
            <h2>Diagnostics</h2>
        </div>

        <p className="settings-description">
          Access application log files to help troubleshoot issues
          and monitor application activity.
        </p>

        <button
          type="button"
          className="settings-primary-btn"
          onClick={handleOpenLogsFolder}
        >
          Open Logs Folder
        </button>

        {message && (
          <p className="settings-message" role="alert">
            {message}
          </p>
        )}
      </section>
    </main>
  );
}