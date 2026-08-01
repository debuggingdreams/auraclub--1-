import React, { useState } from 'react';
import { X, Sparkles, Upload, Check, RefreshCw, ArrowRight, Camera, Sliders } from 'lucide-react';
import { StyleProfile } from '../types';

interface AiStyleDnaModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentProfile: StyleProfile | null;
  onSaveProfile: (profile: StyleProfile) => void;
  onNavigateToShopWithCollection?: (collectionName: string) => void;
}

export const AiStyleDnaModal: React.FC<AiStyleDnaModalProps> = ({
  isOpen,
  onClose,
  currentProfile,
  onSaveProfile,
  onNavigateToShopWithCollection,
}) => {
  if (!isOpen) return null;

  const [mode, setMode] = useState<'quiz' | 'upload' | 'result'>(currentProfile ? 'result' : 'quiz');
  const [loading, setLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Quiz State
  const [vibe, setVibe] = useState('Quiet Luxury & Tailoring');
  const [palette, setPalette] = useState('Neutral Monochrome (Oatmeal, Cream, Black)');
  const [focus, setFocus] = useState('Elevated Everyday Staples');
  const [genderPref, setGenderPref] = useState('Women');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/gemini/style-dna', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          answers: { vibe, palette, focus, genderPref },
          imageBase64: selectedImage,
        }),
      });

      const data = await response.json();
      const profile: StyleProfile = { ...data, generatedAt: new Date().toLocaleDateString() };
      onSaveProfile(profile);
      setMode('result');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-[#FAF9F6] rounded-3xl shadow-2xl overflow-hidden border border-[#EAE7DC] max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="p-6 bg-[#121212] text-[#FAF9F6] flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#C19A6B]/20 rounded-full border border-[#C19A6B]/40">
              <Sparkles className="w-5 h-5 text-[#C19A6B]" />
            </div>
            <div>
              <h2 className="font-editorial text-2xl font-light tracking-wide">
                AI STYLE DNA
              </h2>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400">
                Personalized Fashion Profile Engine
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1">
          {loading ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-12 h-12 border-3 border-[#C19A6B] border-t-transparent rounded-full animate-spin mx-auto" />
              <h3 className="font-editorial text-2xl font-normal text-[#121212]">
                Analyzing Proportions, Textures & Aesthetics...
              </h3>
              <p className="text-xs text-gray-500 max-w-md mx-auto">
                Gemini AI is generating your luxury fashion archetype, color harmony, and personalized homepage collection feeds.
              </p>
            </div>
          ) : mode === 'result' && currentProfile ? (
            /* Results Screen */
            <div className="space-y-6">
              <div className="p-6 bg-[#F3ECE1] rounded-2xl border border-[#D9CFC1] relative overflow-hidden">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#C19A6B] font-bold block mb-1">
                  Your Fashion Archetype
                </span>
                <h3 className="font-editorial text-3xl font-light text-[#121212] mb-2">
                  {currentProfile.archetype}
                </h3>
                <p className="font-display text-xs font-semibold text-[#8B6E4E] tracking-wider uppercase mb-3">
                  "{currentProfile.tagline}"
                </p>
                <p className="text-xs text-gray-700 font-light leading-relaxed">
                  {currentProfile.description}
                </p>
              </div>

              {/* Color Palette */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#121212] mb-3">
                  Harmonized Color Palette
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {currentProfile.colorPalette?.map((col, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-white rounded-xl border border-[#EAE7DC] flex items-center gap-3 shadow-2xs"
                    >
                      <span
                        className="w-6 h-6 rounded-full border border-black/10 shadow-2xs flex-shrink-0"
                        style={{ backgroundColor: col.hex }}
                      />
                      <span className="text-xs font-medium text-[#121212] truncate">
                        {col.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Collections */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#121212] mb-3">
                  Curated Collections for You
                </h4>
                <div className="flex flex-wrap gap-2">
                  {currentProfile.favoriteCollections?.map((col) => (
                    <button
                      key={col}
                      onClick={() => {
                        onClose();
                        if (onNavigateToShopWithCollection) {
                          onNavigateToShopWithCollection(col);
                        }
                      }}
                      className="px-3.5 py-1.5 bg-[#121212] text-[#FAF9F6] rounded-full text-xs font-medium hover:bg-[#C19A6B] transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>{col}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#EAE7DC] flex justify-between items-center">
                <button
                  onClick={() => setMode('quiz')}
                  className="text-xs font-semibold uppercase text-gray-600 hover:text-[#121212] flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Recalibrate DNA</span>
                </button>

                <button
                  onClick={onClose}
                  className="bg-[#121212] text-[#FAF9F6] px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest cursor-pointer"
                >
                  Apply to Homepage & Shop
                </button>
              </div>
            </div>
          ) : (
            /* Analysis Input (Quiz or Photo) */
            <div className="space-y-6">
              {/* Selector Tabs */}
              <div className="flex rounded-xl bg-[#EAE7DC] p-1 text-xs font-semibold uppercase tracking-wider">
                <button
                  onClick={() => setMode('quiz')}
                  className={`flex-1 py-2.5 rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    mode === 'quiz' ? 'bg-white text-[#121212] shadow-2xs' : 'text-gray-600'
                  }`}
                >
                  <Sliders className="w-4 h-4" />
                  <span>Interactive Questionnaire</span>
                </button>
                <button
                  onClick={() => setMode('upload')}
                  className={`flex-1 py-2.5 rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    mode === 'upload' ? 'bg-white text-[#121212] shadow-2xs' : 'text-gray-600'
                  }`}
                >
                  <Camera className="w-4 h-4" />
                  <span>Upload Outfit / Moodboard</span>
                </button>
              </div>

              {mode === 'quiz' ? (
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#121212] mb-2">
                      1. What is your primary fashion aesthetic focus?
                    </label>
                    <select
                      value={vibe}
                      onChange={(e) => setVibe(e.target.value)}
                      className="w-full p-3 rounded-xl bg-white border border-[#D7CFC2] text-xs font-medium text-[#121212] focus:outline-none focus:border-[#121212]"
                    >
                      <option>Quiet Luxury & Tailoring</option>
                      <option>Old Money Heritage</option>
                      <option>Minimalist Scandinavian</option>
                      <option>Streetwear & Japanese Selvedge</option>
                      <option>Coquette & Romantic Satin</option>
                      <option>Mob Wife & Plush Faux Fur</option>
                      <option>Techwear & Modular Cordura</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#121212] mb-2">
                      2. Preferred Color Harmony
                    </label>
                    <select
                      value={palette}
                      onChange={(e) => setPalette(e.target.value)}
                      className="w-full p-3 rounded-xl bg-white border border-[#D7CFC2] text-xs font-medium text-[#121212] focus:outline-none focus:border-[#121212]"
                    >
                      <option>Neutral Monochrome (Oatmeal, Cream, Black)</option>
                      <option>Rich Earth Tones (Camel, Terracotta, Sage)</option>
                      <option>Deep Jewel Tones (Emerald, Smoked Amber, Midnight)</option>
                      <option>Pastel & Soft Tones (Rose Quartz, Ivory)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#121212] mb-2">
                      3. Category Preference
                    </label>
                    <div className="flex gap-3">
                      {['Women', 'Men', 'Unisex'].map((g) => (
                        <button
                          key={g}
                          onClick={() => setGenderPref(g)}
                          className={`flex-1 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                            genderPref === g
                              ? 'border-[#121212] bg-[#121212] text-white'
                              : 'border-[#D7CFC2] bg-white text-[#121212]'
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-[#D7CFC2] hover:border-[#121212] rounded-2xl p-8 text-center bg-white transition-colors">
                    {selectedImage ? (
                      <div className="space-y-3">
                        <img
                          src={selectedImage}
                          alt="Uploaded moodboard"
                          className="max-h-48 mx-auto rounded-xl object-cover shadow-sm"
                        />
                        <p className="text-xs text-emerald-700 font-semibold flex items-center justify-center gap-1">
                          <Check className="w-4 h-4" /> Photo Loaded Successfully
                        </p>
                      </div>
                    ) : (
                      <label className="cursor-pointer space-y-3 block">
                        <Upload className="w-8 h-8 text-[#C19A6B] mx-auto" />
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#121212]">
                            Click to upload photo, selfie, or Pinterest board
                          </p>
                          <p className="text-[11px] text-gray-500 font-light mt-1">
                            Supports PNG, JPG up to 10MB
                          </p>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                </div>
              )}

              <button
                onClick={handleAnalyze}
                className="w-full py-4 bg-[#121212] hover:bg-black text-[#FAF9F6] rounded-2xl text-xs font-bold uppercase tracking-[0.2em] shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#C19A6B]" />
                <span>Generate AI Style DNA Profile</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
