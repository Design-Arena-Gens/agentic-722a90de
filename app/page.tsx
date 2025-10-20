'use client';

import { useState } from 'react';
import { Calendar, BookOpen, Calculator, Gamepad2 } from 'lucide-react';
import SchedulePlanner from '@/components/SchedulePlanner';
import BookLibrary from '@/components/BookLibrary';
import AIMathTool from '@/components/AIMathTool';
import MathGames from '@/components/MathGames';

export default function Home() {
  const [activeModule, setActiveModule] = useState('schedule');

  const modules = [
    { id: 'schedule', name: 'Schedule Planner', icon: Calendar, component: SchedulePlanner },
    { id: 'library', name: 'Book Library', icon: BookOpen, component: BookLibrary },
    { id: 'aitool', name: 'AI Math Tool', icon: Calculator, component: AIMathTool },
    { id: 'games', name: 'Math Games', icon: Gamepad2, component: MathGames },
  ];

  const ActiveComponent = modules.find(m => m.id === activeModule)?.component || SchedulePlanner;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-indigo-900">Math Teacher Assistant</h1>
          <p className="text-gray-600 mt-1">Your comprehensive teaching companion</p>
        </div>
      </header>

      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-1">
            {modules.map((module) => {
              const Icon = module.icon;
              return (
                <button
                  key={module.id}
                  onClick={() => setActiveModule(module.id)}
                  className={`flex items-center gap-2 px-6 py-4 font-medium transition-all ${
                    activeModule === module.id
                      ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50'
                      : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
                  }`}
                >
                  <Icon size={20} />
                  <span>{module.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <ActiveComponent />
      </main>
    </div>
  );
}
