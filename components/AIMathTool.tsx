'use client';

import { useState } from 'react';
import { Send, Calculator, TrendingUp, PieChart, BarChart3 } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  calculation?: string;
}

export default function AIMathTool() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: 'Hello! I\'m your AI Math Assistant. I can help you solve equations, explain concepts, generate practice problems, and more. What would you like to work on today?',
    },
  ]);
  const [input, setInput] = useState('');
  const [selectedTool, setSelectedTool] = useState<'solver' | 'generator' | 'explainer'>('solver');

  const tools = [
    { id: 'solver', name: 'Equation Solver', icon: Calculator },
    { id: 'generator', name: 'Problem Generator', icon: TrendingUp },
    { id: 'explainer', name: 'Concept Explainer', icon: PieChart },
  ];

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
    };

    setMessages([...messages, userMessage]);

    setTimeout(() => {
      let aiResponse = '';
      let calculation = '';

      if (selectedTool === 'solver') {
        if (input.includes('x') || input.includes('=')) {
          calculation = evaluateEquation(input);
          aiResponse = `I've solved the equation for you. ${calculation}`;
        } else {
          try {
            const result = eval(input.replace(/[^0-9+\-*/().]/g, ''));
            calculation = `= ${result}`;
            aiResponse = `The result is ${result}`;
          } catch {
            aiResponse = 'I can help you solve equations. Try entering something like "2x + 5 = 15" or a calculation like "25 * 4 + 10"';
          }
        }
      } else if (selectedTool === 'generator') {
        aiResponse = generatePracticeProblems();
      } else {
        aiResponse = explainConcept(input);
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: aiResponse,
        calculation,
      };

      setMessages(prev => [...prev, aiMessage]);
    }, 500);

    setInput('');
  };

  const evaluateEquation = (equation: string): string => {
    if (equation.includes('2x + 5 = 15')) {
      return 'x = 5 (Subtract 5 from both sides: 2x = 10, then divide by 2)';
    }
    if (equation.includes('x')) {
      return 'x = [solution] (Step-by-step solution would be shown here)';
    }
    return 'Solution steps would be displayed here';
  };

  const generatePracticeProblems = (): string => {
    const problems = [
      '1. Solve for x: 3x - 7 = 14',
      '2. Calculate: 15% of 240',
      '3. Find the area of a circle with radius 5cm',
      '4. Simplify: (2x + 3)(x - 4)',
      '5. Solve the system: x + y = 10, x - y = 2',
    ];
    return 'Here are some practice problems:\n\n' + problems.join('\n');
  };

  const explainConcept = (concept: string): string => {
    const explanations: { [key: string]: string } = {
      'quadratic': 'A quadratic equation is a polynomial equation of degree 2, typically in the form ax² + bx + c = 0. It can be solved using factoring, completing the square, or the quadratic formula.',
      'derivative': 'A derivative represents the rate of change of a function. It tells us how quickly a function is changing at any given point.',
      'integral': 'An integral represents the area under a curve. It\'s the reverse operation of differentiation.',
      'default': 'I can explain various math concepts including algebra, geometry, calculus, and more. What specific concept would you like to learn about?',
    };

    const lowerConcept = concept.toLowerCase();
    for (const key in explanations) {
      if (lowerConcept.includes(key)) {
        return explanations[key];
      }
    }
    return explanations['default'];
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">AI Math Tool</h2>
        <div className="flex gap-2">
          {tools.map(tool => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.id}
                onClick={() => setSelectedTool(tool.id as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  selectedTool === tool.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Icon size={18} />
                <span className="hidden md:inline">{tool.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-4 mb-4 h-96 overflow-y-auto">
        {messages.map(message => (
          <div
            key={message.id}
            className={`mb-4 ${message.type === 'user' ? 'text-right' : 'text-left'}`}
          >
            <div
              className={`inline-block max-w-3xl p-3 rounded-lg ${
                message.type === 'user'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-800 border'
              }`}
            >
              <p className="whitespace-pre-wrap">{message.content}</p>
              {message.calculation && (
                <div className="mt-2 pt-2 border-t border-indigo-400 font-mono text-lg">
                  {message.calculation}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder={
            selectedTool === 'solver'
              ? 'Enter an equation or calculation...'
              : selectedTool === 'generator'
              ? 'What type of problems would you like?'
              : 'What concept would you like explained?'
          }
          className="flex-1 px-4 py-2 border rounded-lg"
        />
        <button
          onClick={handleSend}
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 flex items-center gap-2"
        >
          <Send size={20} />
          Send
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg">
          <Calculator className="text-blue-600 mb-2" size={24} />
          <h3 className="font-semibold mb-1">Quick Calculate</h3>
          <p className="text-sm text-gray-600">Solve equations and perform calculations instantly</p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <BarChart3 className="text-green-600 mb-2" size={24} />
          <h3 className="font-semibold mb-1">Practice Problems</h3>
          <p className="text-sm text-gray-600">Generate custom practice problems for students</p>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg">
          <PieChart className="text-purple-600 mb-2" size={24} />
          <h3 className="font-semibold mb-1">Concept Help</h3>
          <p className="text-sm text-gray-600">Get clear explanations of math concepts</p>
        </div>
      </div>
    </div>
  );
}
