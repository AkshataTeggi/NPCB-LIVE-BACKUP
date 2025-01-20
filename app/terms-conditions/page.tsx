// import React from "react";

// const TermsAndConditions: React.FC = () => {
//   return (
    
//     <div className="container mx-auto py-10 mt-14 text-sm">
//       <div className="bg-white rounded-lg p-8">
//         <h1 className="text-3xl font-bold text-gray-800 mb-6">
//           Terms and Conditions
//         </h1>

        // {/* Warranty Assistance */}
        // <section className="mb-8">
        //   <h2 className="text-xl font-semibold text-gray-700 mb-4">
        //     1. Warranty Assistance
        //   </h2>
        //   <p className="text-gray-600">
        //     The Buyer must immediately notify NetworkPCB of any defective Products
        //     within the Supplier&apos;s warranty period (the &quot;Claim&quot;). NetworkPCB will inform
        //     the Buyer whether the Claim should be handled directly with the Supplier or
        //     through NetworkPCB. If handled through NetworkPCB, the Buyer will be provided
        //     a return material authorization (RMA) for returning the defective Products.
        //     NetworkPCB&apos;s liability for defective claims is limited to taking administrative
        //     action with the Supplier to secure a refund, credit, or replacement Products.
        //     The Buyer is responsible for the costs of transport associated with returns or
        //     replacements. Products must be returned within five (5) working days of receiving an RMA.
        //   </p>
        // </section>

        // {/* Limitation of Liability */}
        // <section className="mb-8">
        //   <h2 className="text-xl font-semibold text-gray-700 mb-4">
        //     2. Limitation of Liability
        //   </h2>
        //   <p className="text-gray-600">
        //     NetworkPCB&apos;s liability is limited to the purchase price of the Products (exclusive of VAT).
        //     NetworkPCB shall not be liable for any loss of profits, revenues, or goodwill, or for any
        //     indirect, incidental, or consequential damages. NetworkPCB will not be liable for damages
        //     arising from misuse, negligence, or unauthorized modification of the Products by the Buyer.
        //     NetworkPCB will not be obligated to accept the return of Products if the Buyer does not comply
        //     with the Supplier&apos;s return policies.
        //   </p>
        // </section>

        // {/* Intellectual Property Rights */}
        // <section className="mb-8">
        //   <h2 className="text-xl font-semibold text-gray-700 mb-4">
        //     3. Intellectual Property Rights
        //   </h2>
        //   <p className="text-gray-600">
        //     The Buyer acknowledges that the Products are the intellectual property of the Supplier
        //     and agrees not to reverse compile, disassemble, or alter any software or remove proprietary
        //     markings from the Products. NetworkPCB does not indemnify the Buyer against intellectual property
        //     infringement claims unless expressly agreed by the Supplier. The Buyer agrees to respect the Supplier&apos;s
        //     intellectual property rights and comply with applicable laws.
        //   </p>
        // </section>

        // {/* Force Majeure */}
        // <section className="mb-8">
        //   <h2 className="text-xl font-semibold text-gray-700 mb-4">
        //     4. Force Majeure
        //   </h2>
        //   <p className="text-gray-600">
        //     Neither party shall be liable for any delays or failure to perform due to Force Majeure events.
        //     If Force Majeure persists for more than ninety (90) days, either party may cancel the Contract for
        //     undelivered Products.
        //   </p>
        // </section>

        // {/* Compliance with Laws and Export Control */}
        // <section className="mb-8">
        //   <h2 className="text-xl font-semibold text-gray-700 mb-4">
        //     5. Compliance with Laws and Export Control
        //   </h2>
        //   <p className="text-gray-600">
        //     The Buyer agrees to comply with all applicable laws and regulations governing the export of Products.
        //     NetworkPCB is not responsible for the Buyer&apos;s failure to obtain necessary export licenses or approvals.
        //   </p>
        // </section>

        // {/* Non-Solicitation */}
        // <section className="mb-8">
        //   <h2 className="text-xl font-semibold text-gray-700 mb-4">
        //     6. Non-Solicitation
        //   </h2>
        //   <p className="text-gray-600">
        //     During the term of these Conditions and for twelve (12) months thereafter, the Buyer agrees not to solicit
        //     or hire any NetworkPCB employees involved in the sale or supply of Products.
        //   </p>
        // </section>

        // {/* Confidential Information */}
        // <section className="mb-8">
        //   <h2 className="text-xl font-semibold text-gray-700 mb-4">
        //     7. Confidential Information
        //   </h2>
        //   <p className="text-gray-600">
        //     The Buyer agrees to maintain the confidentiality of NetworkPCB&apos;s confidential information and will not disclose
        //     it to third parties unless required by law. Confidential Information excludes information that was public,
        //     independently developed, or disclosed by other means.
        //   </p>
        // </section>

        // {/* Additional Terms of Sale */}
        // <section className="mb-8">
        //   <h2 className="text-xl font-semibold text-gray-700 mb-4">
        //     8. Additional Terms of Sale
        //   </h2>
        //   <p className="text-gray-600">
        //     NetworkPCB reserves the right to change Product specifications without notice to comply with legal or regulatory
        //     requirements or to improve performance. Buyer acknowledges that Services such as training may be conducted at a
        //     location other than NetworkPCB&apos;s premises, and may be declined if specific requirements are not met.
        //   </p>
        // </section>

        // {/* Miscellaneous */}
        // <section className="mb-8">
        //   <h2 className="text-xl font-semibold text-gray-700 mb-4">
        //     9. Miscellaneous
        //   </h2>
        //   <p className="text-gray-600">
        //     <strong>Assignment:</strong> Buyer may not assign these Conditions without the prior written consent of NetworkPCB.
        //     However, NetworkPCB may assign a Purchase Order, in whole or in part, to any of its subsidiaries, including those outside the U.S.,
        //     without Buyer&apos;s consent.
        //   </p>
        //   <p className="text-gray-600">
        //     <strong>Waiver:</strong> The failure of either party to enforce any provision of these Conditions does not constitute a waiver of that provision,
        //     and the right to enforce it at a later time is not relinquished.
        //   </p>
        //   <p className="text-gray-600">
        //     <strong>Severability:</strong> If any provision of these Conditions is found to be invalid or unenforceable, the remaining provisions will continue
        //     in full force and effect.
        //   </p>
        //   <p className="text-gray-600">
        //     <strong>Audit Rights:</strong> The Buyer must maintain accurate and complete records pertaining to the performance of these Conditions or any Contract
        //     and make them available to NetworkPCB for inspection within reasonable notice. These records must be kept for at least two (2) years after the end
        //     of the calendar year to which they pertain.
        //   </p>
        //   <p className="text-gray-600">
        //     <strong>Marketing:</strong> The Buyer consents to NetworkPCB collecting, storing, and using their data, including personal data, for marketing and
        //     promotional purposes. Personal data will not be shared with third parties without Buyer&apos;s consent. The Buyer can opt out of receiving promotional
        //     information at any time by notifying NetworkPCB in writing.
        //   </p>
        //   <p className="text-gray-600">
        //     <strong>Notices:</strong> Notices must be in writing and delivered personally, via overnight carrier with proof of delivery, or mailed by certified
        //     mail, return receipt requested. Notices should be sent to NetworkPCB at 520 White Plains Road, Tarrytown, NY 10591, Attention: Legal Department or
        //     to such other address as specified by either party. Notices will be considered delivered upon receipt.
        //   </p>
        // </section>

        // {/* Entire Agreement */}
        // <section className="mb-8">
        //   <h2 className="text-xl font-semibold text-gray-700 mb-4">
        //     Entire Agreement
        //   </h2>
        //   <p className="text-gray-600">
        //     These Conditions constitute the entire agreement between the parties and supersede any prior agreements. By submitting a Purchase Order or accepting Products,
        //     the Buyer agrees to these Conditions.
        //   </p>
        // </section>
