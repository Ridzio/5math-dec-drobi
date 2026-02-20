/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  BookOpen, 
  PenTool, 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  Info, 
  Calculator,
  ArrowRightLeft,
  Divide,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

interface Problem {
  id: string;
  question: string;
  answer: string;
  type: 'input';
  hint?: string;
}

// --- Components ---

const TheorySection: React.FC<{ title: string; children: React.ReactNode; icon?: React.ReactNode }> = ({ title, children, icon }) => (
  <section className="mb-12 bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
    <div className="flex items-center gap-3 mb-4 border-b border-slate-100 pb-4">
      {icon && <div className="text-indigo-600">{icon}</div>}
      <h2 className="text-2xl font-bold text-slate-800 tracking-tight">{title}</h2>
    </div>
    <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
      {children}
    </div>
  </section>
);

const ExampleBox: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="my-4 p-4 bg-indigo-50 border-l-4 border-indigo-500 rounded-r-lg font-medium text-indigo-900 italic">
    {children}
  </div>
);

const GridMath: React.FC<{ rows: string[][]; highlightCol?: number; highlightRow?: number }> = ({ rows, highlightCol, highlightRow }) => (
  <div className="inline-block bg-white border border-slate-200 p-2 font-mono text-lg">
    <table className="border-collapse">
      <tbody>
        {rows.map((row, ri) => (
          <tr key={ri}>
            {row.map((cell, ci) => (
              <td 
                key={ci} 
                className={`w-8 h-8 text-center border border-slate-100 ${ri === highlightRow || ci === highlightCol ? 'bg-indigo-50' : ''}`}
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Fraction: React.FC<{ num: React.ReactNode; den: React.ReactNode; whole?: React.ReactNode }> = ({ num, den, whole }) => (
  <div className="inline-flex items-center align-middle mx-1">
    {whole && <span className="mr-1">{whole}</span>}
    <div className="flex flex-col items-center">
      <div className="pb-0.5 text-center px-1 text-sm sm:text-base leading-none">{num}</div>
      <div className="w-full border-t border-slate-800"></div>
      <div className="pt-0.5 text-center px-1 text-sm sm:text-base leading-none">{den}</div>
    </div>
  </div>
);

const MathExp: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex items-center flex-wrap gap-2 font-mono text-lg">
    {children}
  </div>
);

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'theory' | 'practice'>('theory');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Record<string, boolean | null>>({});

  const problems: Problem[] = [
    { id: 'p1', question: '8,3 ⋅ 6 =', answer: '49,8', type: 'input' },
    { id: 'p2', question: '6,4 : 8 =', answer: '0,8', type: 'input' },
    { id: 'p3', question: '0,24 : 6 =', answer: '0,04', type: 'input' },
    { id: 'p4', question: '2270,5 : 100 =', answer: '22,705', type: 'input' },
    { id: 'p5', question: '302 : 100 =', answer: '3,02', type: 'input' },
    { id: 'p6', question: '1093,1 : 17 =', answer: '64,3', type: 'input' },
    { id: 'p7', question: '0,0832 : 64 =', answer: '0,0013', type: 'input' },
    { id: 'p8', question: 'Среднее арифметическое оценок 4, 3, 3, 2, 4 равно:', answer: '3,2', type: 'input' },
    { id: 'p10', question: '0,67 : 100 =', answer: '0,0067', type: 'input' },
    { id: 'p11', question: 'Среднее арифметическое 45,2, 127,07, 90,37 и 100,1 равно:', answer: '90,685', type: 'input' },
    { id: 'p16', question: 'Среднее арифметическое трёх чисел — 18. Найди третье число, если первое в 2,5 раза больше третьего, а второе в 1,5 раза больше третьего.', answer: '10,8', type: 'input', hint: 'Сумма 18 * 3 = 54. 2.5x + 1.5x + x = 54' },
  ];

  const handleCheck = (id: string) => {
    const problem = problems.find(p => p.id === id);
    if (!problem) return;
    
    const userAnswer = answers[id]?.replace('.', ',').trim();
    const isCorrect = userAnswer === problem.answer;
    setResults(prev => ({ ...prev, [id]: isCorrect }));
  };

  const progress = useMemo(() => {
    const correct = Object.values(results).filter(v => v === true).length;
    return Math.round((correct / problems.length) * 100);
  }, [results, problems.length]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <Calculator size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight hidden sm:block">Десятичные Дроби</h1>
          </div>
          
          <nav className="flex bg-slate-100 p-1 rounded-xl">
            <button 
              onClick={() => setActiveTab('theory')}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'theory' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <div className="flex items-center gap-2">
                <BookOpen size={16} />
                <span>Теория</span>
              </div>
            </button>
            <button 
              onClick={() => setActiveTab('practice')}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'practice' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <div className="flex items-center gap-2">
                <PenTool size={16} />
                <span>Задачник</span>
              </div>
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <div className="text-right hidden xs:block">
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Прогресс</div>
              <div className="text-sm font-mono font-bold text-indigo-600">{progress}%</div>
            </div>
            <div className="w-12 h-12 rounded-full border-2 border-slate-200 flex items-center justify-center relative overflow-hidden">
              <div 
                className="absolute bottom-0 left-0 w-full bg-indigo-100 transition-all duration-500" 
                style={{ height: `${progress}%` }}
              />
              <span className="relative z-10 text-xs font-bold">{Object.values(results).filter(v => v === true).length}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'theory' ? (
            <motion.div
              key="theory"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <TheorySection title="Что такое десятичная дробь?" icon={<Info size={24} />}>
                <p>Часто мы встречаемся с дробями со знаменателями 10, 100, 1000 и т. д.</p>
                <ExampleBox>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span>1 г = <Fraction num="1" den="1000" /> кг,</span>
                    <span>1 мм = <Fraction num="1" den="10" /> см,</span>
                    <span>4 см 3 мм = <Fraction num="3" den="10" whole="4" /> см</span>
                  </div>
                </ExampleBox>
                <p>Числа со знаменателями 10, 100, 1000 и т. д. договорились записывать без знаменателя. Для этого знаменатель дроби не пишут, а целую часть и числитель записывают через запятую.</p>
                <ul className="list-disc pl-5 space-y-4 mt-4">
                  <li>Число <Fraction num="3" den="10" whole="4" /> записывают <strong>4,3</strong> и говорят: «4 целых и 3 десятых».</li>
                  <li>Число <Fraction num="19" den="100" whole="5" /> записывают <strong>5,19</strong> и говорят: «5 целых и 19 сотых».</li>
                  <li>Число <Fraction num="21" den="100" /> записывают <strong>0,21</strong> и говорят: «0 целых и 21 сотая».</li>
                </ul>
                <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl flex gap-4 items-start">
                  <div className="bg-amber-500 text-white p-1 rounded-full shrink-0">
                    <CheckCircle2 size={16} />
                  </div>
                  <p className="text-amber-900 text-sm font-medium">
                    <strong>Обрати внимание!</strong> Сколько нулей в знаменателе, столько цифр после запятой у десятичной дроби. Например, число <Fraction num="3" den="100" whole="1" /> записывают 1,03 и говорят: «1 целая и 3 сотых».
                  </p>
                </div>
              </TheorySection>

              <TheorySection title="Разряды десятичных дробей" icon={<ArrowRightLeft size={24} />}>
                <p>Десятичная дробь состоит из целой части (все цифры до запятой) и дробной части (все цифры после запятой).</p>
                <div className="overflow-x-auto my-6">
                  <table className="w-full border-collapse bg-white border border-slate-200 rounded-lg overflow-hidden">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="border border-slate-200 p-2 text-xs uppercase text-slate-500">Тысячи</th>
                        <th className="border border-slate-200 p-2 text-xs uppercase text-slate-500">Сотни</th>
                        <th className="border border-slate-200 p-2 text-xs uppercase text-slate-500">Десятки</th>
                        <th className="border border-slate-200 p-2 text-xs uppercase text-slate-500 bg-indigo-50">Единицы,</th>
                        <th className="border border-slate-200 p-2 text-xs uppercase text-slate-500">Десятые</th>
                        <th className="border border-slate-200 p-2 text-xs uppercase text-slate-500">Сотые</th>
                        <th className="border border-slate-200 p-2 text-xs uppercase text-slate-500">Тысячные</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-slate-200 p-3 text-center font-mono"></td>
                        <td className="border border-slate-200 p-3 text-center font-mono"></td>
                        <td className="border border-slate-200 p-3 text-center font-mono">2</td>
                        <td className="border border-slate-200 p-3 text-center font-mono bg-indigo-50 font-bold">5,</td>
                        <td className="border border-slate-200 p-3 text-center font-mono">5</td>
                        <td className="border border-slate-200 p-3 text-center font-mono">7</td>
                        <td className="border border-slate-200 p-3 text-center font-mono">0</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-sm text-slate-500 italic">Пример: число 25,5701 в таблице разрядов.</p>
              </TheorySection>

              <TheorySection title="Перевод обыкновенных дробей в десятичные" icon={<ChevronRight size={24} />}>
                <p>Чтобы представить обыкновенные дроби <Fraction num="1" den="5" />, <Fraction num="3" den="4" />, <Fraction num="2" den="125" /> в виде десятичных дробей, сначала умножают числитель и знаменатель на такое число, чтобы в знаменателе получалась разрядная единица (10, 100, 1000 и т. д.).</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="text-xs text-slate-400 mb-1">Пример 1</div>
                    <MathExp>
                      <Fraction num="1" den="5" />
                      <span>=</span>
                      <Fraction num={<>1 ⋅ 2</>} den={<>5 ⋅ 2</>} />
                      <span>=</span>
                      <Fraction num="2" den="10" />
                      <span>= 0,2</span>
                    </MathExp>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="text-xs text-slate-400 mb-1">Пример 2</div>
                    <MathExp>
                      <Fraction num="3" den="4" />
                      <span>=</span>
                      <Fraction num={<>3 ⋅ 25</>} den={<>4 ⋅ 25</>} />
                      <span>=</span>
                      <Fraction num="75" den="100" />
                      <span>= 0,75</span>
                    </MathExp>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="text-xs text-slate-400 mb-1">Пример 3</div>
                    <MathExp>
                      <Fraction num="2" den="125" />
                      <span>=</span>
                      <Fraction num={<>2 ⋅ 8</>} den={<>125 ⋅ 8</>} />
                      <span>=</span>
                      <Fraction num="16" den="1000" />
                      <span>= 0,016</span>
                    </MathExp>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-red-50 border border-red-100 rounded-xl flex gap-4 items-start">
                  <div className="bg-red-500 text-white p-1 rounded-full shrink-0">
                    <X size={16} />
                  </div>
                  <p className="text-red-900 text-sm">
                    <strong>Важно!</strong> Не все обыкновенные дроби можно перевести в десятичную дробь. Например, дроби <Fraction num="1" den="3" />, <Fraction num="2" den="7" /> нельзя умножить так, чтобы в знаменателе получилось 10, 100, 1000.
                  </p>
                </div>

                <div className="mt-8">
                  <p className="mb-4">В случае смешанного числа умножают дробную часть, а целая часть не меняется:</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <MathExp>
                        <Fraction num="1" den="2" whole="73" />
                        <span>=</span>
                        <Fraction num={<>1 ⋅ 5</>} den={<>2 ⋅ 5</>} whole="73" />
                        <span>=</span>
                        <Fraction num="5" den="10" whole="73" />
                        <span>= 73,5</span>
                      </MathExp>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <MathExp>
                        <Fraction num="17" den="50" whole="102" />
                        <span>=</span>
                        <Fraction num={<>17 ⋅ 2</>} den={<>50 ⋅ 2</>} whole="102" />
                        <span>=</span>
                        <Fraction num="34" den="100" whole="102" />
                        <span>= 102,34</span>
                      </MathExp>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <MathExp>
                        <Fraction num="11" den="250" whole="9" />
                        <span>=</span>
                        <Fraction num={<>11 ⋅ 4</>} den={<>250 ⋅ 4</>} whole="9" />
                        <span>=</span>
                        <Fraction num="44" den="1000" whole="9" />
                        <span>= 9,044</span>
                      </MathExp>
                    </div>
                  </div>
                </div>
              </TheorySection>

              <TheorySection title="Перевод десятичных дробей в обыкновенные" icon={<ArrowRightLeft size={24} />}>
                <p>При переводе десятичной дроби в обыкновенную в числителе дроби записывают число, стоящее после запятой, а разрядная единица в знаменателе (10, 100, 1000 и т. д.) содержит столько же нулей, сколько знаков после запятой в десятичной дроби.</p>
                <div className="flex flex-wrap items-center gap-6 mt-4">
                  <MathExp><span>0,3 =</span> <Fraction num="3" den="10" /></MathExp>
                  <MathExp><span>0,17 =</span> <Fraction num="17" den="100" /></MathExp>
                  <MathExp><span>0,231 =</span> <Fraction num="231" den="1000" /></MathExp>
                  <MathExp><span>0,0007 =</span> <Fraction num="7" den="10000" /></MathExp>
                </div>
                <p className="mt-6">Если десятичная дробь содержит целую часть, то её переводят в смешанное число и целую часть записывают перед дробной.</p>
                <div className="flex flex-wrap items-center gap-6 mt-4">
                  <MathExp><span>15,3 =</span> <Fraction num="3" den="10" whole="15" /></MathExp>
                  <MathExp><span>6,0019 =</span> <Fraction num="19" den="10000" whole="6" /></MathExp>
                </div>
              </TheorySection>

              <TheorySection title="Умножение десятичных дробей" icon={<Calculator size={24} />}>
                <h3 className="text-lg font-semibold mb-2">На натуральное число:</h3>
                <p>1) умножить её на это число, не обращая внимания на запятую;<br/>
                2) в полученном произведении отделить запятой столько цифр справа, сколько их отделено запятой в десятичной дроби.</p>
                
                <h3 className="text-lg font-semibold mb-2 mt-8">На 10, 100, 1000:</h3>
                <p>Перенести запятую на столько цифр <strong>вправо</strong>, сколько нулей в множителе.</p>
                <ExampleBox>
                  15,0982 ⋅ 10 = 150,982<br/>
                  703,4 ⋅ 100 = 70340<br/>
                  0,091 ⋅ 1000 = 91
                </ExampleBox>
              </TheorySection>

              <TheorySection title="Деление десятичных дробей" icon={<Divide size={24} />}>
                <p>Для деления десятичной дроби на натуральное число:</p>
                <ol className="list-decimal pl-5 space-y-2">
                  <li>Разделить целую часть на это число.</li>
                  <li>Поставить в частном запятую и продолжить деление.</li>
                </ol>
                
                <h3 className="text-lg font-semibold mb-2 mt-8">На 10, 100, 1000:</h3>
                <p>Перенести запятую на столько цифр <strong>влево</strong>, сколько нулей в делителе.</p>
                <ExampleBox>
                  27,5 : 10 = 2,75<br/>
                  347,3 : 100 = 3,473<br/>
                  51048,1 : 1000 = 51,0481
                </ExampleBox>
              </TheorySection>

              <TheorySection title="Среднее арифметическое" icon={<Calculator size={24} />}>
                <div className="p-6 bg-indigo-600 text-white rounded-2xl shadow-xl mb-6">
                  <div className="text-xs uppercase font-bold opacity-70 mb-2 tracking-widest">Формула</div>
                  <div className="text-2xl font-serif italic">
                    Среднее арифметическое = (Сумма всех чисел) / (Количество слагаемых)
                  </div>
                </div>
                <p>Пример: среднее арифметическое 42,1 и 45,3:</p>
                <ExampleBox>(42,1 + 45,3) : 2 = 87,4 : 2 = 43,7</ExampleBox>
              </TheorySection>
            </motion.div>
          ) : (
            <motion.div
              key="practice"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 mb-8">
                <h2 className="text-2xl font-bold mb-2">Практические задания</h2>
                <p className="text-slate-500">Выполни вычисления и впиши ответы. Используй запятую для десятичных дробей.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {problems.map((p, index) => (
                  <div key={p.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-indigo-200 transition-colors group">
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Задание {index + 1}</span>
                      {results[p.id] === true && <CheckCircle2 className="text-emerald-500" size={20} />}
                      {results[p.id] === false && <XCircle className="text-rose-500" size={20} />}
                    </div>
                    
                    <div className="text-lg font-medium mb-4 text-slate-800">
                      {p.question}
                    </div>

                    <div className="flex gap-2">
                      <input 
                        type="text"
                        value={answers[p.id] || ''}
                        onChange={(e) => setAnswers(prev => ({ ...prev, [p.id]: e.target.value }))}
                        onKeyDown={(e) => e.key === 'Enter' && handleCheck(p.id)}
                        placeholder="Ответ..."
                        className={`flex-1 px-4 py-2 rounded-xl border font-mono transition-all outline-none ${
                          results[p.id] === true ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 
                          results[p.id] === false ? 'border-rose-200 bg-rose-50 text-rose-700' : 
                          'border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'
                        }`}
                      />
                      <button 
                        onClick={() => handleCheck(p.id)}
                        className="px-4 py-2 bg-slate-900 text-white rounded-xl hover:bg-indigo-600 transition-colors font-medium text-sm"
                      >
                        Проверить
                      </button>
                    </div>

                    {p.hint && (
                      <div className="mt-4 p-3 bg-slate-50 rounded-lg text-xs text-slate-500 flex gap-2">
                        <Info size={14} className="shrink-0 mt-0.5" />
                        <span>{p.hint}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {progress === 100 && (
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-emerald-500 text-white p-8 rounded-3xl text-center shadow-2xl shadow-emerald-200 mt-12"
                >
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={48} />
                  </div>
                  <h3 className="text-3xl font-bold mb-2">Отлично!</h3>
                  <p className="text-emerald-50 opacity-90">Ты успешно справился со всеми заданиями учебника.</p>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="max-w-5xl mx-auto px-4 py-12 text-center text-slate-400 text-sm">
        <p>© 2026 Интерактивный учебник по математике</p>
      </footer>
    </div>
  );
};

export default App;
