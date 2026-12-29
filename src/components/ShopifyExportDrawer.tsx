import { useState } from 'react';
import { X, Copy, Check, Download, Code2, ListChecks } from 'lucide-react';
import { SHOPIFY_LIQUID_SECTION, DAWN_INSTALL_STEPS } from '../data/shopifyTemplate';

interface ShopifyExportDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function ShopifyExportDrawer({ open, onClose }: ShopifyExportDrawerProps) {
  const [tab, setTab] = useState<'code' | 'steps'>('code');
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SHOPIFY_LIQUID_SECTION);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([SHOPIFY_LIQUID_SECTION], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'luxox-partnership.liquid';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shopify-drawer-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close Shopify code drawer"
        onClick={onClose}
        className="absolute inset-0 bg-[#141312]/55 backdrop-blur-[3px] cursor-pointer"
      />

      {/* Slide-over panel */}
      <div className="relative z-10 w-full max-w-2xl bg-[#FBF9F5] h-full flex flex-col border-l border-[#D9CFC0]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#D9CFC0] flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#4E3424]">
              Shopify Dawn Theme
            </p>
            <h2
              id="shopify-drawer-title"
              className="font-display text-[28px] leading-tight text-[#141312] mt-0.5"
            >
              sections/luxox-partnership.liquid
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="w-10 h-10 inline-flex items-center justify-center border border-[#D9CFC0] text-[#141312] hover:border-[#4E3424] hover:text-[#4E3424] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-4 border-b border-[#D9CFC0] flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-6" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'code'}
              onClick={() => setTab('code')}
              className={`pb-3.5 text-[13px] font-medium inline-flex items-center gap-2 border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'code'
                  ? 'border-[#4E3424] text-[#141312]'
                  : 'border-transparent text-[#655C53] hover:text-[#141312]'
              }`}
            >
              <Code2 className="w-4 h-4" aria-hidden="true" />
              <span>Liquid Section</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'steps'}
              onClick={() => setTab('steps')}
              className={`pb-3.5 text-[13px] font-medium inline-flex items-center gap-2 border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'steps'
                  ? 'border-[#4E3424] text-[#141312]'
                  : 'border-transparent text-[#655C53] hover:text-[#141312]'
              }`}
            >
              <ListChecks className="w-4 h-4" aria-hidden="true" />
              <span>Dawn Setup Guide</span>
            </button>
          </div>

          <div className="flex items-center gap-2 pb-3">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 text-[12px] font-medium border border-[#D9CFC0] text-[#141312] hover:border-[#4E3424] hover:text-[#4E3424] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#4E3424]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Code</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 text-[12px] font-medium bg-[#141312] text-[#F6F2EB] hover:bg-[#4E3424] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download .liquid</span>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 bg-[#F6F2EB]">
          {tab === 'code' ? (
            <pre className="bg-[#FBF9F5] border border-[#D9CFC0] p-5 text-[12px] leading-relaxed text-[#23201D] overflow-x-auto font-mono whitespace-pre">
              <code>{SHOPIFY_LIQUID_SECTION}</code>
            </pre>
          ) : (
            <div className="space-y-6">
              <p className="text-[14px] leading-relaxed text-[#655C53]">
                This self-contained Liquid section includes scoped CSS, vanilla JavaScript, native Shopify contact form handling, and editable Theme Editor schema settings while preserving your existing Dawn header and footer.
              </p>
              <ol className="divide-y divide-[#D9CFC0] border-t border-b border-[#D9CFC0]">
                {DAWN_INSTALL_STEPS.map((item) => (
                  <li key={item.step} className="py-5 flex gap-5">
                    <span className="font-display text-[28px] leading-none text-[#4E3424] tabular-nums shrink-0 pt-0.5">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-display text-[24px] text-[#141312] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-[14px] leading-relaxed text-[#655C53] mt-1.5">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
