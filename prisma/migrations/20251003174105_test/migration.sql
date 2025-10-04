-- CreateTable
CREATE TABLE "Shipment" (
    "id" SERIAL NOT NULL,
    "upload_wbn" TEXT NOT NULL,
    "refnum" TEXT,
    "success" BOOLEAN NOT NULL,
    "message" TEXT NOT NULL,
    "chargeable_weight" DOUBLE PRECISION NOT NULL,
    "courier_name" TEXT NOT NULL,
    "awb_code" TEXT NOT NULL,
    "pickup_id" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Shipment_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Shipment_upload_wbn_key" ON "Shipment"("upload_wbn");
