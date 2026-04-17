'use client'
import { motion } from 'framer-motion';
import ReasonCard from '@/components/ReasonCard';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import Reasons from '@/components/Reasons';


export default function HireMe() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden font-sans">
      <Navbar />
      <HeroSection />
      <Reasons />

      <ReasonCard
        number={1}
        title="I'm a very skilled Frontend Developer"
        content=" whether it's building my ui from scatch or adapting UI designs or improving the performance of my web applications-I am Him. Fun fact: I started my developer journey in 2024 when I started collage and as an anime fan the first project I worked on(before building any calculator or weather app) was a website where I can download anime series for free, I didnt know the implication at that time(crying emoji) I ended up building it and i started saving the anime series I had on media fire and hosting them from there, till when i shared my project with a friend of mine and he sat me down explaining copy rights issues for me(crying emoji) well after a couple or disappointed sighs i decided to change the project to a website for anime news and updates I called it OMINI but still I didnt feel that drive i felt when I was building the anime download site so after a while i abandoned it and started improving my css skills by building different designs from pinterest, still i didnt have a main project in mind till when we got a project from one of our officials in college to &apos;build something&apos; started brainstorming for a solid project- A problem solver, I thought of problems and the ones I could solve with my small Javascript knowledge and a lost and found platform website called Tracevault came to my mind, long story short, after a couple months of shinenigans I launched tracevault in March 2026. I went from building tracevault using vanila js to astrojs and express to using nextjs for both the frontend and backend."
        image="/images/one.jpeg"
        emoji="🔥"
      />

      <ReasonCard
        number={2}
        title="I love building cool stuff"
        content="I don't believe in 'boring tech'. If a new stack or technique will help me build what I want, I'll learn it. My eagerness to learn and build is top tier. I've even offered to work for free just to be part of something exciting. Some didn't end well because they said I was doing too much — putting my all in like it was my own product. But hey, you can't blame me. I learned NestJS because I joined ReferX, and today I'm using it to build my most important product, Buymebread."
        image="/images/two.jpeg"
        emoji="🚀"
      />

      <ReasonCard
        number={3}
        title="I have great communication & collaboration skills"
        content="I can almost make friends with anyone if we both want to. My collaboration game is top tier because I genuinely love learning. I'll listen to what you have to say no matter how small your knowledge on the topic is — every opinion has value. Talking to people also sparks ideas in my head. Understanding different POVs helps me build better solutions for real problems."
        image="/images/three.jpeg"
        emoji="🗣️"
      />

      <ReasonCard
        number={4}
        title="I'm good looking"
        content="You don't see a handsome, skilled developer every day. So this is your chance — get one in your company or startup. Or at least work with one."
        image="/images/four.jpeg"
        emoji="😎"
      />

      <ReasonCard
        number={5}
        title="I have a very good sense of humour"
        content="There's never a dull moment around me (except when I'm sad... and I hardly get sad because I'm always busy building). What's better than having an extremely skilled frontend developer who's also good-looking and entertaining in your team — especially when stress is constant? YOU NEED ME!!!"
        image="/images/five.jpeg"
        emoji="😂"
      />

      <ReasonCard
        number={6}
        title="I believe in simplicity & smart work"
        content="I’ve learned to work with tools that make me 10x more productive. AI tools are always by my side, so I ship better products 10x faster than your average skilled native developer. While they’re still scaffolding their project folder, I’m already getting real user feedback."
        image="/images/six.jpeg"
        emoji="⚡"
      />

      <ReasonCard
        number={7}
        title="Stop being behind"
        content="Hire me today."
        image="https://i.pinimg.com/736x/7d/14/1c/7d141c2b8f47f6d90ecbf208b70ea884.jpg"
        emoji="📈"
      />
      <section className="py-32 bg-yellow-400 text-black text-center">
        <motion.div
          initial={{ scale: 0.9 }}
          whileInView={{ scale: 1 }}
          className="max-w-2xl mx-auto px-6"
        >
          <h2 className="text-6xl font-black mb-8">So... what are you waiting for?</h2>
          <p className="text-2xl mb-12">Send me that job offer or let's build something unreal together.</p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href="mailto:muhammadhabbibi24434@gmail.com" className="bg-black text-white px-12 py-6 rounded-2xl text-xl font-bold hover:bg-gray-900 transition">
              Email Me
            </a>
            <a href="https://github.com/lcc33" target='_blank' className="border-2 border-black px-12 py-6 rounded-2xl text-xl font-bold hover:bg-black hover:text-white transition">
              Be amazed by my Github
            </a>
          </div>
        </motion.div>
      </section>
    </div>

  );
}