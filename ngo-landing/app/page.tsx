// app/page.tsx
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Top bar / Nav */}
      <header className="w-full h-[92px] border-b bg-white sticky top-0 z-20">
        <div className="max-w-6xl mx-auto flex items-center justify-between py-4 px-4 lg:px-0">
          <div className="flex flex-col items-center gap-2 top-22">
            {/* <span className="text-pink-400 font-bold text-[18px] font-sarina">Ngo</span>
            <span className="text-sm text-PINK-400 text-[18px] text-[#FF1376]">Foundation</span> */}
            <Image
              src="/logo.png"
              alt="Ngo Foundation Logo"
              width={100}
              height={100}
            />
          </div>
          <nav className="hidden md:flex py-4 items-center gap-12 text-sm">
            <a href="#programs" className="text-[16px] text-gray-400 hover:text-pink-600">
              Home
            </a>
            <a href="#about" className="text-[16px]  text-gray-400 hover:text-pink-600">
              Programs
            </a>
            <a href="#member" className="text-[16px]  text-gray-400 hover:text-pink-600">
              About Us
            </a>
            <a href="#contact" className="text-[16px] text-gray-400 hover:text-pink-600">
              Contact Us
            </a>
          </nav>
          <button className="ml-4 rounded-[4px] bg-pink-600 w-[108px] h-[48px] text-[16px] px-4 py-2 text-xs md:text-sm font-semibold text-white shadow hover:bg-pink-700">
            Donate
          </button>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO */}
        <section
          className="relative w-full h-[654px] md:h-[700px] lg:h-[800px] bg-cover bg-center overflow-hidden"
          style={{
            backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(/hero.jpg)"
          }}
        >
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl px-6 md:px-12 lg:px-16 w-full">
              <div className="max-w-6xl ml-18 space-y-4">
                <p className="text-[18px] font-poppins text-sm tracking-wider text-[#F998BB] font-medium">
                  Who we are
                </p>

                <h1 className="text-[48px] md:text-5xl sm:text-[32px] lg:text-6xl font-bold font-poppins leading-tight text-white">
                  Empowering Lives Through Skill Development
                </h1>

                <p className="text-[16px] md:text-lg text-gray-200 leading-relaxed w-[486px] h-[72px]">
                  Transforming potential into success by providing the tools, resources, and training needed to thrive in today's job market.            </p>

                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <button className="rounded-[4px] w-[144px] h-[56px] bg-pink-600 text-base font-semibold text-white shadow-lg hover:bg-pink-700 transition-colors">
                    Join us now
                  </button>
                  <button className="rounded-[4px] w-[144px] h-[56px] border-2 border-white bg-white px-8 py-3 text-base font-semibold text-pink-600 hover:bg-gray-100 transition-colors">
                    Donate
                  </button>
                </div>

                <div className="flex items-center gap-2 text-sm text-white pt-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-[16px]">1504878, Rm Nisha Nagar, Delhi</span>
                </div>

                <div className="flex flex-col text-left items-start gap-3 pt-6">
                  <div className="flex items-center">
                    <span className="inline-block h-10 w-10 rounded-full bg-pink-200" />
                    <span className="inline-block -ml-2 h-10 w-10 rounded-full bg-blue-200" />
                    <span className="inline-block -ml-2 h-10 w-10 rounded-full bg-yellow-200" />
                    <span className="inline-block -ml-2 h-10 w-10 rounded-full bg-green-200" />
                    <span className="inline-block -ml-2 h-10 w-10 rounded-full bg-purple-200" />
                  </div>
                  <p className="text-base font-poppins text-sm text-white-400 font-medium">
                    Join Our Organization
                  </p>
                </div>

              </div>
            </div>
          </div>

          {/* Navigation Arrow */}
          <button
            className="absolute right-6 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center hover:bg-white/50 transition-colors"
            aria-label="Next slide"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </section>

        {/* BRIDGE POTENTIAL STRIP */}
        <section className="bg-white">
          <p className="max-w-6xl uppercase text-[32px] text-black mx-auto py-10 px-4 lg:px-0 text-center font-bold leading-tight">
            Our mission is to <span className="text-pink-600">bridge potential</span> and <span className="text-pink-600">opportunity</span> through tailored training programs for all ages.
          </p>
        </section>

        {/* ABOUT */}
        <section id="about" className="bg-white px-6 md:px-16 py-16">
          <div className="max-w-6xl mx-auto border border-[#F998BB] p-10 md:p-16 relative">

            {/* Heading */}
            <h2 className="text-[32px] text-black font-bold font-poppins mb-10">
              About <span className="text-[#FF1376] font-poppins">Ngo</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-12 items-start">

              {/* Left Content */}
              <div className="space-y-6">

                {/* Bullet + Title */}
                <div className="flex items-center gap-6">
                  {/* Pink square */}
                  <div className="w-4 h-4 bg-[#FF1376]"></div>
                  <h3 className="text-[20px] font-semibold text-black font-poppins">
                    Who we are–
                  </h3>
                </div>

                {/* Paragraph */}
                <p className="text-[16px] text-gray-700 leading-relaxed text-justify font-poppins">
                  Founded in [Year], our organization has been at the forefront of workforce
                  development focusing on equipping underprivileged youth and adults with the
                  skills they need to succeed. From basic education to advanced vocational training,
                  we provide a range of programs designed to meet the unique needs of our community.
                </p>
              </div>

              {/* RIGHT IMAGE BLOCK WITH DECORATIONS */}

              <div className="relative w-fit mx-auto">




                <img
                  src="/circle.png"
                  className="absolute -top-6 -left-6 w-20 h-20 pointer-events-none select-none"
                  alt=""
                />


                <img
                  src="/rectangle.png"
                  className="absolute -top-4 right-0 w-16 h-16 pointer-events-none select-none"
                  alt=""
                />


                <img
                  src="/dots.png"
                  className="absolute -bottom-6 -right-6 w-28 pointer-events-none select-none"
                  alt=""
                />


                <img
                  src="/about.jpg"
                  alt="Student with laptop"
                  className="w-[380px] md:w-[420px] rounded-lg object-cover relative z-10"
                />

              </div>


            </div>
          </div>
        </section>

        <section id="vision" className="bg-white mx-auto px-6 md:px-16 py-16">
          <div className="max-w-6xl grid md:grid-cols-2 mx-auto gap-12 items-center">

            {/* Left Side */}
            <div>
              <img
                src="/laptop.jpg"
                alt="Student with laptop"
                className="w-[481px] h-[460px] md:w-[460px] rounded-lg object-cover relative z-10"
              />
            </div>

            {/* Right Side */}
            <div>
              <div className="space-y-4 border-1 w-[555px] h-[460px] border-pink-400 px-8 py-8">

                {/* Bullet + Title */}
                <div className="flex items-center gap-6">
                  {/* Pink square */}
                  <div className="w-4 h-4 bg-[#FF1376]"></div>
                  <h3 className="text-[20px] font-semibold text-black font-poppins">
                    Our Vision and mission
                  </h3>

                </div>

                {/* Paragraph */}
                <h3 className="text-[20px] font-medium text-black font-poppins">
                  "Unlocking Potential, Creating Opportunities."
                </h3>
                <p className="text-[16px] text-gray-700 leading-relaxed text-justify font-poppins">
                  Founded in [Year], our organization has been at the forefront of workforce
                  development focusing on equipping underprivileged youth and adults with the
                  skills they need to succeed. From basic education to advanced vocational training,
                  we provide a range of programs designed to meet the unique needs of our community.
                </p>

                <button className="px-4 py-4 w-[255px] h-[56px] bg-black font-semibold text-white text-base">Become Our Member</button>

              </div>


            </div>
          </div>
        </section>


        <section id="programs">
          <div className="w-full h-[1345px] bg-[#FFEBF2] mx-auto gap-12">
            <p className="max-w-4xl flex flex-col items-center mx-auto text-center">
              <span className="font-poppins font-semibold text-[28px] mt-12 md:text-[32px] text-[#D62062] tracking-wide">
                EXPLORE PROGRAMS
              </span>
              <span className="font-poppins font-semibold text-[20px] md:text-[26px] text-black">
                Empower Your Future with Our Tailored Programs
              </span>
            </p>


            <div className=" py-14">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-7xl mx-auto items-start">


                <div className="bg-white w-[480px] h-[296px] px-10 border-1 border-pink-200 py-8 rounded-md mx-auto">

                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-4 h-4 bg-[#FF1376] rounded-sm"></div>
                    <h3 className="text-[22px] font-semibold text-black font-poppins">
                      Ngo Programs
                    </h3>
                  </div>

                  {/* Paragraph */}
                  <p className="text-[18px] text-black leading-[1.7] font-poppins">
                    Our tailored programs empower individuals at every stage of life,
                    providing the skills and support needed to secure meaningful
                    employment and build a better future.
                  </p>
                </div>


                <div className="relative w-fit mx-auto">




                  <img
                    src="/circle.png"
                    className="absolute -left-8 w-20 h-20 pointer-events-none select-none"
                    alt=""
                  />


                  <img
                    src="/rectangle.png"
                    className="absolute -top-1 -right-12 w-25 h-25 pointer-events-none select-none"
                    alt=""
                  />


                  <img
                    src="/dots.png"
                    className="absolute -bottom-12 -right-12 w-28 pointer-events-none select-none"
                    alt=""
                  />


                  <img
                    src="/man.png"
                    alt="Student with laptop"
                    className="w-[380px] md:w-[420px] rounded-lg object-cover relative z-10"
                  />

                </div>
              </div>
            </div>


            <div className="py-16">
              <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">


                <div className="shadow-lg bg-white rounded-lg w-[346px] h-[527px] hover:border-2 hover:border-pink-300 overflow-hidden">

                  <div className="bg-[#D62062] text-white font-semibold px-6 py-4 text-[18px] font-poppins">
                    Employability at 12–18
                  </div>


                  <div className="px-6 py-6 text-gray-700 font-poppins">
                    <p>
                      We offer foundational skills training for youth, focusing on literacy,
                      numeracy, and life skills to prepare them for future education and
                      career opportunities.
                    </p>


                    <div className="border-b border-black-300 my-2"></div>
                    <p className="mt-4 font-semibold">Includes:</p>

                    <ul className="space-y-3 mt-4">
                      <li className="flex items-center gap-2">
                        <span className="text-[#D62062] text-[20px]">✔</span>
                        Basic education support
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-[#D62062] text-[20px]">✔</span>
                        Career awareness and exploration
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-[#D62062] text-[20px]">✔</span>
                        Mentorship and guidance
                      </li>
                    </ul>


                    <button className="mt-6 bg-black text-white px-6 py-3 rounded-md flex items-center gap-2 hover:bg-gray-800 transition">
                      Learn More <span>➤</span>
                    </button>
                  </div>
                </div>


                <div className="shadow-lg bg-white w-[346px] h-[527px] hover:border-2 hover:border-pink-300 rounded-lg overflow-hidden">
                  <div className="bg-[#D62062] text-white font-semibold px-6 py-4 text-[18px] font-poppins">
                    Employability at 19–30
                  </div>

                  <div className="px-6 py-6 text-gray-700 font-poppins">
                    <p>
                      We offer foundational skills training for youth, focusing on literacy,
                      numeracy, and life skills to prepare them for future education and
                      career opportunities.
                    </p>

                    <div className="border-b border-black-300 my-2"></div>
                    <p className="mt-4 font-semibold">Includes:</p>

                    <ul className="space-y-3 mt-4">
                      <li className="flex items-center gap-2">
                        <span className="text-[#D62062] text-[20px]">✔</span>
                        Basic education support
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-[#D62062] text-[20px]">✔</span>
                        Career awareness and exploration
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-[#D62062] text-[20px]">✔</span>
                        Mentorship and guidance
                      </li>
                    </ul>

                    <button className="mt-6 bg-black text-white px-6 py-3 rounded-md flex items-center gap-2 hover:bg-gray-800 transition">
                      Learn More <span>➤</span>
                    </button>
                  </div>
                </div>


                <div className="shadow-lg bg-white w-[346px] h-[527px] hover:border-2 hover:border-pink-300 rounded-lg overflow-hidden">
                  <div className="bg-[#D62062] text-white font-semibold px-6 py-4 text-[18px] font-poppins">
                    Employability at 30+
                  </div>

                  <div className="px-6 py-6 text-gray-700 font-poppins">
                    <p>
                      We offer foundational skills training for youth, focusing on literacy,
                      numeracy, and life skills to prepare them for future education and
                      career opportunities.
                    </p>

                    <div className="border-b border-black-300 my-2"></div>
                    <p className="mt-4 font-semibold">Includes:</p>

                    <ul className="space-y-3 mt-4">
                      <li className="flex items-center gap-2">
                        <span className="text-[#D62062] text-[20px]">✔</span>
                        Basic education support
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-[#D62062] text-[20px]">✔</span>
                        Career awareness and exploration
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-[#D62062] text-[20px]">✔</span>
                        Mentorship and guidance
                      </li>
                    </ul>

                    <button className="mt-6 bg-black text-white px-6 py-3 rounded-md flex items-center gap-2 hover:bg-gray-800 transition">
                      Learn More <span>➤</span>
                    </button>
                  </div>
                </div>

              </div>
            </div>



          </div>
        </section>


        <section id="member">
          <div className="w-full h-[1443px] bg-white mx-auto gap-12">
            <p className="max-w-4xl flex flex-col items-center mx-auto text-center">
              <span className="font-poppins font-semibold text-[28px] mt-12 md:text-[32px] text-[#D62062] tracking-wide">
                BECOME A MEMBER
              </span>
              <span className="font-poppins my-4 text-[20px] md:text-[26px] text-black">
                Join us in empowering lives and shaping futures.
              </span>
            </p>


            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

              {/* LEFT SECTION */}
              <div className="space-y-6">

                {/* Title + paragraph box */}
                <div className="bg-white w-[420px] py-8 px-4 rounded-md">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-4 h-4 bg-[#FF1376] rounded-sm"></div>
                    <h3 className="text-[22px] font-semibold text-black font-poppins">
                      Create an Impact
                    </h3>
                  </div>

                  <p className="text-[18px] text-black text-justify leading-[1.7] font-poppins">
                    As a member, you gain access to exclusive resources, career support, and a
                    community committed to making a difference. Choose a membership plan that
                    fits your needs and start making an impact today.
                  </p>
                </div>

                {/* Checklist Box */}
                <div className="bg-[#D62062] rounded-lg w-[420px] h-[210px] px-6 py-6 flex flex-col justify-center text-white font-poppins space-y-5 shadow-md">

                  <div className="flex items-start gap-3">
                    <img src="/Vector.png" className="w-5 h-5" />
                    <p className="text-[15px] font-semibold leading-[1.6]">
                      "Be part of a like-minded community."
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <img src="/Vector.png" className="w-5 h-5" />
                    <p className="text-[15px] font-semibold leading-[1.6]">
                      "Gain access to career-enhancing resources."
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <img src="/Vector.png" className="w-5 h-5" />
                    <p className="text-[15px] font-semibold leading-[1.6]">
                      "Empower others through your support."
                    </p>
                  </div>

                </div>
              </div>

              <div className="flex items-center justify-center gap-4">

                <div className="relative w-[190px] h-[295px] overflow-hidden shadow-md">
                  <img
                    src="/program1.jpg"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-white/20 fade-left"></div>
                </div>


                <div className="relative w-[241px] h-[389px] overflow-hidden shadow-md">
                  <img
                    src="/program2.jpg"
                    className="w-full h-full object-cover"
                  />
                </div>


                <div className="relative w-[190px] h-[295px] overflow-hidden shadow-md">
                  <img
                    src="/program3.jpg"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-white/20 fade-right"></div>
                </div>
              </div>


            </div>


            <div className="flex max-w-7xl flex-col mx-auto md:flex-row mt-12 items-center justify-center gap-24 py-10">

              {/* --- CARD 1 --- */}
              <div className="w-[319px] h-[485px] font-poppins bg-white shadow-xl rounded-xl p-6 border border-gray-200 hover:border-2 hover:border-pink-400 hover:shadow-2xl transition">
                <h3 className="font-semibold text-black text-lg">Basic plan</h3>
                <p className="text-2xl font-bold text-pink-600 mt-2">$19/mo</p>

                <hr className="my-6" />

                <p className="font-medium text-black mb-2">Includes:</p>

                <ul className="space-y-2 text-sm text-gray-600">
                  <li>✔ Feature text goes here</li>
                  <li>✔ Feature text goes here</li>
                  <li>✔ Feature text goes here</li>
                </ul>

                <div className="my-18">
                  <button className="w-[255px] h-[56px] bg-black text-white py-2 mt-6 rounded-[4px] hover:bg-gray-900 flex items-center justify-center gap-2">
                    <span>Become Our Member</span>
                    <img src="/arrow.png" className="h-3 w-3" alt="" />
                  </button>

                </div>
              </div>


              {/* --- CARD 2 (Highlighted) --- */}
              <div className="w-[319px] h-[485px] font-poppins bg-white shadow-xl rounded-xl  border-2 border-gray-200 p-6 hover:border-2 hover:border-pink-400 hover:shadow-2xl transition">
                <h3 className="font-semibold text-lg text-black">Most Popular</h3>
                <p className="text-2xl font-bold text-pink-600 mt-2">$19/mo</p>

                <hr className="my-6" />

                <p className="font-medium  text-black mb-2">Includes:</p>

                <ul className="space-y-2 text-sm text-gray-600">
                  <li>✔ Feature text goes here</li>
                  <li>✔ Feature text goes here</li>
                  <li>✔ Feature text goes here</li>
                </ul>

                <div className="my-18">
                  <button className="w-[255px] h-[56px] bg-black text-white py-2 mt-6 rounded-[4px] hover:bg-gray-900 flex items-center justify-center gap-2">
                    <span>Become Our Member</span>
                    <img src="/arrow.png" className="h-3 w-3" alt="" />
                  </button>
                </div>
              </div>


              {/* --- CARD 3 --- */}
              <div className="w-[319px] h-[485px] font-poppins bg-white rounded-xl p-6 border-2 border-gray-200 shadow-xl hover:border-2 hover:border-pink-400 hover:shadow-2xl transition">
                <h3 className="font-semibold text-lg text-black">Premium plan</h3>
                <p className="text-2xl font-bold text-pink-600 mt-2">$19/mo</p>

                <hr className="my-6" />

                <p className="font-medium text-black mb-2">Includes:</p>

                <ul className="space-y-2 text-sm text-gray-600">
                  <li>✔ Feature text goes here</li>
                  <li>✔ Feature text goes here</li>
                  <li>✔ Feature text goes here</li>
                </ul>
                <div className="my-18">
                  <button className="w-[255px] h-[56px] bg-black text-white py-2 mt-6 rounded-[4px] hover:bg-gray-900 flex items-center justify-center gap-2">
                    <span>Become Our Member</span>
                    <img src="/arrow.png" className="h-3 w-3" alt="" />
                  </button>
                </div>

              </div>

            </div>







          </div>

        </section>





        {/* PROGRAMS */}

        {/* BECOME A MEMBER */}


        {/* DONATION CTA */}
        <section className="bg-white">
          <div className="w-full max-w-6xl h-[603px] mx-auto border-10 border-[#FF1376] bg-gradient-to-r from-[#E40063] to-[#F6017C] rounded-[30px] p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 shadow-lg">

            {/* LEFT TEXT SECTION */}
            <div className="flex-1 text-white space-y-4">
              <h2 className="text-[42px] md:text-4xl font-bold leading-snug">
                Change Lives, One <br /> Donation at a Time.
              </h2>

              <p className="text-white/90 text-[18px] max-w-md">
                Your donation helps empower underprivileged individuals with the skills and opportunities needed for a brighter future.
              </p>

              <button className="bg-white text-[#E40063] text-base font-semibold px-6 py-3 rounded-full hover:bg-gray-100 transition flex items-center gap-2">
                Donate Now
                <img src="/arrow.png" alt="" className="w-3 h-3" />
              </button>
            </div>

            {/* RIGHT IMAGE GRID */}
     <div className="relative w-[460px] h-[600px] overflow-hidden rounded-xl">
  <img src="/img0.jpg" className="image image-1" />
  <img src="/img3.png" className="image image-2" />
  <img src="/img2.jpg" className="image image-3" />
  <img src="/img1.png" className="image image-4" />
  <img src="/img5.jpg" className="image image-5" />
  <img src="/img6.jpg" className="image image-6" />
</div>

          </div>


        </section>
      </main>

      {/* FOOTER */}
      <section id = "footer" className="bg-white">
            <footer id="contact" className="bg-black text-gray-300 pt-20 pb-6 mt-20">
        <div className="max-w-6xl mx-auto px-4 lg:px-0">
          <div className="grid md:grid-cols-4 gap-10 mb-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-pink-400 font-poppins font-bold text-[18px]">Ngo</span>
                <span className="text-sm text-gray-400">Foundation</span>
              </div>
              <p className="text-xs text-gray-400">
                At Ngo, we prioritize transparency, integrity, and inclusivity.
                These values guide us in our daily work as we bridge the gap
                between those in need and those willing to help.
              </p>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="font-semibold text-sm mb-3">Sign up for our newsletter</h4>
              <form className="flex flex-col gap-2"
              >
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full rounded-full border border-gray-700 bg-gray-900 px-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-pink-500"
                />
                <button
                  type="submit"
                  className="self-start rounded-full bg-pink-600 px-4 py-2 text-xs font-semibold text-white hover:bg-pink-700"
                >
                  Signup
                </button>
              </form>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-semibold text-sm mb-3">Useful links</h4>
              <ul className="space-y-1 text-xs text-gray-400">
                <li>Home</li>
                <li>Why Choose Us</li>
                <li>Our Programs</li>
                <li>Membership</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-sm mb-3">Our contacts</h4>
              <ul className="space-y-1 text-xs text-gray-400">
                <li>info@ngofoundation.org</li>
                <li>+123 456 789</li>
                <li>2301 Broadway, New York</li>
              </ul>
              <div className="flex gap-2 mt-4">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-gray-700 text-xs">
                  f
                </span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-gray-700 text-xs">
                  in
                </span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-gray-700 text-xs">
                  ig
                </span>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-gray-500 text-center border-t border-gray-800 pt-4">
            © Charity 123. All Rights Reserved 2025. Licensing.
          </p>
        </div>
      </footer>
      </section>
    
    </div>
  );
}

type ProgramCardProps = {
  title: string;
  image: string;
  points: string[];
};

function ProgramCard({ title, image, points }: ProgramCardProps) {
  return (
    <div className="flex flex-col rounded-2xl border border-pink-100 bg-white shadow-sm overflow-hidden">
      <div className="relative h-32">
        <Image src={image} alt={title} fill className="object-cover" />
      </div>
      <div className="p-4 space-y-3">
        <h3 className="text-sm font-semibold">{title}</h3>
        <ul className="text-xs text-gray-600 space-y-1">
          {points.map((p) => (
            <li key={p} className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-pink-500" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
        <button className="mt-3 inline-flex items-center justify-center rounded-full border border-gray-200 px-4 py-1.5 text-[11px] font-semibold text-gray-800 hover:border-pink-500 hover:text-pink-600">
          Learn More
        </button>
      </div>
    </div>
  );
}

type PricingCardProps = {
  name: string;
  price: string;
  features: string[];
  highlighted?: boolean;
};

function PricingCard({
  name,
  price,
  features,
  highlighted = false,
}: PricingCardProps) {
  return (
    <div
      className={`flex flex-col rounded-2xl border bg-white p-5 text-sm shadow-sm ${highlighted
        ? "border-pink-500 shadow-md scale-[1.02]"
        : "border-gray-200"
        }`}
    >
      <p className="text-xs text-gray-500 mb-1">{name}</p>
      <p className="text-xl font-bold mb-3">{price}</p>
      <p className="text-xs text-black mb-3">Includes:</p>
      <ul className="space-y-1 text-xs text-gray-600 flex-1">
        {features.map((f) => (
          <li key={f} className="flex gap-2">
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-pink-500" />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <button
        className={`mt-4 rounded-full px-4 py-2 text-xs font-semibold ${highlighted
          ? "bg-pink-600 text-white hover:bg-pink-700"
          : "border border-gray-300 text-gray-800 hover:border-pink-500 hover:text-pink-600"
          }`}
      >
        Become Our Member
      </button>
    </div>
  );
}
