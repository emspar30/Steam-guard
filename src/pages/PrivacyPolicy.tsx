import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPolicy() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100">
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10 border-b border-slate-200 dark:border-slate-800">
        <button onClick={() => navigate(-1)} className="flex size-12 shrink-0 items-center justify-start cursor-pointer">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-12">Privacy Policy</h2>
      </div>

      <div className="px-4 pt-6 pb-12 space-y-6">
        <section>
          <h3 className="text-xl font-bold mb-2">1. Information We Collect</h3>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            We collect information you provide directly to us, such as when you create or modify your account, request on-demand services, contact customer support, or otherwise communicate with us. This information may include: name, email, phone number, postal address, profile picture, payment method, items requested (for delivery services), delivery notes, and other information you choose to provide.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-bold mb-2">2. How We Use Your Information</h3>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            We may use the information we collect about you to:
          </p>
          <ul className="list-disc pl-5 mt-2 text-slate-600 dark:text-slate-400 space-y-1">
            <li>Provide, maintain, and improve our Services.</li>
            <li>Perform internal operations, including, for example, to prevent fraud and abuse of our Services.</li>
            <li>Send or facilitate communications between you and a delivery partner.</li>
            <li>Send you communications we think will be of interest to you.</li>
          </ul>
        </section>

        <section>
          <h3 className="text-xl font-bold mb-2">3. Sharing of Information</h3>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            We may share the information we collect about you as described in this Statement or as described at the time of collection or sharing, including as follows:
          </p>
          <ul className="list-disc pl-5 mt-2 text-slate-600 dark:text-slate-400 space-y-1">
            <li>With delivery partners to enable them to provide the Services you request.</li>
            <li>With the general public if you submit content in a public forum.</li>
            <li>With third parties with whom you choose to let us share information.</li>
          </ul>
        </section>

        <section>
          <h3 className="text-xl font-bold mb-2">4. Location Information</h3>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            When you use the Services for delivery, we collect precise location data about the delivery trip from the StreamGuard app used by the delivery partner. We may also collect the precise location of your device when the app is running in the foreground or background.
          </p>
        </section>
      </div>
    </div>
  );
}
