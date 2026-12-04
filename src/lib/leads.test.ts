import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { PACKAGE_PRICES, normalisePhone, validateLead } from "./leads.ts";
import { createRateLimiter } from "./ratelimit.ts";

const valid = { fullname: "Asha Shah", phone: "98765 43210", business: "Shah Jewels", package: "Business" };

describe("normalisePhone", () => {
  it("accepts a plain 10-digit mobile number", () => {
    assert.equal(normalisePhone("9876543210"), "+919876543210");
  });
  it("strips spaces, +91, 91 and a leading 0", () => {
    assert.equal(normalisePhone("98765 43210"), "+919876543210");
    assert.equal(normalisePhone("+91 98765 43210"), "+919876543210");
    assert.equal(normalisePhone("919876543210"), "+919876543210");
    assert.equal(normalisePhone("09876543210"), "+919876543210");
  });
  it("rejects numbers not starting with 6-9, wrong length or letters", () => {
    assert.equal(normalisePhone("1234567890"), null);
    assert.equal(normalisePhone("987654321"), null);
    assert.equal(normalisePhone("98765432101"), null);
    assert.equal(normalisePhone("98765abcde"), null);
    assert.equal(normalisePhone(""), null);
  });
});

describe("validateLead", () => {
  it("returns normalised data for a valid lead", () => {
    const r = validateLead(valid);
    assert.equal(r.ok, true);
    if (r.ok) {
      assert.equal(r.data.phone, "+919876543210");
      assert.equal(r.data.package, "Business");
      assert.equal(r.data.utm.campaign, "");
    }
  });
  it("reports a field error for each invalid field", () => {
    const r = validateLead({ fullname: "A", phone: "123", business: "b".repeat(121), email: "nope", package: "Gold" });
    assert.equal(r.ok, false);
    if (!r.ok) assert.deepEqual(Object.keys(r.errors).sort(), ["business", "email", "fullname", "package", "phone"]);
  });
  it("accepts a lead with only name and phone (business and email optional)", () => {
    const r = validateLead({ fullname: "Asha Shah", phone: "9876543210", package: "Not selected" });
    assert.equal(r.ok, true);
    if (r.ok) {
      assert.equal(r.data.business, "");
      assert.equal(r.data.email, "");
      assert.equal(r.data.package, "Not selected");
    }
  });
  it("lower-cases and trims a valid email", () => {
    const r = validateLead({ ...valid, email: "  Asha@Shah-Jewels.IN " });
    assert.equal(r.ok, true);
    if (r.ok) assert.equal(r.data.email, "asha@shah-jewels.in");
  });
  it("rejects malformed or over-long emails", () => {
    for (const email of ["asha", "asha@", "@shah.in", "a b@shah.in", `${"a".repeat(116)}@x.in`]) {
      const r = validateLead({ ...valid, email });
      assert.equal(r.ok, false, email);
      if (!r.ok) assert.ok(r.errors.email, email);
    }
  });
  it("still requires name and phone", () => {
    const r = validateLead({ package: "Not selected" });
    assert.equal(r.ok, false);
    if (!r.ok) assert.deepEqual(Object.keys(r.errors).sort(), ["fullname", "phone"]);
  });
  it("prices 'Not selected' at 0", () => {
    assert.equal(PACKAGE_PRICES["Not selected"], 0);
  });
  it("rejects non-object bodies", () => {
    assert.equal(validateLead(null).ok, false);
    assert.equal(validateLead("x").ok, false);
  });
  it("enforces the upper length limits", () => {
    assert.equal(validateLead({ ...valid, fullname: "a".repeat(81) }).ok, false);
    assert.equal(validateLead({ ...valid, business: "b".repeat(121) }).ok, false);
    assert.equal(validateLead({ ...valid, business: "b".repeat(120) }).ok, true);
  });
  it("trims and truncates tracking values", () => {
    const r = validateLead({ ...valid, utm: { campaign: ` ${"x".repeat(500)}` }, fbclid: 42 });
    assert.equal(r.ok, true);
    if (r.ok) {
      assert.equal(r.data.utm.campaign.length, 200);
      assert.equal(r.data.fbclid, "");
    }
  });
});

describe("createRateLimiter", () => {
  it("allows max hits per window then blocks", () => {
    const allow = createRateLimiter(5, 1000, () => 0);
    for (let i = 0; i < 5; i++) assert.equal(allow("ip"), true);
    assert.equal(allow("ip"), false);
    assert.equal(allow("other"), true);
  });
  it("allows again after the window passes", () => {
    let t = 0;
    const allow = createRateLimiter(1, 1000, () => t);
    assert.equal(allow("ip"), true);
    assert.equal(allow("ip"), false);
    t = 1001;
    assert.equal(allow("ip"), true);
  });
});
