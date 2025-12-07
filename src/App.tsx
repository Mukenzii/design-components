import { useState } from 'react';
import { InteractiveButton, ButtonState } from './components/InteractiveButton';

export default function App() {
  const [clickCount, setClickCount] = useState(0);

  const buttonStates: ButtonState[] = ['default', 'hover', 'active', 'disabled', 'focused'];

  const handleButtonClick = () => {
    setClickCount(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-slate-900 mb-2">Демонстрация состояний кнопки</h1>
          <p className="text-slate-600">Наведите, нажмите или переключите между различными состояниями</p>
        </div>

        {/* Interactive Button Section */}
        <div className="bg-slate-50 rounded-2xl p-8 mb-8 border border-slate-200">
          <h2 className="text-slate-900 mb-6 text-center">Интерактивная кнопка</h2>
          <div className="flex flex-col items-center gap-6">
            <div className="w-[280px] h-[56px]">
              <InteractiveButton onClick={handleButtonClick} />
            </div>
            <div className="text-center">
              <p className="text-slate-700">Количество нажатий: <span className="text-pink-500">{clickCount}</span></p>
              <p className="text-slate-500 text-sm mt-2">Попробуйте навести курсор, нажать или использовать Tab для фокуса</p>
            </div>
          </div>
        </div>

        {/* All States Display */}
        <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
          <h2 className="text-slate-900 mb-6 text-center">Все состояния кнопки</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {buttonStates.map((state) => (
              <div key={state} className="flex flex-col items-center gap-4">
                <div className="bg-white rounded-xl p-6 w-full flex items-center justify-center min-h-[120px] border border-slate-200 shadow-sm">
                  <div className="w-[280px] h-[56px]">
                    <InteractiveButton state={state} />
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-slate-900 capitalize">{state === 'default' ? 'По умолчанию' : state === 'hover' ? 'Наведение' : state === 'active' ? 'Нажатие' : state === 'disabled' ? 'Отключена' : 'Фокус'}</p>
                  <p className="text-slate-500 text-sm mt-1">{state}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* States Description */}
        <div className="mt-8 bg-slate-50 rounded-2xl p-8 border border-slate-200">
          <h2 className="text-slate-900 mb-6">Описание состояний</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-4 border border-slate-200">
              <h3 className="text-pink-500 mb-2">Default (По умолчанию)</h3>
              <p className="text-slate-600 text-sm">Обычное состояние кнопки в покое</p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-slate-200">
              <h3 className="text-pink-500 mb-2">Hover (Наведение)</h3>
              <p className="text-slate-600 text-sm">Когда курсор наведен на кнопку. Яркий цвет, тень и небольшой подъем</p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-slate-200">
              <h3 className="text-pink-500 mb-2">Active (Нажатие)</h3>
              <p className="text-slate-600 text-sm">Когда кнопка нажата. Темнее, вдавленный эффект</p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-slate-200">
              <h3 className="text-pink-500 mb-2">Disabled (Отключена)</h3>
              <p className="text-slate-600 text-sm">Неактивное состояние. Серый цвет, низкая прозрачность</p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-slate-200">
              <h3 className="text-pink-500 mb-2">Focused (Фокус)</h3>
              <p className="text-slate-600 text-sm">Когда кнопка в фокусе (Tab). Свечение вокруг кнопки</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}