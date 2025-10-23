'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    id: 'faq-1',
    question: 'When is the RKS #3 event scheduled?',
    answer:
      'The RKS #3 event is scheduled for [Event Date]. Please check the event details page for the exact date and time. Early registration is recommended as spots are limited.',
  },
  {
    id: 'faq-2',
    question: 'How do I register for the event?',
    answer:
      'You can register by clicking the "Register Now" button on our website. Create an account, select your preferred package, and complete the payment process. You will receive a confirmation email with your registration details.',
  },
  {
    id: 'faq-3',
    question: 'What payment methods do you accept?',
    answer:
      'We accept bank transfers and online payment methods. After selecting your package, you will receive detailed payment instructions including bank account information and payment deadline.',
  },
  {
    id: 'faq-4',
    question: 'Can I modify my registration after submitting?',
    answer:
      'Yes, you can modify your registration up to 7 days before the event. Log in to your account, go to your registration details, and make the necessary changes. Contact our support team if you need assistance.',
  },
  {
    id: 'faq-5',
    question: 'What is included in each package?',
    answer:
      'Each package includes event access, welcome kit, meals, and event merchandise. Premium packages include additional benefits like VIP seating and exclusive merchandise. Check the Packages section for detailed information.',
  },
  {
    id: 'faq-6',
    question: 'Is there a refund policy?',
    answer:
      'Refunds are available up to 14 days before the event. Cancellations made within 14 days of the event are non-refundable. Please contact our support team for refund requests.',
  },
  {
    id: 'faq-7',
    question: 'How will I receive my QR code?',
    answer:
      'Once your registration is confirmed by our admin team, you will receive an email with your QR code. You can also view your QR code in your account dashboard. Present this QR code at the event for check-in.',
  },
  {
    id: 'faq-8',
    question: 'Can I add more family members to my registration?',
    answer:
      'Yes, you can add family members by selecting a larger package or purchasing add-ons. Each family member will need to be registered individually. Contact our support team for bulk registration assistance.',
  },
];

export function FAQSection() {
  return (
    <section className="w-full py-20 sm:py-32 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Find answers to common questions about the RKS #3 event.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-2">
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="border border-slate-200 dark:border-slate-700 rounded-lg px-4 overflow-hidden transition-all hover:border-blue-400 dark:hover:border-blue-500"
              >
                <AccordionTrigger className="text-left font-semibold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 py-4 px-0">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-700 dark:text-slate-300 px-0 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Contact Support */}
        <div className="max-w-3xl mx-auto mt-16 p-8 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-800">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
            Didn't find your answer?
          </h3>
          <p className="text-slate-700 dark:text-slate-300">
            Contact our support team at{' '}
            <a
              href="mailto:support@rks3.com"
              className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
            >
              support@rks3.com
            </a>{' '}
            or call us at{' '}
            <a
              href="tel:+62123456789"
              className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
            >
              +62 123 456 789
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

