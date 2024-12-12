import React from "react";

const ReturnPolicy: React.FC = () => {
  return (
    <div className="container max-auto py-10 px-6 text-sm">
      <div className=" mx-auto bg-white rounded-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 mt-6">
          Return Policy
        </h1>

        {/* Section 1: RMA's (Return for Credit) */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            1. RMA’s (Return for Credit)
          </h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>
              Requests need to be submitted and returned within 30 days of the
              date of our sales invoice.
            </li>
            <li>
              Products sold on a non-returns basis are excluded (e.g., non-stocked
              or bespoke purchases from vendors).
            </li>
            <li>
              If the product(s) are not received by Network PCB within 30 days
              of authorization, the RMA will expire. Goods received after this
              time will be rejected at the warehouse or returned at your cost.
            </li>
            <li>
              Products must be returned to Network PCB in their original
              condition (unopened and in original packaging). Failure to do so
              may result in no credit being issued.
            </li>
            <li>
              Licenses, Smartnet, and Maintenance Contracts are subject to
              vendor approval and will only be authorized for credit upon
              vendor approval.
            </li>
          </ul>
          <p className="mt-4 text-gray-600">
            <strong>Restocking Fee:</strong> Authorized RMAs may incur a
            restocking fee of 15% of the total value or £50/$50/50 Euros
            (whichever is higher) unless the reason for the RMA is due to a
            Network PCB error.
          </p>
        </section>

        {/* Section 2: RMA's (Return for Replacement/Repair) */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            2. RMA’s (Return for Replacement / Repair)
          </h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>
              <strong>DOA (Dead on Arrival):</strong> Products found to be
              defective upon arrival may be returned for replacement as per
              vendor terms and conditions.
            </li>
            <li>
              <strong>In-Warranty:</strong> Network PCB will evaluate the RMA
              request according to the manufacturer’s warranty terms. If the
              warranty claim is approved, a replacement or repair will be
              coordinated with the manufacturer.
            </li>
            <li>
              Advance replacements may be provided at the discretion of Network
              PCB. If approved, the product(s) will be invoiced at current
              pricing, and credit will be issued upon return of the defective
              item(s).
            </li>
          </ul>
        </section>

        {/* Section 3: Returns Procedure */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            3. Returns Procedure
          </h2>
          <p className="text-gray-600 mb-4">
            Products must not be returned until you receive authorization in the
            form of an RMA number and shipping advice. Products returned without
            authorization will be returned at your cost.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>
              Ensure the shipment is clearly labeled with the RMA number for
              DOA and faulty RMAs.
            </li>
            <li>
              For commercial returns, items must be undamaged and in their
              original packaging with all labels, tags, and barcodes still
              attached.
            </li>
            <li>
              Products must be packaged appropriately to prevent damage during
              transit. Failure to comply may result in the product(s) being
              returned at your cost.
            </li>
            <li>
              Network PCB accepts no responsibility for loss or damage incurred
              during transit. Returned products will only be acknowledged upon
              receipt of a signed confirmation from a Network PCB
              representative.
            </li>
          </ul>
        </section>

        {/* Section 4: Damaged and Lost in Transit */}
        <section>
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            4. Damaged and Lost in Transit
          </h2>
          <p className="text-gray-600">
            If items in transit show visible signs of damage upon arrival, you
            should reject the shipment. If you accept the goods, ensure that any
            damage is noted in writing on the carrier's POD receipt.
          </p>
          <p className="mt-4 text-gray-600">
            Notify the Network PCB Customer Service Team of any damaged or lost
            claims within 5 working days of receipt of the invoice. Failure to
            follow this process may invalidate your claim.
          </p>
        </section>
      </div>
    </div>
  );
};

export default ReturnPolicy;
