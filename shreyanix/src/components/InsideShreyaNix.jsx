import { motion } from "framer-motion";

const InsideShreyaNix = () => {
  return (
    <section className="bg-[#F5F7F9] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 md:px-8 overflow-hidden">

        {/* SECTION TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <h2
            className="
              text-3xl md:text-4xl font-semibold
              bg-gradient-to-r from-[#FF8F00] to-[#E53935]
              bg-clip-text text-transparent
            "
          >
            Inside ShreyaNix Solutions
          </h2>

          <p className="text-black/60 mt-3 max-w-2xl mx-auto">
            A closer look at how our team builds scalable digital solutions,
            supports global businesses, and drives innovation through technology.
          </p>
        </motion.div>

        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-14">

          {/* LEFT BLOCK */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.7 }}
            className="w-full"
          >
            <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4"
                alt="ShreyaNix UI UX and Web Development Process"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-6">
              <p className="text-sm text-[#FF8F00] mb-2">— Our Process</p>

              <h3 className="text-2xl md:text-3xl font-semibold text-black mb-4">
                From UI/UX Design to Scalable Web & SaaS Applications
              </h3>

              <p className="text-black/70 leading-relaxed">
                At ShreyaNix Solutions, our development process starts with deep
                user research and intuitive UI/UX design, followed by modern web
                and SaaS application development focused on performance,
                scalability, and security.
              </p>
            </div>
          </motion.div>

          {/* RIGHT BLOCKS */}
          <div className="flex flex-col gap-10 w-full">

            {/* BLOCK 1 */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.7 }}
              className="w-full"
            >
              <div className="aspect-[16/10] w-full rounded-xl overflow-hidden mb-4">
                <img
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7"
                  alt="24/7 Remote IT Support Team"
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-sm text-[#FF8F00] mb-1">Our Team</p>
              <h4 className="text-xl font-semibold text-black mb-2">
                24/7 Remote IT Support & Maintenance Services
              </h4>
              <p className="text-black/70 text-sm leading-relaxed">
                Our engineers provide continuous monitoring, bug fixes,
                and technical support to keep systems stable and secure.
              </p>
            </motion.div>

            {/* BLOCK 2 */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.7 }}
              className="w-full"
            >
              <div className="aspect-[16/10] w-full rounded-xl overflow-hidden mb-4">
                <img
                  src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
                  alt="Cloud Infrastructure and DevOps Automation"
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-sm text-[#FF8F00] mb-1">Innovation</p>
              <h4 className="text-xl font-semibold text-black mb-2">
                Cloud Infrastructure, DevOps & Automation
              </h4>
              <p className="text-black/70 text-sm leading-relaxed">
                We design cloud-native, automated infrastructures that scale
                efficiently while reducing deployment time and operational cost.
              </p>
            </motion.div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default InsideShreyaNix;
