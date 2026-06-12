import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("contact.submit", () => {
  it("should accept valid contact form data", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.submit({
      name: "John Doe",
      email: "john@example.com",
      phone: "02084343644",
      serviceType: "boilers",
      message: "I need a boiler installation for my home.",
    });

    expect(result).toEqual({
      success: true,
      message: "Your inquiry has been submitted successfully",
    });
  }, { timeout: 15000 });

  it("should reject invalid email", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.contact.submit({
        name: "John Doe",
        email: "invalid-email",
        phone: "02084343644",
        serviceType: "boilers",
        message: "I need a boiler installation for my home.",
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.code).toBe("BAD_REQUEST");
    }
  });

  it("should reject short names", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.contact.submit({
        name: "J",
        email: "john@example.com",
        phone: "02084343644",
        serviceType: "boilers",
        message: "I need a boiler installation for my home.",
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.code).toBe("BAD_REQUEST");
    }
  });

  it("should reject short messages", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.contact.submit({
        name: "John Doe",
        email: "john@example.com",
        phone: "02084343644",
        serviceType: "boilers",
        message: "Help",
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.code).toBe("BAD_REQUEST");
    }
  });

  it("should accept optional serviceType", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.submit({
      name: "Jane Smith",
      email: "jane@example.com",
      phone: "02084343644",
      message: "I have a general inquiry about your services.",
    });

    expect(result).toEqual({
      success: true,
      message: "Your inquiry has been submitted successfully",
    });
  }, { timeout: 15000 });
});

describe("services.list", () => {
  it("should return a list of services", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const services = await caller.services.list();

    expect(Array.isArray(services)).toBe(true);
    if (services.length > 0) {
      expect(services[0]).toHaveProperty("id");
      expect(services[0]).toHaveProperty("name");
      expect(services[0]).toHaveProperty("slug");
      expect(services[0]).toHaveProperty("description");
    }
  });
});

describe("testimonials.featured", () => {
  it("should return featured testimonials", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const testimonials = await caller.testimonials.featured();

    expect(Array.isArray(testimonials)).toBe(true);
    if (testimonials.length > 0) {
      expect(testimonials[0]).toHaveProperty("id");
      expect(testimonials[0]).toHaveProperty("clientName");
      expect(testimonials[0]).toHaveProperty("rating");
      expect(testimonials[0]).toHaveProperty("review");
      expect(testimonials[0].featured).toBe(1);
    }
  });

  it("should return at most 6 testimonials", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const testimonials = await caller.testimonials.featured();

    expect(testimonials.length).toBeLessThanOrEqual(6);
  });
});
