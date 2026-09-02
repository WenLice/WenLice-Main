import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MapPin, Phone, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactFormValues } from "@/lib/contactSchema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const inputClassName =
  "w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all";
const labelClassName =
  "text-xs font-medium text-slate-400 uppercase tracking-wider";

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });
  const isSubmitting = form.formState.isSubmitting;

  const onSubmit = async (data: ContactFormValues) => {
    setSubmitError(null);
    const apiBase = import.meta.env.VITE_API_BASE_URL;
    const formspreeId = import.meta.env.VITE_FORMSPREE_FORM_ID;
    const payload = {
      name: data.name,
      email: data.email,
      subject: data.subject || "(No subject)",
      message: data.message,
    };
    try {
      if (apiBase) {
        const res = await fetch(`${apiBase.replace(/\/$/, "")}/api/contact`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error((json as { error?: string }).error || "Send failed");
      } else if (formspreeId) {
        const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("Send failed");
      } else {
        await new Promise((r) => setTimeout(r, 800));
      }
      form.reset();
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        apiBase
          ? (err instanceof Error ? err.message : "Something went wrong. Please try again.")
          : formspreeId
            ? "Something went wrong. Please try again or email us directly."
            : "Email is not configured. Set VITE_API_BASE_URL or VITE_FORMSPREE_FORM_ID in .env to enable sending."
      );
    }
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="section-divider absolute top-0 left-0 right-0" />

      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full blur-[160px] bg-primary/4 pointer-events-none" />

      <div className="container relative z-10 mx-auto max-w-7xl rounded-[2.25rem] border border-[#171927] bg-[#171927] px-7 py-12 text-white shadow-[0_35px_100px_-55px_rgba(23,25,39,.55)] sm:px-10 lg:px-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.12fr_.88fr] lg:items-start lg:gap-14">
          {/* Contact info cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col pt-4 lg:pt-6"
          >
            <div className="mb-9">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#ff8b76]">Start with the problem</p>
              <h2 className="text-4xl font-bold tracking-[-.04em] text-white md:text-5xl">You do not need a perfect brief to begin.</h2>
              <p className="mt-5 max-w-lg text-base leading-7 text-slate-300">Tell us what is changing, what is slowing the business down, or what you want customers to do better. We’ll help turn that into a practical first move.</p>
            </div>
            <div className="mt-auto">
            {[
              { icon: Mail, value: "Info@wenlice.com" },
              { icon: Phone, value: "+91 7070586028" },
              { icon: MapPin, value: "B-128, First Floor, Sector-2, Gautam Buddha Nagar,\nNoida, Uttar Pradesh, India - 201301", multiline: true },
            ].map((item, i) => (
              <motion.div
                key={item.value}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ x: 4 }}
                className="flex items-center gap-4 border-b border-white/10 p-5 last:border-0"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#c8c9cb]/20 bg-[#c8c9cb]/10">
                  <item.icon size={18} className="text-[#c8c9cb]" />
                </div>
                <div>
                  <p className={`text-sm font-medium leading-6 text-white ${item.multiline ? "whitespace-pre-line" : ""}`}>{item.value}</p>
                </div>
              </motion.div>
            ))}
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-[1.5rem] border border-white/10 bg-white/[.04] p-8 lg:self-center"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[390px] flex-col items-center justify-center text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 12 }}
                  className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#c8c9cb]/10"
                  style={{ boxShadow: "0 0 40px -8px rgba(200, 201, 203, 0.3)" }}
                >
                  <Send size={26} className="text-[#c8c9cb]" />
                </motion.div>
                <h3 className="mb-2 font-display text-xl font-semibold text-white">Message Sent!</h3>
                <p className="text-center text-slate-300">We'll get back to you within 24 hours.</p>
              </motion.div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  {submitError && (
                    <p className="text-sm font-medium text-destructive" role="alert">
                      {submitError}
                    </p>
                  )}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className={labelClassName}>Name</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Your name"
                              className={inputClassName}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className={labelClassName}>Email</FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="you@company.com"
                              className={inputClassName}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className={labelClassName}>Subject</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Project inquiry"
                            className={inputClassName}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className={labelClassName}>Message</FormLabel>
                        <FormControl>
                          <Textarea
                            rows={4}
                            placeholder="Tell us about your project..."
                            className={inputClassName + " resize-none"}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={!isSubmitting ? { scale: 1.02 } : undefined}
                    whileTap={!isSubmitting ? { scale: 0.98 } : undefined}
                    className="!mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#c8c9cb] px-7 py-3.5 text-sm font-semibold text-[#151b2b] shadow-[0_14px_32px_-18px_rgba(200,201,203,.75)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white focus-visible:outline focus-visible:ring-2 focus-visible:ring-[#c8c9cb]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#171927] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message <Send size={16} />
                      </>
                    )}
                  </motion.button>
                </form>
              </Form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
