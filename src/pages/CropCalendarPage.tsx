import React, { useState } from 'react';
import {
  Calendar as CalendarIcon,
  CheckCircle2,
  Clock,
  AlertCircle,
  Sparkles,
  ChevronRight,
  Sprout,
  ArrowRight,
  Plus
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useFarmData } from '../context/FarmDataContext';
import confetti from 'canvas-confetti';

interface CropCalendarPageProps {
  onNavigate: (path: string) => void;
}

export const CropCalendarPage: React.FC<CropCalendarPageProps> = () => {
  const { t } = useLanguage();
  const { cropLifecycle, toggleTaskCompletion } = useFarmData();

  const [selectedCrop, setSelectedCrop] = useState('Wheat (Sharbati)');
  const [sowingDate, setSowingDate] = useState('2025-11-05');
  const [activeStageId, setActiveStageId] = useState<number>(4); // CRI Tillering

  const handleTaskCheck = (stageId: number, taskId: string, currentlyCompleted: boolean) => {
    toggleTaskCompletion(stageId, taskId);

    if (!currentlyCompleted) {
      // Trigger subtle celebration confetti for completing farming milestones
      try {
        confetti({
          particleCount: 35,
          spread: 60,
          origin: { y: 0.85 },
          colors: ['#52b788', '#2d6a4f', '#d8f3dc'],
        });
      } catch {}
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/70 py-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full mb-2">
              <Sprout className="w-3.5 h-3.5" />
              <span>Full Lifecycle Agronomic Tracker</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              {t('calendar_title')}
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 max-w-2xl">
              {t('calendar_subtitle')}
            </p>
          </div>

          {/* Sowing & Crop Info Pill */}
          <div className="flex flex-wrap items-center gap-3 bg-white p-3 rounded-2xl border border-gray-200 shadow-2xs text-xs">
            <div>
              <span className="text-gray-400 font-bold block text-[10px] uppercase">Active Crop</span>
              <span className="font-black text-emerald-800">{selectedCrop}</span>
            </div>
            <div className="h-6 w-px bg-gray-200" />
            <div>
              <span className="text-gray-400 font-bold block text-[10px] uppercase">Sowing Date</span>
              <span className="font-bold text-gray-800">{sowingDate}</span>
            </div>
            <div className="h-6 w-px bg-gray-200" />
            <div>
              <span className="text-gray-400 font-bold block text-[10px] uppercase">Current Age</span>
              <span className="font-bold text-emerald-700">Day 22 (CRI Stage)</span>
            </div>
          </div>
        </div>

        {/* 9-Stage Horizontal Milestone Stepper */}
        <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs overflow-x-auto">
          <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wider mb-4">
            Wheat Crop Growth Roadmap (9 Stages)
          </h3>

          <div className="flex items-center space-x-3 min-w-[760px]">
            {cropLifecycle.map((stage) => {
              const isSelected = activeStageId === stage.id;
              const isCompleted = stage.status === 'Completed';
              const isInProgress = stage.status === 'In Progress';

              return (
                <button
                  key={stage.id}
                  onClick={() => setActiveStageId(stage.id)}
                  className={`flex-1 p-3 rounded-2xl border text-left transition ${
                    isSelected
                      ? 'border-emerald-700 bg-emerald-800 text-white shadow-md'
                      : isCompleted
                      ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900'
                      : isInProgress
                      ? 'border-amber-300 bg-amber-50/70 text-amber-950'
                      : 'border-gray-200 bg-gray-50 text-gray-600'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase mb-1">
                    <span>Stage {stage.id}</span>
                    {isCompleted ? (
                      <CheckCircle2 className={`w-3.5 h-3.5 ${isSelected ? 'text-emerald-300' : 'text-emerald-600'}`} />
                    ) : isInProgress ? (
                      <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-amber-300' : 'bg-amber-500'} animate-pulse`} />
                    ) : null}
                  </div>
                  <h4 className={`text-xs font-bold truncate ${isSelected ? 'text-white' : 'text-gray-900'}`}>
                    {stage.name.split('. ')[1] || stage.name}
                  </h4>
                  <span className={`text-[10px] block mt-0.5 ${isSelected ? 'text-emerald-200' : 'text-gray-400'}`}>
                    {stage.dayRange}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Stage Detail & Checklist */}
        {(() => {
          const stage = cropLifecycle.find((s) => s.id === activeStageId) || cropLifecycle[3];
          const completedCount = stage.tasks.filter((t) => t.completed).length;

          return (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-gray-100">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">
                      Stage {stage.id} of 9
                    </span>
                    <span className="text-xs text-gray-400 font-medium">
                      {stage.dayRange}
                    </span>
                  </div>
                  <h2 className="text-2xl font-black text-gray-900 mt-1">
                    {stage.name}
                  </h2>
                  <p className="text-xs text-gray-600 mt-1 max-w-xl">
                    {stage.description}
                  </p>
                </div>

                <div className="bg-gray-50 border border-gray-200 px-4 py-2 rounded-2xl text-right">
                  <span className="text-[10px] font-bold text-gray-400 uppercase block">
                    Tasks Progress
                  </span>
                  <span className="text-sm font-black text-gray-900">
                    {completedCount} / {stage.tasks.length} Done
                  </span>
                </div>
              </div>

              {/* Tasks List */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Field Tasks & Action Items
                </h4>

                {stage.tasks.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => handleTaskCheck(stage.id, task.id, task.completed)}
                    className={`p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                      task.completed
                        ? 'bg-gray-50/80 border-gray-200 text-gray-400'
                        : 'bg-white border-gray-200/90 hover:border-emerald-500 text-gray-900 shadow-2xs'
                    }`}
                  >
                    <div className="flex items-center space-x-3.5">
                      <div
                        className={`w-6 h-6 rounded-lg border flex items-center justify-center transition ${
                          task.completed
                            ? 'bg-emerald-700 border-emerald-700 text-white'
                            : 'border-gray-300 bg-white'
                        }`}
                      >
                        {task.completed && <CheckCircle2 className="w-4 h-4" />}
                      </div>

                      <div>
                        <span
                          className={`text-xs font-bold ${
                            task.completed ? 'line-through text-gray-400' : 'text-gray-900'
                          }`}
                        >
                          {task.title}
                        </span>
                        {task.dueDate && !task.completed && (
                          <span className="text-[11px] text-gray-400 block mt-0.5">
                            Target Date: {task.dueDate}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      {task.dueInDays && !task.completed && (
                        <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-2.5 py-1 rounded-full border border-amber-200">
                          Due in {task.dueInDays} days
                        </span>
                      )}

                      <span
                        className={`text-xs font-bold ${
                          task.completed ? 'text-gray-400' : 'text-emerald-700 hover:text-emerald-800'
                        }`}
                      >
                        {task.completed ? t('action_completed') : t('action_mark_done')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
};