//       </div>
//     </div>
//   );
// };

// export default TermsAndConditions;





















import React from "react";

const TermsAndConditions: React.FC = () => {
  return (
    <div className="container mx-auto py-10 mt-14 text-sm">
      {/* Main Content of the Page */}
      <div className="bg-white rounded-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Terms and Conditions 
        </h1>

        {/* Popup Content */}
        <div className="mt-8 border border-gray-300 rounded-lg p-6 bg-gray-50 shadow-md">
        

          
        {/* Warranty Assistance */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            1. Warranty Assistance
          </h2>
          <p className="text-gray-600">
            The Buyer must immediately notify NetworkPCB of any defective Products
            within the Supplier&apos;s warranty period (the &quot;Claim&quot;). NetworkPCB will inform
            the Buyer whether the Claim should be handled directly with the Supplier or
            through NetworkPCB. If handled through NetworkPCB, the Buyer will be provided
            a return material authorization (RMA) for returning the defective Products.
            NetworkPCB&apos;s liability for defective claims is limited to taking administrative
            action with the Supplier to secure a refund, credit, or replacement Products.
            The Buyer is responsible for the costs of transport associated with returns or
            replacements. Products must be returned within five (5) working days of receiving an RMA.
          </p>
        </section>

        {/* Limitation of Liability */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            2. Limitation of Liability
          </h2>
          <p className="text-gray-600">
            NetworkPCB&apos;s liability is limited to the purchase price of the Products (exclusive of VAT).
            NetworkPCB shall not be liable for any loss of profits, revenues, or goodwill, or for any
            indirect, incidental, or consequential damages. NetworkPCB will not be liable for damages
            arising from misuse, negligence, or unauthorized modification of the Products by the Buyer.
            NetworkPCB will not be obligated to accept the return of Products if the Buyer does not comply
            with the Supplier&apos;s return policies.
          </p>
        </section>

        {/* Intellectual Property Rights */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            3. Intellectual Property Rights
          </h2>
          <p className="text-gray-600">
            The Buyer acknowledges that the Products are the intellectual property of the Supplier
            and agrees not to reverse compile, disassemble, or alter any software or remove proprietary
            markings from the Products. NetworkPCB does not indemnify the Buyer against intellectual property
            infringement claims unless expressly agreed by the Supplier. The Buyer agrees to respect the Supplier&apos;s
            intellectual property rights and comply with applicable laws.
          </p>
        </section>

        {/* Force Majeure */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            4. Force Majeure
          </h2>
          <p className="text-gray-600">
            Neither party shall be liable for any delays or failure to perform due to Force Majeure events.
            If Force Majeure persists for more than ninety (90) days, either party may cancel the Contract for
            undelivered Products.
          </p>
        </section>

        {/* Compliance with Laws and Export Control */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            5. Compliance with Laws and Export Control
          </h2>
          <p className="text-gray-600">
            The Buyer agrees to comply with all applicable laws and regulations governing the export of Products.
            NetworkPCB is not responsible for the Buyer&apos;s failure to obtain necessary export licenses or approvals.
          </p>
        </section>

        {/* Non-Solicitation */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            6. Non-Solicitation
          </h2>
          <p className="text-gray-600">
            During the term of these Conditions and for twelve (12) months thereafter, the Buyer agrees not to solicit
            or hire any NetworkPCB employees involved in the sale or supply of Products.
          </p>
        </section>

        {/* Confidential Information */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            7. Confidential Information
          </h2>
          <p className="text-gray-600">
            The Buyer agrees to maintain the confidentiality of NetworkPCB&apos;s confidential information and will not disclose
            it to third parties unless required by law. Confidential Information excludes information that was public,
            independently developed, or disclosed by other means.
          </p>
        </section>

        {/* Additional Terms of Sale */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            8. Additional Terms of Sale
          </h2>
          <p className="text-gray-600">
            NetworkPCB reserves the right to change Product specifications without notice to comply with legal or regulatory
            requirements or to improve performance. Buyer acknowledges that Services such as training may be conducted at a
            location other than NetworkPCB&apos;s premises, and may be declined if specific requirements are not met.
          </p>
        </section>

        {/* Miscellaneous */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            9. Miscellaneous
          </h2>
          <p className="text-gray-600">
            <strong>Assignment:</strong> Buyer may not assign these Conditions without the prior written consent of NetworkPCB.
            However, NetworkPCB may assign a Purchase Order, in whole or in part, to any of its subsidiaries, including those outside the U.S.,
            without Buyer&apos;s consent.
          </p>
          <p className="text-gray-600">
            <strong>Waiver:</strong> The failure of either party to enforce any provision of these Conditions does not constitute a waiver of that provision,
            and the right to enforce it at a later time is not relinquished.
          </p>
          <p className="text-gray-600">
            <strong>Severability:</strong> If any provision of these Conditions is found to be invalid or unenforceable, the remaining provisions will continue
            in full force and effect.
          </p>
          <p className="text-gray-600">
            <strong>Audit Rights:</strong> The Buyer must maintain accurate and complete records pertaining to the performance of these Conditions or any Contract
            and make them available to NetworkPCB for inspection within reasonable notice. These records must be kept for at least two (2) years after the end
            of the calendar year to which they pertain.
          </p>
          <p className="text-gray-600">
            <strong>Marketing:</strong> The Buyer consents to NetworkPCB collecting, storing, and using their data, including personal data, for marketing and
            promotional purposes. Personal data will not be shared with third parties without Buyer&apos;s consent. The Buyer can opt out of receiving promotional
            information at any time by notifying NetworkPCB in writing.
          </p>
          <p className="text-gray-600">
            <strong>Notices:</strong> Notices must be in writing and delivered personally, via overnight carrier with proof of delivery, or mailed by certified
            mail, return receipt requested. Notices should be sent to NetworkPCB at 520 White Plains Road, Tarrytown, NY 10591, Attention: Legal Department or
            to such other address as specified by either party. Notices will be considered delivered upon receipt.
          </p>
        </section>

        {/* Entire Agreement */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Entire Agreement
          </h2>
          <p className="text-gray-600">
            These Conditions constitute the entire agreement between the parties and supersede any prior agreements. By submitting a Purchase Order or accepting Products,
            the Buyer agrees to these Conditions.
          </p>
        </section>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;















