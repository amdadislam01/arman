import React from "react";
import { motion } from "framer-motion";
import { MailPlus, MapPin, Phone, Send } from "lucide-react";
import { FiFacebook, FiGithub, FiLinkedin } from "react-icons/fi";

const ContactSection = () => {
  const contactInfo = [
    {
      icon: MailPlus,
      label: "Email",
      value: "armanhd16@gmail.com",
      link: "mailto:sayhanahmed1@gmail.com",
      color: "text-orange-200",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Chittagong, Bangladesh",
      link: "https://www.google.com/maps/search/Chittagong,+Bangladesh",
      color: "text-purple-500",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+880 1315-315449",
      link: "tel:+8801315-315449",
      color: "text-cyan-400",
    },
  ];

  const socialLinks = [
    {
      id: 1,
      name: "GitHub",
      url: "https://github.com/a-h-arman-hussain",
      icon: FiGithub,
    },
    {
      id: 2,
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/mohammed-abdul-hakim-arman",
      icon: FiLinkedin,
    },
    {
      id: 3,
      name: "Facebook",
      url: "https://www.facebook.com/a.h.arman.hussain",
      icon: FiFacebook,
    },
    {
      id: 4,
      name: "Telegram",
      url: "https://t.me/mohammed_abdul_hakim_arman",
      icon: Send,
    },
  ];

  const shimmerVariants = {
    initial: { x: "-100%" },
    animate: {
      x: "100%",
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "linear",
      },
    },
  };

  return (
    <section className="py-24 relative overflow-hidden flex flex-col items-center">
      {/* ব্যাকগ্রাউন্ড শ্যাডো - ইমেজের মতো ডার্ক ভাইব দেওয়ার জন্য */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-purple-900/5 blur-[120px] -z-10" />

      <div className="container text-center">
        {/* হেডার সেকশন */}
        <div className="mb-16 space-y-4">
          <motion.span
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
            className="text-[10px] font-bold text-indigo-400 uppercase block mb-3"
          >
            Get in touch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-4"
          >
            Let's{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30 italic">
              Work Together.
            </span>
          </motion.h2>
          <p className="text-white/40 text-[11px] uppercase tracking-widest max-w-md mx-auto mb-2">
            Have a project in mind or just want to chat? Feel free to reach out!
          </p>
          <div className="w-full flex justify-center">
            <div className="w-64 h-[1.5px] bg-white/10 mt-2 relative overflow-hidden">
              <motion.div
                animate={{ left: ["-100%", "100%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"
              />
            </div>
          </div>
        </div>

        {/* কন্টাক্ট ইনফো কার্ডস গ্রিড */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {contactInfo.map((info, i) => (
            <motion.a
              key={i}
              href={info.link}
              target={info.label === "Location" ? "_blank" : "_self"} // ম্যাপ নতুন ট্যাবে খুলবে
              rel="noopener noreferrer"
              whileHover={{ y: -5 }}
              className="bg-[#111111]/60 backdrop-blur-3xl border border-white/[0.05] p-10 rounded-[2rem] flex flex-col items-center gap-4 group transition-all hover:border-white/10 cursor-pointer"
            >
              <div className="p-4 rounded-2xl bg-white/5 group-hover:bg-white/10 transition-colors">
                <info.icon size={22} className={info.color} />
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black text-white/20 uppercase tracking-widest text-center">
                  {info.label}
                </p>
                <p className="text-white font-bold text-sm tracking-tight text-center">
                  {info.value}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* সোশ্যাল কানেক্ট সেকশন */}
        <div className="bg-[#111111]/40 backdrop-blur-3xl border border-white/[0.05] p-12 rounded-[2.5rem] space-y-8 mb-12">
          <h3 className="text-white font-black text-lg tracking-tight">
            Connect With Me
          </h3>
          <div className="flex justify-center gap-4">
            {socialLinks.map((social, i) => (
              <motion.a
                href={social.url}
                key={i}
                target="_blank" // এটি দিলে নতুন ট্যাবে লিংক ওপেন হবে
                rel="noopener noreferrer" // সিকিউরিটির জন্য এটি জরুরি
                whileHover={{
                  scale: 1.1,
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                }}
                whileTap={{ scale: 0.9 }}
                className="w-14 h-14 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-white/40 hover:text-white hover:border-white/10 transition-all shadow-lg"
              >
                <social.icon size={20} />
              </motion.a>
            ))}
          </div>
        </div>

        {/* মেইন ইমেইল বাটন - ইমেজের মতো ডিজাইন */}
        <a href="mailto:armanhd16@gmail.com">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group mt-16 mb-2 relative flex items-center gap-3 px-8 lg:px-10 py-3.5 lg:py-4 rounded-full text-[10px] lg:text-xs font-black tracking-widest uppercase overflow-hidden border border-white/20 bg-white/5 backdrop-blur-xl transition-all duration-500 mx-auto"
          >
            <MailPlus
              size={18}
              className="transition-transform text-indigo-400"
            />
            <span className="relative z-10 flex items-center gap-2 text-white">
              Send Me an Email
            </span>
            <motion.div
              variants={shimmerVariants}
              initial="initial"
              animate="animate"
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent md:hidden"
            />

            {/* Desktop Layer: শুধু md এ দেখা যাবে এবং শুধু হোভারে চলবে */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </motion.button>
        </a>
      </div>
    </section>
  );
};

export default ContactSection;
