import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { fadeUp, staggerContainer } from "../utils/animations";


const EMAILJS_SERVICE_ID  = "service_8qxvof7";
const EMAILJS_TEMPLATE_ID = "template_hcjt74n";
const EMAILJS_PUBLIC_KEY  = "4NYGjr9b7HFIG8cpC";

const socials = [
  { icon: <FaEnvelope />, label: "rbhao2006@gmail.com", href: "mailto:rbhao2006@gmail.com" },
  { icon: <FaGithub />, label: "github.com/kleintrigger", href: "https://github.com/kleintrigger", external: true },
  { icon: <FaLinkedin />, label: "linkedin.com/in/robert-hao-lfw", href: "https://www.linkedin.com/", external: true },
];

const Contact = () => {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setStatus("sending");

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );

      setStatus("success");
      reset();
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");
    }
  };

  const inputCls = (err) =>
    `w-full px-4 py-3 rounded-xl bg-[#0f1628] text-[#dde8f8] text-[14px] outline-none transition-colors duration-200 ${
      err
        ? "border border-red-400/70 focus:border-red-400"
        : "border border-[#263358] focus:border-[#7c3aed]"
    }`;

  return (
    <section
      id="contact"
      className="relative py-[100px] pb-16 border-t border-[#1a2540] bg-[#070b18]"
    >
      <div className="max-w-[1100px] mx-auto px-6">

        {/* Header */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          className="mb-16 text-center"
        >
          <motion.h2 variants={fadeUp} className="text-3xl font-bold text-white">
            Contact Me
          </motion.h2>
          <motion.p variants={fadeUp} className="text-[#6b82a8]">
            Send me a message and I’ll get back to you.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Socials */}
          <div>
            {socials.map(({ icon, label, href, external }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="flex items-center gap-3 py-3 border-b border-[#1a2540] text-[#6b82a8]"
              >
                {icon}
                {label}
              </a>
            ))}
          </div>

          {/* Form */}
          <div>
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-white"
                >
                  <p className="text-xl font-bold">Message sent!</p>
                  <button onClick={() => setStatus("idle")}>
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  ref={formRef}
                  onSubmit={handleSubmit(onSubmit)}
                  className="flex flex-col gap-5"
                >
                  {/* Name */}
                  <div>
                    <input
                      type="text"
                      placeholder="Your Name"
                      className={inputCls(errors.user_name)}
                      name="user_name" // ✅ REQUIRED
                      {...register("user_name", { required: "Name required" })}
                    />
                    {errors.user_name && <p>{errors.user_name.message}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <input
                      type="email"
                      placeholder="Your Email"
                      className={inputCls(errors.user_email)}
                      name="user_email" // ✅ REQUIRED
                      {...register("user_email", { required: "Email required" })}
                    />
                    {errors.user_email && <p>{errors.user_email.message}</p>}
                  </div>

                  {/* Message */}
                  <div>
                    <textarea
                      rows={5}
                      placeholder="Your Message"
                      className={inputCls(errors.message)}
                      name="message" // ✅ REQUIRED
                      {...register("message", { required: "Message required" })}
                    />
                    {errors.message && <p>{errors.message.message}</p>}
                  </div>

                  {/* Error */}
                  {status === "error" && (
                    <p className="text-red-400">
                      Failed to send. Try again.
                    </p>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="bg-purple-600 text-white py-3 rounded-lg"
                  >
                    {status === "sending" ? "Sending..." : "Send Message"}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;