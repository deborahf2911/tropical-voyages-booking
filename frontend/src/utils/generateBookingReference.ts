export function generateBookingReference(nationality: string) {
    if (!nationality) return "";

    const random = Math.floor(
        100000 + Math.random() * 900000
    );

    return `TCV-${nationality}-${random}`;
}