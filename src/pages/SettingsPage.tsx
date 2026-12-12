import React, { useState } from 'react';
import { FastForward, Globe, Image, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import { UI_TEXT } from '../data/i18n';
import { GameSettings, Language } from '../types/game';
import { soundFX } from '../utils/sound';

interface SettingsPageProps {
  settings: GameSettings;
  onUpdateSettings: (patch: Partial<GameSettings>) => void;
  onResetSave: () => void;
}

function ToggleSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => {
        soundFX.playClick();
        onChange(!checked);
      }}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border transition-colors ${
        checked
          ? 'border-[#E5B85B] bg-[#E5B85B]'
          : 'border-white/20 bg-white/10'
      }`}
    >
      <span
        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-[#0C0B10] shadow transition-transform ${
          checked ? 'translate-x-5' : 'translate-x-0.5'
        } mt-[1px]`}
      />
    </button>
  );
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  settings,
  onUpdateSettings,
  onResetSave,
}) => {
  const lang = settings.language;
  const t = UI_TEXT[lang];
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetMessage, setResetMessage] = useState(false);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 pt-6 pb-24 md:pb-12 space-y-8">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F1EA]">
          {t.settings.title}
        </h1>
        <p className="text-xs sm:text-sm text-white/60 mt-1">{t.settings.subtitle}</p>
      </div>

      {/* Image Display Settings */}
      <section className="rounded-xl border border-white/10 bg-[#14131B] divide-y divide-white/10">
        <div className="px-6 py-4 flex items-center gap-2.5">
          <Image className="w-4 h-4 text-[#E5B85B]" />
          <h2 className="text-sm font-semibold text-[#F4F1EA]">
            {t.settings.displaySection}
          </h2>
        </div>

        <div className="px-6 py-5 flex items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="text-sm font-medium text-[#F4F1EA]">
              {t.settings.showCharImgLabel}
            </p>
            <p className="text-xs text-white/60">{t.settings.showCharImgDesc}</p>
          </div>
          <ToggleSwitch
            checked={settings.showCharacterImages}
            onChange={(val) => onUpdateSettings({ showCharacterImages: val })}
            label={t.settings.showCharImgLabel}
          />
        </div>

        <div className="px-6 py-5 flex items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="text-sm font-medium text-[#F4F1EA]">
              {t.settings.showTavernImgLabel}
            </p>
            <p className="text-xs text-white/60">{t.settings.showTavernImgDesc}</p>
          </div>
          <ToggleSwitch
            checked={settings.showTavernHostessImage}
            onChange={(val) => onUpdateSettings({ showTavernHostessImage: val })}
            label={t.settings.showTavernImgLabel}
          />
        </div>
      </section>

      {/* Language Settings */}
      <section className="rounded-xl border border-white/10 bg-[#14131B] divide-y divide-white/10">
        <div className="px-6 py-4 flex items-center gap-2.5">
          <Globe className="w-4 h-4 text-sky-400" />
          <h2 className="text-sm font-semibold text-[#F4F1EA]">
            {t.settings.languageSection}
          </h2>
        </div>

        <div className="px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-medium text-[#F4F1EA]">
              {t.settings.languageLabel}
            </p>
            <p className="text-xs text-white/60">{t.settings.languageDesc}</p>
          </div>

          <div className="inline-flex rounded-lg border border-white/15 bg-[#0C0B10] p-1 self-start">
            {(
              [
                { id: 'zh', label: '繁體中文' },
                { id: 'en', label: 'English' },
              ] as Array<{ id: Language; label: string }>
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  onUpdateSettings({ language: opt.id });
                }}
                className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  settings.language === opt.id
                    ? 'bg-[#E5B85B] text-[#0C0B10]'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gameplay & Audio Settings */}
      <section className="rounded-xl border border-white/10 bg-[#14131B] divide-y divide-white/10">
        <div className="px-6 py-4 flex items-center gap-2.5">
          <Sparkles className="w-4 h-4 text-rose-400" />
          <h2 className="text-sm font-semibold text-[#F4F1EA]">
            {t.settings.gameplaySection}
          </h2>
        </div>

        <div className="px-6 py-5 flex items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="text-sm font-medium text-[#F4F1EA] flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-white/55" />
              <span>{t.settings.soundLabel}</span>
            </p>
            <p className="text-xs text-white/60">{t.settings.soundDesc}</p>
          </div>
          <ToggleSwitch
            checked={settings.soundEnabled}
            onChange={(val) => onUpdateSettings({ soundEnabled: val })}
            label={t.settings.soundLabel}
          />
        </div>

        <div className="px-6 py-5 flex items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="text-sm font-medium text-[#F4F1EA]">
              {t.settings.cutInLabel}
            </p>
            <p className="text-xs text-white/60">{t.settings.cutInDesc}</p>
          </div>
          <ToggleSwitch
            checked={settings.showCutInAnimation}
            onChange={(val) => onUpdateSettings({ showCutInAnimation: val })}
            label={t.settings.cutInLabel}
          />
        </div>

        <div className="px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-medium text-[#F4F1EA] flex items-center gap-2">
              <FastForward className="w-4 h-4 text-white/55" />
              <span>{t.settings.speedLabel}</span>
            </p>
            <p className="text-xs text-white/60">{t.settings.speedDesc}</p>
          </div>

          <div className="inline-flex rounded-lg border border-white/15 bg-[#0C0B10] p-1 self-start font-mono-num">
            {([1, 2] as const).map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  onUpdateSettings({ battleSpeed: spd });
                }}
                className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  settings.battleSpeed === spd
                    ? 'bg-[#E11D48] text-white'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Save Data Management */}
      <section className="rounded-xl border border-white/10 bg-[#14131B] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold text-[#F4F1EA]">
            {t.settings.dataSection}
          </h2>
          {resetMessage && (
            <p className="text-xs text-emerald-400 mt-1">{t.settings.resetDone}</p>
          )}
        </div>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setConfirmReset(true);
              setResetMessage(false);
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-500/20 cursor-pointer self-start"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.settings.resetBtn}</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onResetSave();
                setConfirmReset(false);
                setResetMessage(true);
              }}
              className="rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700 cursor-pointer"
            >
              {t.settings.resetConfirm}
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white hover:bg-white/10 cursor-pointer"
            >
              {t.settings.resetCancel}
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
