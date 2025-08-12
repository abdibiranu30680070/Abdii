import React from 'react';
import { Code, Coffee, Heart, Zap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">About Me</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Dedicated Software Engineering student with a passion for innovative technology solutions
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="prose prose-lg text-slate-700">
              <p className="mb-6">
                My name is Abdi Biranu, a dedicated Software Engineering student at Jigjiga University. 
                I am passionate about developing innovative software solutions and have hands-on experience 
                in full-stack development with a strong focus on creating meaningful user experiences.
              </p>
              <p className="mb-6">
                I have maintained a strong academic record with a CGPA of 3.75 and achieved a score of 75% 
                in my exit exam. My experience spans across machine learning, web development, and enterprise 
                solutions, with a particular interest in healthcare technology and system optimization.
              </p>
              <p>
                I am eager to grow my skills further by working on real-world projects and contributing to 
                impactful technology solutions that can make a difference in people's lives.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="text-center p-6 bg-slate-50 rounded-lg">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Code className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-1">Clean Code</h3>
                <p className="text-sm text-slate-600">Writing maintainable, scalable solutions</p>
              </div>

              <div className="text-center p-6 bg-slate-50 rounded-lg">
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Zap className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-1">Fast Learner</h3>
                <p className="text-sm text-slate-600">Quickly adapting to new technologies</p>
              </div>

              <div className="text-center p-6 bg-slate-50 rounded-lg">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Coffee className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-1">Problem Solver</h3>
                <p className="text-sm text-slate-600">Finding creative solutions to challenges</p>
              </div>

              <div className="text-center p-6 bg-slate-50 rounded-lg">
                <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Heart className="w-6 h-6 text-pink-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-1">User Focused</h3>
                <p className="text-sm text-slate-600">Prioritizing user experience in every project</p>
              </div>
            </div>
          </div>

          <div className="lg:order-first">
            <div className="relative">
              <img
                src="/src/assets/images.PNG"
                alt="Abdi Biranu"
                className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;