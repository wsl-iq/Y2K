import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { PolicyContent } from '../lib/i18n';

interface PolicyModalProps {
  policy: PolicyContent | null;
  closeLabel: string;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({
  policy,
  closeLabel,
  onClose,
}) => {
  useEffect(() => {
    if (!policy) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [policy, onClose]);

  if (!policy) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/78 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl bg-[#0c0e18] border border-white/12 shadow-[0_32px_90px_rgba(0,0,0,0.85)] overflow-hidden">
        <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-5 border-b border-white/[0.08] shrink-0">
          <div>
            <h3
              id="policy-modal-title"
              className="font-display text-2xl sm:text-3xl text-[#e6e9f2]"
            >
              {policy.title}
            </h3>
            <p className="text-xs text-[#98a0b8] mt-1">{policy.updated}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#98a0b8] hover:text-[#e6e9f2] hover:bg-white/[0.06] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="px-5 sm:px-7 py-6 space-y-6 overflow-y-auto studio-scroll">
          {policy.sections.map((section) => (
            <div key={section.heading} className="space-y-2">
              <h4 className="text-sm font-semibold text-[#e6e9f2]">
                {section.heading}
              </h4>
              <p className="text-sm text-[#a6aec6] leading-relaxed">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        <div className="px-5 sm:px-7 py-4 border-t border-white/[0.08] flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs font-medium rounded-lg bg-[#e6e9f2] text-[#06070d] hover:bg-[#9ee6ec] transition-colors cursor-pointer"
          >
            {closeLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
