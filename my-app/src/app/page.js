import Image from "next/image";
import { CalendarDays, Users, DollarSign } from "lucide-react";

export default function Page() {
  return (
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
          <h6 className="text-secondary text-lg md:text-2xl font-semibold">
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


      <div className="">
        <div>
          <h3></h3>
          <h1></h1>
          <p></p>
        </div>

      </div>




    </section>
  );
}
