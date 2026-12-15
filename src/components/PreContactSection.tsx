import { motion } from "framer-motion";
import { getCompletedYears } from "@/lib/experienceYears";

const stats = [
  { startDate: "2023-09-05", label: "Community & Youth Engagement" },
  { startDate: "2024-09-05", label: "In Digital Marketing" },
  { value: "360°", label: "From Strategy to Execution" },
];

const PreContactSection = () => {
  return (
    <section className="pt-2 pb-14 px-8 md:px-12 bg-card font-rajdhani" role="region" aria-label="Overview stats">
      <div className="max-w-[84rem] mx-auto">
        <motion.div
          className="grid sm:grid-cols-3 gap-3"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
        >
          {stats.map((item, i) => {
            const isMid = i === 1;
            const value = "startDate" in item
              ? `${getCompletedYears(item.startDate)}+ Years`
              : item.value;

            return (
              <div
                key={item.label}
                className={`py-14 px-6 flex flex-col items-center justify-center gap-1 text-center border ${
                  isMid ? "bg-[#3a3a3a] border-[#3a3a3a] select-none" : "border-[#e4dbcf]"
                }`}
              >
                <p className={`font-rajdhani text-[2.4rem] font-semibold leading-none tracking-tight ${isMid ? "text-[#f5f1eb]" : "text-[#3a3a3a]"}`}>
                  {value}
                </p>
                <p className={`text-[0.75rem] font-normal uppercase tracking-[0.16em] ${isMid ? "text-[#c8bfb5]" : "text-[#6f655a]"}`}>{item.label}</p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default PreContactSection;
