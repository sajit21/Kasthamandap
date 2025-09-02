import Image from "next/image";
import { CalendarDays, Users, DollarSign, CheckCircle } from "lucide-react";
import { ArrowRight } from "lucide-react";

export default function Page() {
  return (
    <>
      <section className="relative w-full h-[50rem]">
        <Image
          src="/Bg-img/banner1.jpg"
          alt="Banner"
          fill
          priority
          style={{ objectFit: "cover", objectPosition: "top" }}
        />

        <div className="absolute top-1/2 -translate-y-1/2 w-full">
          <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-20 text-left">
            <h6 className="text-[rgb(78_163_86_/_87%)] text-lg md:text-2xl font-semibold">
              CARING FOR LIFE
            </h6>
            <h1 className="text-primary text-2xl md:text-5xl font-bold mt-2 leading-snug">
              Leading the way <br /> <span>in Medical Experience</span>
            </h1>
            <button className="mt-6 px-6 py-3 bg-secondary text-white rounded-3xl hover:bg-primary transition">
              Our Services
            </button>
          </div>
        </div>

        <div className="absolute w-full left-0 bottom-0 translate-y-1/2">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-6 sm:px-12 md:px-20">
            {/* Div 1 */}
            <div className="flex items-center gap-4 bg-primary py-6 px-6 rounded-xl shadow-md">
              <CalendarDays className="w-8 h-8 md:w-10 md:h-10 text-white" />
              <div>
                <h3 className="font-semibold text-white text-sm md:text-base">
                  Flexible Scheduling
                </h3>
                <p className="text-white text-xs md:text-sm">
                  Book appointments that fit your lifestyle.
                </p>
              </div>
            </div>

            {/* Div 2 */}
            <div className="flex items-center gap-4 bg-secondary py-6 px-6 rounded-xl shadow-md">
              <Users className="w-8 h-8 md:w-10 md:h-10 text-primary" />
              <div>
                <h3 className="font-semibold text-gray-800 text-sm md:text-base">
                  Trusted by Clients
                </h3>
                <p className="text-gray-600 text-xs md:text-sm">
                  Serving thousands of satisfied patients.
                </p>
              </div>
            </div>

            {/* Div 3 */}
            <div className="flex items-center gap-4 bg-primary py-6 px-6 rounded-xl shadow-md">
              <DollarSign className="w-8 h-8 md:w-10 md:h-10 text-white" />
              <div>
                <h3 className="font-semibold text-white text-sm md:text-base">
                  Affordable Care
                </h3>
                <p className="text-white text-xs md:text-sm">
                  Quality healthcare at reasonable costs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Section (separate, starts below hero) */}
      <section className="mt-40 max-w-7xl mx-auto px-6 md:px-12 service-custom">
        <div className="w-full flex flex-col justify-center gap-6 mx-auto ">
          <div className="flex flex-col justify-center items-center text-center">
            <h3 className="text-sm md:text-lg px-4 py-3 font-medium text-secondary">
              WELCOME TO KASTHAMANDAP
            </h3>
            <h1 className=" text-sm sm:text-lg md:text-2xl px-4 py-3 font-semibold text-primary">
              A Great Place to Receive Care
            </h1>
            <p className="text-xs md:text-sm px-4 py-3 font-medium text-gray-700">
              We are dedicated to offering comprehensive medical care tailored
              to each patient’s needs. Our healthcare services combine advanced
              treatments with compassionate support, ensuring that every
              individual receives the attention and expertise they deserve.
            </p>
          </div>

          <div className="flex justify-center items-center px-8 py-3">
            <button className="flex items-center gap-2 text-primary hover:text-secondary group">
              Learn More
              <ArrowRight className="w-4 h-4 transform transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>

          <div className="relative w-full h-[25rem]">
            <Image
              src="/Bg-img/docs.png"
              alt="docs"
              fill
              className="object-cover rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* services */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 mt-40">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h5 className="text-sm md:text-lg text-secondary font-medium">
            Care you can believe in
          </h5>
          <h2 className="text-base sm:text-xl md:text-3xl text-primary font-semibold mt-2">
            Our Services
          </h2>
        </div>

        {/* Parent Wrapper */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr_1fr] gap-8 items-start">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-4">
            {/* Box 1 */}
            <div className="flex flex-col items-center text-center p-4 border shadow-sm rounded-lg bg-white">
              <img
                src="/icons/tape.svg"
                alt="Free Checkup"
                className="w-8 h-8 text-secondary mb-2"
              />
              <p className="text-sm md:text-base font-medium">Free Checkup</p>
            </div>

            {/* Box 2 */}
            <div className="flex flex-col items-center text-center p-4 border shadow-sm rounded-lg bg-white">
              <img
                src="/icons/heart.svg"
                alt="Cardiogram"
                className="w-8 h-8 text-secondary mb-2"
              />
              <p className="text-sm md:text-base font-medium">Cardiogram</p>
            </div>

            {/* Box 3 */}
            <div className="flex flex-col items-center text-center p-4 border shadow-sm rounded-lg bg-white">
              <img
                src="/icons/medkit.svg"
                alt="DNA Testing"
                className="w-8 h-8 text-secondary mb-2"
              />
              <p className="text-sm md:text-base font-medium">DNA Testing</p>
            </div>

            {/* Box 4 */}
            <div className="flex flex-col items-center text-center p-4 border shadow-sm rounded-lg bg-white">
              <img
                src="/icons/blood.svg"
                alt="Blood Bank"
                className="w-8 h-8 text-secondary mb-2"
              />
              <p className="text-sm md:text-base font-medium">Blood Bank</p>
            </div>
          </div>

        

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 ">
          <div className="flex flex-col gap-6 lg:order-1">
            <h3 className="font-bold text-lg md:text-2xl text-primary ">
              A Passion For Putting Patients First
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[2rem] sm:gap-[5rem] text-sm md:text-base">
              {/* Left Column */}
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-secondary" />
                  <span>Personalized Treatment</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-secondary" />
                  <span>24/7 Emergency Services</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-secondary" />
                  <span>Skilled Specialists</span>
                </li>
              </ul>

              {/* Right Column */}
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-secondary" />
                  <span>Modern Equipment</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-secondary" />
                  <span>Compassionate Care</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-secondary" />
                  <span>Trusted by Families</span>
                </li>
              </ul>
            </div>

            <p className="text-gray-600 text-sm md:text-base mr-8">
              We believe healthcare should be accessible, reliable, and built on
              trust. Our dedicated team ensures that every patient receives the
              best possible care.
            </p>
            <p className="text-gray-600 text-sm md:text-base ">
              From preventive services to advanced treatments, we are committed
              to creating a healthier community by putting patients at the
              center of everything we do.
            </p>
          </div>

          {/* Right Div - Two Images */}
          <div className="flex flex-col gap-4 lg:order-2">
            <Image
              src="/Bg-img/Image1.jpg"
              alt="Healthcare service 1"
              width={400}
              height={250}
              className="rounded-lg shadow-md object-cover"
            />
            <Image
              src="/Bg-img/Image2.jpg"
              alt="Healthcare service 2"
              width={400}
              height={250}
              className="rounded-lg shadow-md object-cover"
            />
          </div>
          </div>
        </div>
      </section>
    </>
  );
}
