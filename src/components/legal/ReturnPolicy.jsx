
import {
  RotateCcw,
  Mail,
  ReceiptText,
  ShieldCheck,
} from "lucide-react";

const ReturnPolicy = () => {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0D0D0D]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#E4E4E7] bg-white">
        <div className="pointer-events-none absolute left-1/2 top-[-180px] h-[450px] w-[700px] -translate-x-1/2 rounded-full bg-[#7C3AED]/8 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/20 bg-[#F3E8FF] px-4 py-2 text-sm font-medium text-[#7C3AED]">
              <RotateCcw size={16} />
              Returns & Refunds
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-[#0D0D0D] sm:text-5xl lg:text-6xl">
              Return Policy
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#52525B]">
              Please review our return and refund policy before requesting a
              refund for your online purchase.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-5 py-12 sm:px-8 lg:py-16">
        <article>
          {/* Policy */}
          <div className="rounded-2xl border border-[#E4E4E7] bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-8 flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F3E8FF] text-[#7C3AED]">
                <RotateCcw size={21} />
              </div>

              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#7C3AED]">
                  Return & Refund
                </p>

                <h2 className="text-2xl font-bold tracking-tight text-[#0D0D0D]">
                  Return Policy
                </h2>
              </div>
            </div>

            <div className="space-y-6 text-[15px] leading-8 text-[#52525B]">
              <p>
                If for any reason you are dissatisfied with your online
                purchase, refunds are accepted within{" "}
                <strong className="font-semibold text-[#0D0D0D]">
                  15 days of purchase
                </strong>{" "}
                only if you have not used the package or test series you have
                purchased.
              </p>

              <p>
                In order for us to process your refund, please send an email
                with your original receipt or transaction details. Our customer
                service team will issue you a{" "}
                <strong className="font-semibold text-[#0D0D0D]">
                  Return Authorization Number (RA Number)
                </strong>
                .
              </p>

              <div className="rounded-xl border border-[#7C3AED]/20 bg-[#F3E8FF] p-5">
                <div className="flex gap-3">
                  <ReceiptText
                    size={19}
                    className="mt-1 shrink-0 text-[#7C3AED]"
                  />

                  <p className="text-sm leading-7 text-[#5B21B6]">
                    Please keep your original receipt or transaction details
                    available when requesting a refund.
                  </p>
                </div>
              </div>

              <p>
                Returns should be sent by{" "}
                <strong className="font-semibold text-[#0D0D0D]">
                  Secure Mail
                </strong>{" "}
                so they may be tracked.
              </p>
            </div>
          </div>

          {/* Questions */}
          <div className="mt-8 rounded-2xl border border-[#E4E4E7] bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F3E8FF] text-[#7C3AED]">
                <Mail size={21} />
              </div>

              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#7C3AED]">
                  Questions
                </p>

                <h2 className="text-2xl font-bold text-[#0D0D0D]">
                  Please contact us
                </h2>
              </div>
            </div>
          </div>

          {/* Bottom Note */}
          <div className="mt-8 rounded-2xl border border-[#7C3AED]/20 bg-gradient-to-br from-[#F3E8FF] to-white p-6 sm:p-8">
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7C3AED]/10 text-[#7C3AED]">
                <ShieldCheck size={20} />
              </div>

              <p className="text-sm leading-7 text-[#52525B]">
                Please ensure that your purchase has not been used and that
                your refund request is made within 15 days of purchase.
              </p>
            </div>
          </div>

          <p className="mt-8 text-center text-xs text-[#71717A]">
            © {new Date().getFullYear()} Ranbhumi Institute. All rights
            reserved.
          </p>
        </article>
      </section>
    </main>
  );
};

export default ReturnPolicy;