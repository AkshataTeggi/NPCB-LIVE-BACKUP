// pages/privacy-policy.tsx

import PublicLayout from "@/components/layout/PublicLayout";
import React from "react";

const PrivacyPolicy = () => {
  return (<PublicLayout>
    <div className="container mx-auto text-sm py-10 mt-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 mt-20">Privacy Policy</h1>
      <p className="mb-4">
        This privacy policy aims to give you information on how we collect and
        process your personal data which we hold about you, such as data you
        provide through this website and any other website we operate, when you
        purchase a product or service, or when you make an enquiry.
      </p>

      <h2 className="text-xl font-semibold mt-6">1. Information about us</h2>
      <p className="mb-4">
        Weston International Ltd (“WINT”) is the data controller responsible for
        protecting personal information you provide to us. WINT is registered in
        England and Wales under company number 04411310 and WGEO is registered in
        England and Wales under company number 04411285. The registered office
        address for both companies is: Chandler’s House Wilkinson Road, Love Lane
        Industrial Estate, Cirencester, Gloucestershire GL7 1YT, United Kingdom. We
        also have affiliated entities operating in the United States, EMEA, and APAC.
      </p>

      <h2 className="text-xl font-semibold mt-6">2. What is personal data?</h2>
      <p className="mb-4">
        Personal data is information that can be used to identify or relates to a
        living individual, such as your name, address, telephone number, and email
        address. It could also include other types of information associated with
        you, such as your IP address. Westcon does not collect sensitive personal
        data from persons who are not colleagues (such as health data).
      </p>

      <p className="mb-4">
        If you do not agree with this privacy policy, you must not send us any
        information or use this website or any other website we operate (this
        includes but is not limited to our customer-facing websites such as
        PartnerView, BlueSky, and PartnerPortal).
      </p>

      <h2 className="text-xl font-semibold mt-6">3. Which data subjects do we process personal data on?</h2>
      <p className="mb-4">
        In general, we process personal data related to staff members of
        organisations we have dealings with, such as customers, vendors, end users,
        non-stock suppliers, regulators, and tax authorities.
      </p>

      <h2 className="text-xl font-semibold mt-6">4. Collection of personal information</h2>
      <p className="mb-4">
        Westcon collects and stores business contact information from or about you
        when:
      </p>
      <ul className="list-disc pl-6 mb-4">
        <li>You make an enquiry or request information from us;</li>
        <li>We fulfill an order for your organisation;</li>
        <li>Your information is provided to us in the course of doing business or
          where we otherwise have dealings with your organisation;</li>
        <li>We collect your information as part of our onboarding procedures before
          we trade with you;</li>
        <li>You have requested marketing communications be sent to you;</li>
        <li>We get in touch with you about products and services that may be of
          interest;</li>
        <li>You create an account on one of our websites;</li>
        <li>You subscribe to our publications;</li>
        <li>You have attended an event which we have organised;</li>
        <li>You give us feedback;</li>
        <li>You enter one of our competitions;</li>
        <li>You complete a survey we send you;</li>
        <li>We receive personal data about you from third parties, such as a joint
          marketing campaign.</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6">5. Tracking</h2>
      <p className="mb-4">
        We may not respond to web browser “do not track” signals. If you would like
        additional information about online tracking and various opt-out mechanisms.
      </p>

      <h2 className="text-xl font-semibold mt-6">6. How we use personal information collected</h2>
      <p className="mb-4">
        Westcon may use personal information it collects from you or about you to:
      </p>
      <ul className="list-disc pl-6 mb-4">
        <li>Establish, develop and preserve our relationship with your organisation;</li>
        <li>Create, establish and administer your organisation’s accounts;</li>
        <li>Respond to your inquiries;</li>
        <li>Provide products or services you have purchased;</li>
        <li>Marketing and promotional purposes, product development, and content
          improvement;</li>
        <li>Authenticate the identity of persons contacting Westcon;</li>
        <li>Allow us and our business partners to meet contractual requirements;</li>
        <li>Ask for feedback on our services and products;</li>
        <li>Conduct research and analysis and monitor our services;</li>
        <li>Operate our business (including product development, auditing, and
          reconciliation);</li>
        <li>Meet our legal and regulatory requirements;</li>
        <li>Monitor website usage to help us develop services.</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6">7. Disclosure of personal information</h2>
      <p className="mb-4">
        Westcon may disclose your personal information to:
      </p>
      <ul className="list-disc pl-6 mb-4">
        <li>Companies within our corporate group;</li>
        <li>Third parties who need to be in possession of the information to undertake
          a transaction;</li>
        <li>Third parties required to enforce any agreement;</li>
        <li>Where required by law, such as under a court order or to regulators;</li>
        <li>Third-party contractors for data processing.</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6">8. Rights regarding the processing of personal data</h2>
      <p className="mb-4">
        Under data protection laws, you may under certain circumstances have the
        following rights:
      </p>
      <ul className="list-disc pl-6 mb-4">
        <li>Request access to your personal data;</li>
        <li>Request correction or erasure of your personal data;</li>
        <li>Object to processing of your personal data;</li>
        <li>Request restriction of processing or transfer of your personal data;</li>
        <li>Right to withdraw consent at any time.</li>
      </ul>

      <p className="mb-4">
        You may contact us at any time using the details below to exercise your data
        subject rights.
      </p>
    </div></PublicLayout>
  );
};

export default PrivacyPolicy;
