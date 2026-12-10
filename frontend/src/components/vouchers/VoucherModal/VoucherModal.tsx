import {
  useState,
} from "react";

import {
  X,
  Send,
  Pencil,
  Ban,
  Printer,
  Mail,
} from "lucide-react";

import { useNavigate, useLocation } from "react-router-dom";

interface VoucherModalProps {
  reservation: any;
  onClose: () => void;
  onAmend: (reservation: any) => void;
  onCancel: (reservation: any) => void;
}


export default function VoucherModal({
  reservation,
  onClose,
  onAmend,
  onCancel,
}: VoucherModalProps) {
  const navigate = useNavigate();

  const location = useLocation();

  const [
    showSendModal,
    setShowSendModal,
  ] = useState(false);


  const [
    recipientEmail,
    setRecipientEmail,
  ] = useState("");


  const [
    isSending,
    setIsSending
  ] = useState(false);


  /* =========================================================
     FORMAT DATE
     ========================================================= */

  const formatDate = (
    date: string
  ) => {

    if (!date) {
      return "-";
    }


    return new Date(date)
      .toLocaleDateString(
        "en-GB",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }
      );
  };


  /* =========================================================
     DISPLAY VALUES
     ========================================================= */

  const hotelName =
    reservation.hotels?.hotel_name ||
    "-";


  const branchName =
    reservation.hotel_branches
      ?.branch_name ||
    "";


  const hotelDisplay =
    branchName
      ? `${hotelName} - ${branchName}`
      : hotelName;


  const bookingReference =
    reservation.amendment_reference ||
    reservation.bookings?.booking_reference ||
    `Voucher #${reservation.reservation_id}`;


  const guestName =
    reservation.bookings
      ?.guest_name ||
    "-";


  const isCancelled =
    reservation.status ===
    "cancelled";


  /* =========================================================
     EMAIL
     ========================================================= */

  const emailSubject =
    `Hotel Reservation Voucher - ${bookingReference}`;


  const emailMessage =
