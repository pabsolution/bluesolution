import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { getAllServices, getFeaturedTestimonials, getAllTestimonials, createContactSubmission } from "./db";
import { z } from "zod";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  services: router({
    list: publicProcedure.query(async () => {
      return getAllServices();
    }),
  }),

  testimonials: router({
    featured: publicProcedure.query(async () => {
      return getFeaturedTestimonials(6);
    }),
    all: publicProcedure.query(async () => {
      return getAllTestimonials();
    }),
  }),

  contact: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(2, "Please enter your full name"),
          email: z.string().email("Please enter a valid email"),
          phone: z.string().min(7, "Phone number must be at least 7 digits"),
          serviceType: z.string().optional(),
          message: z.string().min(5, "Please provide more details in your message (at least 5 characters)"),
        })
      )
      .mutation(async ({ input }) => {
        await createContactSubmission({
          name: input.name,
          email: input.email,
          phone: input.phone,
          serviceType: input.serviceType,
          message: input.message,
          status: "pending",
        });
        return { success: true, message: "Your inquiry has been submitted successfully" };
      }),
  }),
});

export type AppRouter = typeof appRouter;
