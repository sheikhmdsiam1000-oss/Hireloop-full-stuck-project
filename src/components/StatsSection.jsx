"use client";

import { Card } from "@heroui/react";
import { Briefcase, Factory, Magnifier, Star } from "@gravity-ui/icons";
import { motion } from "motion/react"


export default function StatsSection() {
  return (
    <section
      className="relative bg-cover bg-center text-white py-16 md:py-20"
      style={{ backgroundImage: "url('/images/globe.png')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl md:text-xl font-semibold mb-8 md:mb-12 leading-snug">
          Assisting over 15,000 job seekers <br className="hidden sm:block" />
          find their dream positions.
        </h2>

        <motion.p animate={{ rotate: 360 }}>Absolute jobs finder</motion.p>
        <motion.p initial={{scale: 0}} animate={{ scale: 1}}>Took jobs</motion.p>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {/* Active Jobs */}
          <Card className="bg-black/70 text-white p-6 flex flex-col items-center">
            <Briefcase className="w-8 h-8 mb-2 text-blue-400" />
            <h3 className="text-lg sm:text-xl font-semibold text-center ">
               <span className="font-bold text-2xl text-orange-500">50K</span> <br />  <span className="">Active Jobs</span>
            </h3>
          </Card>

          {/* Companies */}
          <Card className="bg-black/70 text-white p-6 flex flex-col items-center">
            <Factory className="w-8 h-8 mb-2 text-green-400" />
            <h3 className="text-lg sm:text-xl font-semibold text-center">
               <span className="font-bold text-2xl text-blue-500">12K</span> <br />  <span>Companies</span>
            </h3>
          </Card>

          {/* Job Seekers */}
          <Card className="bg-black/70 text-white p-6 flex flex-col items-center">
            <Magnifier className="w-8 h-8 mb-2 text-purple-400" />
            <h3 className="text-lg sm:text-xl font-semibold text-center">
              <span className="font-bold text-2xl text-green-500">2M</span> <br />  <span>Job Seekers</span>
            </h3>
          </Card>

          {/* Satisfaction Rate */}
          <Card className="bg-black/70 text-white p-6 flex flex-col items-center">
            <Star className="w-8 h-8 mb-2 text-yellow-400" />
            <h3 className="text-lg sm:text-xl font-semibold text-center">
               <span className="font-bold text-2xl text-red-500">97%</span> <br />  <span>Satisfaction Rate</span>
            </h3>
          </Card>
        </div>
      </div>
    </section>
  );
}

