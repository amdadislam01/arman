import React, { useState } from "react";
import Navbar from "../Page/Shared/Navbar/Navbar";
import { Outlet } from "react-router";
import arman from "../assets/Arman.png";
import Footer from "../Page/Shared/Footer/Footer";
import VoiceGreeting from "../Components/VoiceGreeting/VoiceGreeting";

const Layout = () => {
  const [hasEntered, setHasEntered] = useState(false);
  return (
    <div className="relative min-h-screen bg-[#06070a] text-white selection:bg-indigo-500/30 font-sans overflow-x-hidden">
      {/* ১. গ্রিটিং স্ক্রিন (যদি ইউজার এখনো এন্টার না করে থাকে) */}
      {!hasEntered && <VoiceGreeting onEnter={() => setHasEntered(true)} />}
      {hasEntered && (
        <>
          {/* ১. ফিক্সড ব্যাকগ্রাউন্ড লেয়ার (ছবিটি মাঝখানে থাকবে) */}
          <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden flex justify-center items-center">
            {/* ইমেজের ওপরের ডার্ক ওভারলে */}
            <div className="absolute inset-0 bg-[#06070a]/40 z-10" />

            {/* রেডিয়াল গ্রেডিয়েন্ট মাস্ক (এটি ছবিকে চারপাশ থেকে ব্যাকগ্রাউন্ডের সাথে মিশিয়ে দেবে) */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#06070a_85%)] z-20" />

            {/* আপনার ছবি */}
            <img
              src={arman}
              alt="Mohammed Abdul Hakim Arman"
              className="h-[90vh] md:h-screen w-auto object-contain opacity-70 md:opacity-90 transition-all duration-1000 transform scale-110"
            />

            {/* অতিরিক্ত গ্লো ইফেক্ট (ছবির পেছনে একটি প্রিমিয়াম ভাইব দেওয়ার জন্য) */}
            <div className="absolute w-[500px] h-[500px] bg-indigo-600/20 blur-[150px] rounded-full z-0 opacity-50" />
          </div>

          {/* ২. কন্টেন্ট লেয়ার (সব টেক্সট এবং অন্যান্য এলিমেন্ট এর ওপর দিয়ে যাবে) */}
          <div className="relative z-30 flex flex-col min-h-screen">
            <header className="fixed top-0 left-0 w-full z-[100]">
              <Navbar />
            </header>

            <main className="flex-grow md:pt-20">
              <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
                {/* কন্টেন্টগুলো মাঝখানে বা বামে আপনার পছন্দমতো সাজাতে পারবেন */}
                <Outlet />
              </div>
            </main>

            <footer>
              <Footer />
            </footer>
          </div>
        </>
      )}
    </div>
  );
};

export default Layout;
