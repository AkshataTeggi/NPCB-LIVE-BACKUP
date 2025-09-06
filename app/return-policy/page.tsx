

import PublicLayout from "@/components/layout/PublicLayout"
import type React from "react"

const ReturnPolicy: React.FC = () => {
  return (
    <PublicLayout>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 mt-14">
        {/* Main Content of the Page */}
        <div className="bg-white rounded-lg p-4 sm:p-6 lg:p-8">
          <h1 className="text-xl sm:text-3xl font-bold text-gray-800 mb-6 mt-14">Return Policy</h1>

          {/* Popup Content */}
          <div className="mt-8 border border-gray-300 rounded-lg p-4 sm:p-6 bg-gray-50 shadow-md">
            {/* Entire Agreement */}
            <section className="mb-6 sm:mb-8">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-700 mb-3 sm:mb-4">Entire Agreement</h2>
              <p className="text-sm sm:text-base text-gray-600">
                These Conditions represent the complete and final agreement on the subject matter between WGI and the
                Buyer. They override any prior agreements, terms, or conditions (whether written or oral) that existed
                between the parties or their affiliates.
              </p>
            </section>

            {/* Acknowledgment */}
            <section className="mb-6 sm:mb-8">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-700 mb-3 sm:mb-4">Acknowledgment</h2>
              <p className="text-sm sm:text-base text-gray-600">
                The Buyer agrees that they are not relying on any representations or promises outside of what is
                explicitly included in these Conditions.
              </p>
            </section>

            {/* Applicability */}
            <section className="mb-6 sm:mb-8">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-700 mb-3 sm:mb-4">Applicability</h2>
              <p className="text-sm sm:text-base text-gray-600">
                Every contract between WGI and the Buyer (or the Buyer&apos;s subsidiaries) will adhere to these
                Conditions.
              </p>
            </section>

            {/* Acceptance of Terms */}
            <section className="mb-6 sm:mb-8">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-700 mb-3 sm:mb-4">Acceptance of Terms</h2>
              <p className="text-sm sm:text-base text-gray-600">
                The Buyer is deemed to have accepted these Conditions through one of the following actions:
              </p>
              <ul className="list-disc list-inside text-sm sm:text-base text-gray-600 mt-4">
                <li className="mb-2">
                  <span className="font-semibold">i)</span> Confirming acceptance via the WGI eCommerce platform.
                </li>
                <li className="mb-2">
                  <span className="font-semibold">ii)</span> Submitting a Purchase Order to WGI.
                </li>
                <li>
                  <span className="font-semibold">iii)</span> Receiving and accepting Products from WGI.
                </li>
              </ul>
            </section>

            {/* Footer Section */}
            <footer className="border-t mt-6 sm:mt-8 pt-4 text-gray-500 text-xs sm:text-sm">
              <p>
                These Terms and Conditions are governed by the laws of the jurisdiction where WGI is headquartered. Any
                disputes arising under these Conditions shall be resolved in the courts of the same jurisdiction.
              </p>
            </footer>
          </div>
        </div>
      </div>
    </PublicLayout>
  )
}

export default ReturnPolicy

