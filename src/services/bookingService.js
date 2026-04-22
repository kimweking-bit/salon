const BOOKING_SIMULATION_DELAY_MS = 1200;

export async function submitBookingRequest(bookingPayload) {
  await new Promise((resolve) => {
    setTimeout(resolve, BOOKING_SIMULATION_DELAY_MS);
  });

  return {
    status: "success",
    booking: bookingPayload,
  };
}
