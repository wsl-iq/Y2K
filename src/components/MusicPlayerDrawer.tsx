import React, { useEffect, useRef, useState } from 'react';
import {
  ExternalLink,
  FileAudio,
  Headphones,
  Music2,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  SOUNDCLOUD_EMBED_URL,
  SOUNDCLOUD_URL,
  TranslationDict,
} from '../lib/i18n';

type MusicTab = 'soundcloud' | 'local' | 'ambient';

interface MusicPlayerDrawerProps {
  open: boolean;
  onClose: () => void;
  t: TranslationDict['music'];
  isAmbientPlaying: boolean;
  onToggleAmbient: () => void;
}

export const MusicPlayerDrawer: React.FC<MusicPlayerDrawerProps> = ({
  open,
  onClose,
  t,
  isAmbientPlaying,
  onToggleAmbient,
}) => {
  const [tab, setTab] = useState<MusicTab>('soundcloud');
  const [localUrl, setLocalUrl] = useState<string | null>(null);
  const [localName, setLocalName] = useState<string>('');
  const [folderError, setFolderError] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  if (!open) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
    }
    const url = URL.createObjectURL(file);
    objectUrlRef.current = url;
    setLocalUrl(url);
    setLocalName(file.name);
    setFolderError(false);
    e.target.value = '';
  };

  const handleTryFolderTrack = async () => {
    setFolderError(false);
    const trackUrl = `${import.meta.env.BASE_URL}audio/track.mp3`;
    try {
      const res = await fetch(trackUrl, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.startsWith('audio')) {
        setLocalUrl(trackUrl);
        setLocalName('track.mp3');
      } else {
        setFolderError(true);
      }
    } catch {
      setFolderError(true);
    }
  };

  return (
    <div className="fixed bottom-4 inset-x-3 sm:inset-x-auto sm:end-5 z-40 sm:w-[400px] max-w-[calc(100vw-24px)] rounded-2xl bg-[#0c0e18]/96 backdrop-blur-md border border-white/14 shadow-[0_24px_70px_rgba(0,0,0,0.8)] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/[0.08]">
        <div className="flex items-center gap-2.5 min-w-0">
          <Headphones className="w-4 h-4 text-[#6cc9d2] shrink-0" strokeWidth={1.6} />
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#e6e9f2] truncate">{t.title}</p>
            <p className="text-[11px] text-[#8790aa] truncate" dir="ltr">
              {t.subtitle}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="w-8 h-8 rounded-full flex items-center justify-center text-[#98a0b8] hover:text-[#e6e9f2] hover:bg-white/[0.06] transition-colors cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" strokeWidth={1.5} />
        </button>
      </div>

      {/* Source Tabs */}
      <div className="grid grid-cols-3 border-b border-white/[0.07] bg-[#080a13]">
        {(
          [
            { id: 'soundcloud', label: t.tabSoundcloud },
            { id: 'local', label: t.tabLocal },
            { id: 'ambient', label: t.tabAmbient },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`py-2.5 text-[11px] font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap px-2 ${
              tab === item.id
                ? 'border-[#6cc9d2] text-[#6cc9d2] bg-white/[0.02]'
                : 'border-transparent text-[#8790aa] hover:text-[#e6e9f2]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Player Content */}
      <div className="p-4 space-y-3">
        {tab === 'soundcloud' && (
          <div className="space-y-3">
            <div className="rounded-lg overflow-hidden border border-white/[0.08] bg-[#06070d]">
              <iframe
                title="SoundCloud Player — Cult Member — u weren't here i really miss you"
                width="100%"
                height="118"
                scrolling="no"
                frameBorder="no"
                allow="autoplay"
                src={SOUNDCLOUD_EMBED_URL}
                className="block w-full"
              />
            </div>
            <a
              href={SOUNDCLOUD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#6cc9d2] hover:text-[#a2e4ea] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
              {t.openOnSoundcloud}
            </a>
          </div>
        )}

        {tab === 'local' && (
          <div className="space-y-3">
            <input
              ref={fileRef}
              type="file"
              accept="audio/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <p className="text-xs text-[#98a0b8] leading-relaxed">{t.localHint}</p>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-[#e6e9f2] text-[#06070d] hover:bg-[#9ee6ec] transition-colors cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" strokeWidth={1.6} />
                {t.chooseAudioFile}
              </button>
              <button
                type="button"
                onClick={handleTryFolderTrack}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-[#14182b] text-[#e6e9f2] border border-white/14 hover:border-[#6cc9d2]/50 transition-colors cursor-pointer"
              >
                <FileAudio className="w-3.5 h-3.5" strokeWidth={1.5} />
                {t.tryFolderFile}
              </button>
            </div>

            {folderError && (
              <p className="text-[11px] text-[#f0a0b5] leading-relaxed">
                {t.folderFileMissing}
              </p>
            )}

            {localUrl && (
              <div className="space-y-1.5 pt-2 border-t border-white/[0.08]">
                <p className="text-[11px] text-[#6cc9d2] truncate">
                  {t.playingLocal} {localName}
                </p>
                <audio
                  controls
                  autoPlay
                  loop
                  src={localUrl}
                  className="w-full h-9"
                />
              </div>
            )}
          </div>
        )}

        {tab === 'ambient' && (
          <div className="space-y-3">
            <p className="text-xs text-[#98a0b8] leading-relaxed">
              {t.ambientDesc}
            </p>
            <button
              type="button"
              onClick={onToggleAmbient}
              className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                isAmbientPlaying
                  ? 'bg-[#1a1f36] text-[#6cc9d2] border border-[#6cc9d2]/45'
                  : 'bg-[#e6e9f2] text-[#06070d] hover:bg-[#9ee6ec]'
              }`}
            >
              {isAmbientPlaying ? (
                <>
                  <VolumeX className="w-4 h-4" strokeWidth={1.6} />
                  {t.ambientStop}
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4" strokeWidth={1.6} />
                  {t.ambientPlay}
                </>
              )}
            </button>
            {isAmbientPlaying && (
              <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#6cc9d2]">
                <Music2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                {t.tabAmbient}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
