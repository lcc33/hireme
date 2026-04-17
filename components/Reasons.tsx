import { motion } from "framer-motion"


export default function Reasons() {
  return (
    <section id="reasons" className="max-w-4xl mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        <p className="text-2xl leading-relaxed">
          A lot of people call me Aizen, well that's because I adopted the name and character because of my love(no homo) for that character and his way of thinking.
        </p>

        <p className="text-2xl leading-relaxed">
          so anywhere you hear the name Aizen in a tech space just know that there's a 90% chance they're talking about me
        </p>

        <div className="pt-12 border-t border-gray-800">
          <h2 className="text-6xl font-black tracking-tighter mb-10 text-yellow-400">
            Here are 7 solid reasons why you should hire me:
          </h2>
        </div>
      </motion.div>
    </section>
  )
}