`Dear ${hotelDisplay},

Please find attached the hotel reservation voucher for the following booking.

Booking Reference: ${bookingReference}
Guest Name: ${guestName}
Check-in: ${formatDate(reservation.check_in)}
Check-out: ${formatDate(reservation.check_out)}

Kindly confirm receipt of this voucher.

Thank you.

Tropical Ceylon Voyages`;


  /* =========================================================
     OPEN SEND WINDOW
     ========================================================= */

  const handleOpenSend =
    () => {

      if (isCancelled) {
        return;
      }


      /*
       * Later we can automatically populate this
       * from the hotel's email address stored
       * in the database.
       */

      setRecipientEmail("");

      setShowSendModal(true);
    };


  /* =========================================================
     SEND EMAIL
     ========================================================= */

  
  const handleSendEmail = async () => {
    if (!recipientEmail.trim()) {
      alert("Please enter the recipient email address.");
      return;
    }

    if (isSending) {
      return;
    }

    if (!window.electronAPI?.sendVoucherEmail) {
      alert(
        "Email sending is unavailable. Please restart the Electron application."
      );
      return;
    }

    setIsSending(true);

    try {
      const result = await window.electronAPI.sendVoucherEmail(
        reservation.reservation_id,
        {
          to: recipientEmail.trim(),
          subject: emailSubject,
          text: emailMessage,
        }
      );

      if (!result.success) {
        throw new Error(
          result.error || "Failed to send the voucher email."
        );
      }

      alert(
        `Voucher email sent successfully!\n\n` +
        `To: ${recipientEmail.trim()}\n` +
        `Attachment: ${result.fileName}`
      );

      setShowSendModal(false);
    } catch (error) {
      console.error("Voucher email sending failed:", error);

      alert(
        error instanceof Error
          ? error.message
          : "Failed to send the voucher email."
      );
    } finally {
      setIsSending(false);
    }
  };


  return (
    <>

      {/* =====================================================
          VOUCHER DETAILS MODAL
      ===================================================== */}

      <div
        className="voucher-modal-overlay"

        onMouseDown={(event) => {

          if (
            event.target ===
            event.currentTarget
          ) {

            onClose();
          }
        }}
      >

        <div className="voucher-modal">


          {/* =================================================
              HEADER
          ================================================= */}

          <div className="voucher-modal-header">

            <div>

              <span className="voucher-modal-eyebrow">
                HOTEL VOUCHER
              </span>


              <h2>
                {bookingReference}
              </h2>

            </div>


            <button
              type="button"

              className="voucher-modal-close"

              onClick={
                onClose
              }
            >
              <X size={21} />
            </button>

          </div>


          {/* =================================================
              CANCELLED WARNING
          ================================================= */}

          {isCancelled && (

            <div className="voucher-cancelled-banner">

              This voucher has been
              cancelled.

            </div>

          )}


          {/* =================================================
              DETAILS
          ================================================= */}

          <div className="voucher-modal-details">


            <div>

              <span>
                Guest
              </span>

              <strong>
                {guestName}
              </strong>

            </div>


            <div>

              <span>
                Hotel
              </span>

              <strong>
                {hotelDisplay}
              </strong>

            </div>


            <div>

              <span>
                Check In
              </span>

              <strong>

                {formatDate(
                  reservation.check_in
                )}

              </strong>

            </div>


            <div>

              <span>
                Check Out
              </span>

              <strong>

                {formatDate(
                  reservation.check_out
                )}

              </strong>

            </div>


            <div>

              <span>
                Rooms
              </span>

              <strong>
                {reservation.no_of_rooms}
              </strong>

            </div>


            <div>

              <span>
                Room Type
              </span>

              <strong>

                {reservation.room_type ||
                  "-"}

              </strong>

            </div>


            <div>

              <span>
                Meal Plan
              </span>

              <strong>

                {reservation.meal_plan ||
                  "-"}

              </strong>

            </div>


            <div>

              <span>
                Hotel Reference
              </span>

              <strong>

                {reservation
                  .hotel_booking_reference ||
                  "-"}

              </strong>

            </div>

          </div>


          {/* =================================================
              ACTIONS
          ================================================= */}

          <div className="voucher-modal-actions">


            <button
              type="button"
              className="voucher-action secondary"
              onClick={() => {
                window.electronAPI?.logVoucherEvent(
                  "Preview Opened",
                  reservation.reservation_id
                );

                navigate(`/voucher-print/${reservation.reservation_id}`, {
                  state: {
                    returnTo: location.pathname,
                    previewReservationId: reservation.reservation_id,
                  },
                });
              }}
            >
              <Printer size={18} />
              Preview
            </button>


            <button
              type="button"

              className="voucher-action send"

              onClick={
                handleOpenSend
              }

              disabled={
                isCancelled
              }
            >
              <Send size={18} />

              Send
            </button>


            <button
              type="button"

              className="voucher-action amend"

              onClick={() =>
                onAmend(
                  reservation
                )
              }

              disabled={
                isCancelled
              }
            >
              <Pencil size={18} />

              Amend
            </button>


            <button
              type="button"

              className="voucher-action cancel"

              onClick={() =>
                onCancel(
                  reservation
                )
              }

              disabled={
                isCancelled
              }
            >
              <Ban size={18} />


              {isCancelled
                ? "Cancelled"
                : "Cancel"}

            </button>

          </div>

        </div>

      </div>


      {/* =====================================================
          SEND VOUCHER MODAL
      ===================================================== */}

      {showSendModal && (

        <div
          className="voucher-send-overlay"

          onMouseDown={(event) => {

            if (
              event.target ===
              event.currentTarget
            ) {

              setShowSendModal(
                false
              );
            }
          }}
        >

          <div className="voucher-send-modal">


            {/* =================================================
                SEND HEADER
            ================================================= */}

            <div className="voucher-send-header">

              <div className="voucher-send-title">

                <div className="voucher-send-icon">

                  <Mail size={20} />

                </div>


                <div>

                  <span>
                    SEND VOUCHER
                  </span>

                  <h2>
                    Email Hotel Voucher
                  </h2>

                </div>

              </div>


              <button
                type="button"

                className="voucher-modal-close"

                onClick={() =>
                  setShowSendModal(
                    false
                  )
                }
              >
                <X size={21} />
              </button>

            </div>


            {/* =================================================
                SEND FORM
            ================================================= */}

            <div className="voucher-send-body">


              <div className="voucher-send-summary">

                <span>
                  Voucher
                </span>

                <strong>
                  {bookingReference}
                </strong>


                <span>
                  Hotel
                </span>

                <strong>
                  {hotelDisplay}
                </strong>

              </div>


              <div className="voucher-send-field">

                <label>
                  To
                  <span className="required">
                    *
                  </span>
                </label>


                <input
                  type="email"

                  placeholder="hotel@example.com"

                  value={
                    recipientEmail
                  }

                  onChange={(event) =>
                    setRecipientEmail(
                      event.target.value
                    )
                  }
                />

              </div>


              <div className="voucher-send-field">

                <label>
                  Subject
                </label>


                <input
                  type="text"

                  value={
                    emailSubject
                  }

                  readOnly
                />

              </div>


              <div className="voucher-send-field">

                <label>
                  Message
                </label>


                <textarea
                  rows={10}

                  value={
                    emailMessage
                  }

                  readOnly
                />

              </div>


              <div className="voucher-send-attachment">

                <FileAttachmentPreview
                  bookingReference={
                    bookingReference
                  }
                />

              </div>

            </div>


            {/* =================================================
                SEND ACTIONS
            ================================================= */}

            <div className="voucher-send-actions">

              <button
                type="button"

                className="voucher-send-cancel-btn"

                onClick={() =>
                  setShowSendModal(
                    false
                  )
                }
              >
                Cancel
              </button>


              
              <button
                type="button"
                className="voucher-send-submit-btn"
                onClick={handleSendEmail}
                disabled={isSending || isCancelled}
              >
                <Send size={18} />
                {isSending ? "Sending..." : "Send Email"}
              </button>

            </div>

          </div>

        </div>

      )}

    </>
  );
}


/* =========================================================
   ATTACHMENT PREVIEW
   ========================================================= */

function FileAttachmentPreview({
  bookingReference,
}: {
  bookingReference: string;
}) {

  return (
    <div className="voucher-attachment-card">

      <div className="voucher-attachment-icon">

        <Printer size={18} />

      </div>


      <div>

        <span>
          PDF Attachment
        </span>

        <strong>
          {bookingReference}.pdf
        </strong>

      </div>

    </div>
  );
}