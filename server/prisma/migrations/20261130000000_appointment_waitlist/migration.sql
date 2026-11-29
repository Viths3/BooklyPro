CREATE TABLE "WaitlistEntry" (
  "id" UUID PRIMARY KEY,
  "customerId" UUID NOT NULL REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
  "businessId" UUID NOT NULL REFERENCES "Business"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
  "employeeId" UUID NOT NULL,
  "serviceId" UUID NOT NULL,
  "date" TEXT NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'WAITING',
  "sourceId" UUID REFERENCES "Appointment"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
  "expiresAt" TIMESTAMPTZ(3),
  "bookingId" UUID,
  "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "WaitlistEntry_status_check" CHECK ("status" IN ('WAITING','OFFERED','EXPIRED','CLAIMED'))
);
CREATE UNIQUE INDEX "WaitlistEntry_customer_slot_key"
  ON "WaitlistEntry" ("customerId","businessId","employeeId","serviceId","date");
CREATE INDEX "WaitlistEntry_queue_idx"
  ON "WaitlistEntry" ("businessId","employeeId","serviceId","date","status","createdAt");
CREATE INDEX "WaitlistEntry_expiry_idx" ON "WaitlistEntry" ("status","expiresAt");
CREATE UNIQUE INDEX "WaitlistEntry_one_active_offer_per_source"
  ON "WaitlistEntry" ("sourceId") WHERE "status" = 'OFFERED';
