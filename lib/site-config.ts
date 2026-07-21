export const siteConfig={
 bookingUrl:(process.env.NEXT_PUBLIC_BOOKING_URL?.trim()||"https://calendly.com/seaintco/new-meeting") as string,
} as const;

export const bookingIsExternal=/^https?:\/\//i.test(siteConfig.bookingUrl);
