import React, { useState, useRef } from 'react';
import { Mic, MicOff, Loader2, FileText, Sparkles } from 'lucide-react';
import { clsx } from 'clsx';

interface VoiceNotesProps {
  onTranscript?: (text: string) => void;
}

type RecordingState = 'idle' | 'recording' | 'processing';

export default function VoiceNotes({ onTranscript }: VoiceNotesProps) {
  const [recordingState, setRecordingState] = useState<RecordingState>('idle');
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState('');
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    setError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = async () => {
        // Stop all tracks
        stream.getTracks().forEach((t) => t.stop());
        setRecordingState('processing');

        // Simulate transcription (replace with actual API call)
        setTimeout(() => {
          const mockTranscript =
            'Patient presents with fever of 38.5°C for 3 days, productive cough, mild dyspnoea. No known allergies. Examination reveals decreased breath sounds in the right lower lobe. Suspect community-acquired pneumonia.';
          setTranscript(mockTranscript);
          onTranscript?.(mockTranscript);
          setRecordingState('idle');
        }, 2000);
      };

      mediaRecorder.start();
      setRecordingState('recording');
    } catch {
      setError('Microphone access denied. Please allow microphone access.');
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
  };

  const handleToggle = () => {
    if (recordingState === 'recording') {
      stopRecording();
    } else if (recordingState === 'idle') {
      startRecording();
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-card">
      <div className="flex items-center gap-2.5 px-5 py-4 border-b border-gray-100">
        <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
          <Mic className="w-4 h-4 text-orange-600" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">Voice Clinical Notes</h3>
          <p className="text-xs text-gray-500">AI-powered voice-to-text</p>
        </div>
        <span className="ml-auto badge-ai">
          <Sparkles className="w-3 h-3 inline mr-1" />AI
        </span>
      </div>

      <div className="p-5">
        {/* Recording button */}
        <div className="flex flex-col items-center gap-4">
          <button
            id="voice-record-btn"
            onClick={handleToggle}
            disabled={recordingState === 'processing'}
            className={clsx(
              'w-16 h-16 rounded-full flex items-center justify-center transition-all duration-200 shadow-lg',
              recordingState === 'recording'
                ? 'bg-red-500 hover:bg-red-600 animate-pulse-slow'
                : recordingState === 'processing'
                ? 'bg-gray-200 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700'
            )}
          >
            {recordingState === 'processing' ? (
              <Loader2 className="w-7 h-7 text-gray-500 animate-spin" />
            ) : recordingState === 'recording' ? (
              <MicOff className="w-7 h-7 text-white" />
            ) : (
              <Mic className="w-7 h-7 text-white" />
            )}
          </button>

          <p className="text-sm text-gray-600 font-medium">
            {recordingState === 'recording'
              ? '🔴 Recording — Click to stop'
              : recordingState === 'processing'
              ? '✨ Transcribing...'
              : 'Click to start recording'}
          </p>
        </div>

        {error && (
          <p className="text-xs text-red-600 text-center mt-3">{error}</p>
        )}

        {/* Transcript display */}
        {transcript && (
          <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center gap-1.5 mb-2">
              <FileText className="w-3.5 h-3.5 text-gray-500" />
              <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Transcript</p>
            </div>
            <p className="text-sm text-gray-800 leading-relaxed">{transcript}</p>
            <button
              onClick={() => setTranscript('')}
              className="text-xs text-red-500 hover:text-red-600 mt-2"
            >
              Clear
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
