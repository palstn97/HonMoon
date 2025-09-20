import React, { useState } from 'react';
import { type WeddingStep } from '../../types/wedding';
import { Check, Edit2, X, Calendar, Clock } from 'lucide-react';

interface StepCardProps {
  step: WeddingStep;
  onEdit: (step: WeddingStep) => void;
  onToggleComplete: (stepId: string) => void;
  onDelete: (stepId: string) => void;
  isEditable?: boolean;
}

export const StepCard: React.FC<StepCardProps> = ({
  step,
  onEdit,
  onToggleComplete,
  onDelete,
  isEditable = true,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedStep, setEditedStep] = useState<WeddingStep>(step);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-red-600 bg-red-100';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100';
      case 'low':
        return 'text-green-600 bg-green-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'high':
        return '높음';
      case 'medium':
        return '보통';
      case 'low':
        return '낮음';
      default:
        return '보통';
    }
  };

  const handleSave = () => {
    onEdit(editedStep);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedStep(step);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
        <div className="space-y-3">
          <input
            type="text"
            value={editedStep.title}
            onChange={(e) =>
              setEditedStep({ ...editedStep, title: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
            placeholder="단계 제목"
          />

          <textarea
            value={editedStep.description}
            onChange={(e) =>
              setEditedStep({ ...editedStep, description: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
            rows={3}
            placeholder="단계 설명"
          />

          <div className="flex gap-4">
            <select
              value={editedStep.priority}
              onChange={(e) =>
                setEditedStep({
                  ...editedStep,
                  priority: e.target.value as 'high' | 'medium' | 'low',
                })
              }
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
            >
              <option value="high">높음</option>
              <option value="medium">보통</option>
              <option value="low">낮음</option>
            </select>

            <input
              type="number"
              value={editedStep.estimatedDuration || ''}
              onChange={(e) =>
                setEditedStep({
                  ...editedStep,
                  estimatedDuration: e.target.value
                    ? parseInt(e.target.value)
                    : undefined,
                })
              }
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
              placeholder="예상 소요일"
              min="1"
            />

            <input
              type="date"
              value={editedStep.dueDate || ''}
              onChange={(e) =>
                setEditedStep({
                  ...editedStep,
                  dueDate: e.target.value || undefined,
                })
              }
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              onClick={handleCancel}
              className="px-3 py-1 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <button
              onClick={handleSave}
              className="px-3 py-1 text-green-600 hover:text-green-800 transition-colors"
            >
              <Check className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`
      bg-white border rounded-lg p-4 shadow-sm transition-all duration-200 hover:shadow-md
      ${step.isCompleted ? 'border-green-200 bg-green-50' : 'border-gray-200'}
    `}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3 flex-1">
          <button
            onClick={() => onToggleComplete(step.id)}
            className={`
              mt-1 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors
              ${
                step.isCompleted
                  ? 'bg-green-500 border-green-500 text-white'
                  : 'border-gray-300 hover:border-green-400'
              }
            `}
          >
            {step.isCompleted && <Check className="w-3 h-3" />}
          </button>

          <div className="flex-1">
            <h3
              className={`
              font-semibold mb-1
              ${
                step.isCompleted
                  ? 'text-gray-600 line-through'
                  : 'text-gray-800'
              }
            `}
            >
              {step.title}
            </h3>

            <p
              className={`
              text-sm mb-2
              ${step.isCompleted ? 'text-gray-500' : 'text-gray-600'}
            `}
            >
              {step.description}
            </p>

            <div className="flex flex-wrap gap-2 text-xs">
              <span
                className={`px-2 py-1 rounded-full ${getPriorityColor(
                  step.priority,
                )}`}
              >
                {getPriorityText(step.priority)}
              </span>

              {step.estimatedDuration && (
                <span className="px-2 py-1 rounded-full text-blue-600 bg-blue-100 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {step.estimatedDuration}일
                </span>
              )}

              {step.dueDate && (
                <span className="px-2 py-1 rounded-full text-purple-600 bg-purple-100 flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {new Date(step.dueDate).toLocaleDateString('ko-KR')}
                </span>
              )}
            </div>
          </div>
        </div>

        {isEditable && (
          <div className="flex gap-1 ml-2">
            <button
              onClick={() => setIsEditing(true)}
              className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(step.id)}
              className="p-1 text-gray-400 hover:text-red-500 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
