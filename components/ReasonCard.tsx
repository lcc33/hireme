// components/ReasonCard.tsx
import { motion } from 'framer-motion';
import Image from 'next/image';

type ReasonProps = {
  number: number;
  title: string;
  content: string;
  image: string;        // path to your photo
  emoji?: string;
};

export default function ReasonCard({ number, title, content, image, emoji }: ReasonProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="grid md:grid-cols-2 gap-12 items-center py-20 border-b border-gray-800 last:border-none"
    >
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-yellow-400 text-black rounded-2xl flex items-center justify-center text-4xl font-black">
            {number}
          </div>
          <h3 className="text-4xl md:text-5xl font-bold tracking-tight">{title}</h3>
        </div>

        <div className="text-xl leading-relaxed text-gray-300">
          {content}
        </div>
      </div>

      {/* Your photo with polaroid / creative frame like the inspo image */}
      <motion.div
        whileHover={{ rotate: 2, scale: 1.02 }}
        className="relative mx-auto"
      >
        <div className="bg-white p-4 shadow-2xl rotate-[-3deg] border border-gray-700">
          <Image
            src={image}
            alt={`Reason ${number}`}
            width={500}
            height={500}
            className="w-full object-cover"
          />
          {emoji && <div className="absolute -bottom-4 -right-4 text-6xl">{emoji}</div>}
        </div>

        {/* Decorative elements like the inspo */}
        <div className="absolute -top-6 -left-6 text-yellow-400 text-8xl opacity-30">✦</div>
      </motion.div>
    </motion.div>
  );
}