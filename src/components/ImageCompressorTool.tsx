import React, { useState, useRef } from 'react';
import { Upload, FileImage, Download, RefreshCw, CheckCircle, Sliders, ArrowRight, Zap } from 'lucide-react';
import { compressImage, formatBytes } from '../utils/imageCompressor';
import { CompressionResult } from '../types';

interface ImageCompressorToolProps {
  onCompressed?: (result: CompressionResult) => void;
  compact?: boolean;
}

export const ImageCompressorTool: React.FC<ImageCompressorToolProps> = ({
  onCompressed,
  compact = false,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [quality, setQuality] = useState<number>(0.75);
  const [maxWidth, setMaxWidth] = useState<number>(1600);
  const [isCompressing, setIsCompressing] = useState<boolean>(false);
  const [result, setResult] = useState<CompressionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = async (file: File, targetQuality = quality, targetWidth = maxWidth) => {
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (PNG, JPEG, WebP).');
      return;
    }

    setError(null);
    setIsCompressing(true);

    try {
      const res = await compressImage(file, {
        quality: targetQuality,
        maxWidth: targetWidth,
        format: 'image/webp',
      });
      setResult(res);
      if (onCompressed) {
        onCompressed(res);
      }
    } catch (err) {
      console.error(err);
      setError('Failed to compress image. Please try another file.');
    } finally {
      setIsCompressing(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      processFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setSelectedFile(file);
      processFile(file);
    }
  };

  const handleQualityChange = (newQuality: number) => {
    setQuality(newQuality);
    if (selectedFile) {
      processFile(selectedFile, newQuality, maxWidth);
    }
  };

  const handleWidthChange = (newWidth: number) => {
    setMaxWidth(newWidth);
    if (selectedFile) {
      processFile(selectedFile, quality, newWidth);
    }
  };

  return (
    <div
      className={`rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 shadow-lg ${
        compact ? 'p-4' : 'p-6 md:p-8'
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-500 dark:text-cyan-400">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white text-base md:text-lg">
              Automated Image Compression Engine
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              WebP Canvas optimization for 80%+ faster asset load times
            </p>
          </div>
        </div>
      </div>

      {/* Drag & Drop Upload Zone */}
      {!result ? (
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 rounded-2xl p-8 text-center cursor-pointer transition-all bg-slate-50/50 dark:bg-slate-950/30 group"
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/png, image/jpeg, image/webp"
            className="hidden"
          />
          <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-blue-500/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Upload className="w-6 h-6" />
          </div>
          <h4 className="font-medium text-sm text-slate-900 dark:text-slate-200 mb-1">
            Click to upload or drag & drop image
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Supports PNG, JPG, WebP up to 25MB (Auto-compressed to WebP)
          </p>
          {isCompressing && (
            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-blue-600 dark:text-blue-400 font-medium animate-pulse">
              <RefreshCw className="w-4 h-4 animate-spin" />
              Compressing & Rescaling Canvas...
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Controls bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex justify-between items-center text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                <span className="flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5" />
                  Quality Target: {Math.round(quality * 100)}%
                </span>
              </div>
              <input
                type="range"
                min="0.2"
                max="0.95"
                step="0.05"
                value={quality}
                onChange={(e) => handleQualityChange(parseFloat(e.target.value))}
                className="w-full accent-blue-600 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between items-center text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                <span>Max Resolution Width: {maxWidth}px</span>
              </div>
              <select
                value={maxWidth}
                onChange={(e) => handleWidthChange(parseInt(e.target.value))}
                className="w-full py-1 px-2.5 rounded-lg text-xs bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200"
              >
                <option value={800}>800px (Mobile / Thumbnail)</option>
                <option value={1200}>1200px (Tablet / Banner)</option>
                <option value={1600}>1600px (Full HD Web)</option>
                <option value={2048}>2048px (Ultra HD)</option>
              </select>
            </div>
          </div>

          {/* Results Comparison Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Original Card */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Original Asset
                </span>
                <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
                  {formatBytes(result.originalSize)}
                </span>
              </div>
              <div className="h-36 rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                <img
                  src={URL.createObjectURL(result.originalFile)}
                  alt="Original"
                  className="max-h-full object-contain"
                />
              </div>
            </div>

            {/* Compressed Card */}
            <div className="p-4 rounded-xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/30">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" />
                  Compressed WebP
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                    {formatBytes(result.compressedSize)}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500 text-white">
                    -{result.savingsPercentage}%
                  </span>
                </div>
              </div>
              <div className="h-36 rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                <img
                  src={result.compressedDataUrl}
                  alt="Compressed Result"
                  className="max-h-full object-contain"
                />
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            <button
              onClick={() => {
                setResult(null);
                setSelectedFile(null);
              }}
              className="px-4 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Compress Another Image
            </button>

            <a
              href={result.compressedDataUrl}
              download={`akiplex-optimized-${result.originalFile.name.replace(/\.[^/.]+$/, '')}.webp`}
              className="px-5 py-2.5 rounded-xl bg-[#A6CF03] hover:bg-[#B8E000] text-black text-xs font-extrabold flex items-center gap-2 shadow-md shadow-[#A6CF03]/20 transition-all"
            >
              <Download className="w-4 h-4 text-black" />
              Download Optimized WebP ({formatBytes(result.compressedSize)})
            </a>
          </div>
        </div>
      )}

      {error && (
        <p className="mt-3 text-xs text-rose-500 font-medium text-center">{error}</p>
      )}
    </div>
  );
};
