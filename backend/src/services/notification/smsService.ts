// SMS is optional per problem statement — stub implementation ready for a provider (e.g. Twilio, MSG91)
export const smsService = {
  sendSMS: async (phoneNumber: string, message: string): Promise<void> => {
    if (!phoneNumber) return;
    // Integration point: plug in Twilio/MSG91 SDK here when SMS provider is chosen
    console.log(`[SMS - STUB] To: ${phoneNumber} | Message: ${message}`);
  },
};