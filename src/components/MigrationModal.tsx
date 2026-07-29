import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, CheckCircle2, Loader2, X } from 'lucide-react';
import { startMigration, MigrationState } from '../lib/migration';

export const MigrationModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [state, setState] = useState<MigrationState | null>(null);
  const [showConfirm, setShowConfirm] = useState(true);

  const handleStart = () => {
    setShowConfirm(false);
    startMigration((newState) => {
      setState(newState);
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-black/60 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl relative"
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <X size={24} />
        </button>

        {showConfirm && !state && (
          <div>
            <h2 className="text-xl font-bold mb-3">기존 이미지 이전</h2>
            <p className="text-gray-600 mb-6 text-sm leading-relaxed">
              현재 브라우저에 저장된 기존 이미지를 1MB 미만으로 압축한 후 Firebase Storage에 업로드합니다.<br />
              이 작업은 이미지 수에 따라 시간이 걸릴 수 있습니다.
            </p>
            <div className="flex gap-3">
              <button 
                onClick={onClose}
                className="flex-1 py-3 bg-gray-100 text-gray-700 font-bold rounded-xl"
              >
                취소
              </button>
              <button 
                onClick={handleStart}
                className="flex-1 py-3 bg-[#5B3FD6] text-white font-bold rounded-xl"
              >
                이전 시작
              </button>
            </div>
          </div>
        )}

        {state && state.status === 'running' && (
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Loader2 size={24} className="text-[#5B3FD6] animate-spin" />
              <h2 className="text-xl font-bold">기존 이미지 이전 중</h2>
            </div>
            
            <p className="text-sm text-gray-600 mb-4">
              총 {state.total}장 중 {state.completed}장 완료
            </p>

            <div className="bg-gray-50 rounded-xl p-4 mb-4 text-sm">
              <div className="flex mb-2">
                <span className="text-gray-500 w-24">현재 상품:</span>
                <span className="font-medium text-gray-900 truncate">{state.currentProduct || '-'}</span>
              </div>
              <div className="flex mb-2">
                <span className="text-gray-500 w-24">압축 상태:</span>
                <span className="font-medium text-[#5B3FD6]">{state.compressionStatus || '-'}</span>
              </div>
              <div className="flex items-center">
                <span className="text-gray-500 w-24">업로드 진행률:</span>
                <div className="flex-1 bg-gray-200 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-[#5B3FD6] h-full transition-all duration-300"
                    style={{ width: `${state.uploadProgress}%` }}
                  />
                </div>
                <span className="ml-3 text-xs font-bold text-gray-600">{state.uploadProgress}%</span>
              </div>
            </div>
          </div>
        )}

        {state && state.status === 'completed' && (
          <div>
            <div className="flex items-center gap-3 mb-4 text-green-600">
              <CheckCircle2 size={28} />
              <h2 className="text-xl font-bold text-gray-900">기존 이미지 이전 완료</h2>
            </div>

            <ul className="text-sm text-gray-600 mb-6 space-y-2 bg-gray-50 p-4 rounded-xl">
              <li>• 전체 이미지: {state.total}장</li>
              <li>• 업로드 성공: {state.success}장</li>
              <li>• 업로드 실패: <span className={state.failed > 0 ? "text-red-500 font-bold" : ""}>{state.failed}장</span></li>
              <li>• 이미 이전된 이미지: {state.skipped}장</li>
            </ul>

            {state.errors.length > 0 && (
              <div className="mb-6 max-h-32 overflow-y-auto text-xs border border-red-100 rounded-xl p-3 bg-red-50">
                <h4 className="font-bold text-red-600 mb-2 flex items-center gap-1">
                  <AlertCircle size={14} /> 실패 목록
                </h4>
                {state.errors.map((err, i) => (
                  <div key={i} className="mb-2 last:mb-0">
                    <div className="font-medium text-gray-900 truncate">{err.title}</div>
                    <div className="text-red-500">{err.reason}</div>
                  </div>
                ))}
              </div>
            )}

            <button 
              onClick={onClose}
              className="w-full py-3 bg-[#5B3FD6] text-white font-bold rounded-xl"
            >
              확인
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
