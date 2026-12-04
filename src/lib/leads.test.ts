import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { normalisePhone, validateLead } from "./leads.ts";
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
    const r = validateLead({ fullname: "A", phone: "123", business: "", package: "Gold" });
    assert.equal(r.ok, false);
    if (!r.ok) assert.deepEqual(Object.keys(r.errors).sort(), ["business", "fullname", "package", "phone"]);
  });
  it("rejects non-object bodies", () => {
    assert.equal(validateLead(null).ok, false);
    assert.equal(validateLead("x").ok, false);
  });
  it("enforces the upper length limits", () => {
    assert.equal(validateLead({ ...valid, fullname: "a".repeat(81) }).ok, false);
    assert.equal(validateLead({ ...valid, business: "b".repeat(121) }).ok, false);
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
