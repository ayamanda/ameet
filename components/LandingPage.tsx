'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Link as LinkIcon, Video, Users, Shield } from 'lucide-react';

function resolveMeetingPath(input: string): string | null {
  const trimmed = input.trim();

  if (!trimmed) return null;

  // Allow direct meeting IDs.
  if (/^[a-zA-Z0-9_-]+$/.test(trimmed)) {
    return `/meeting/${encodeURIComponent(trimmed)}`;
  }

  try {
    const parsed = new URL(trimmed, window.location.origin);
    const match = parsed.pathname.match(/^\/meeting\/([^/?#]+)/);

    if (!match) return null;

    const id = decodeURIComponent(match[1]);
    return `/meeting/${encodeURIComponent(id)}${parsed.search}`;
  } catch {
    return null;
  }
}

export default function LandingPage() {
  const [meetingLink, setMeetingLink] = useState('');
  const [joinError, setJoinError] = useState<string | null>(null);
  const router = useRouter();

  const handleJoinMeeting = () => {
    const meetingPath = resolveMeetingPath(meetingLink);

    if (!meetingPath) {
      setJoinError('Enter a valid meeting ID or meeting URL.');
      return;
    }

    setJoinError(null);
    router.push(meetingPath);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && meetingLink.trim()) {
      handleJoinMeeting();
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-10 [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
      <div className="absolute left-1/4 top-0 size-96 animate-pulse rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 size-96 animate-pulse rounded-full bg-emerald-700/10 blur-3xl delay-1000" />
      <div className="absolute left-1/2 top-1/2 size-96 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-emerald-500/[0.05] blur-3xl delay-500" />

      <header className="relative z-10 p-4 sm:p-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="inline-flex items-center gap-2 sm:gap-3">
            <div className="rounded-xl border border-white/10 bg-white/5 p-2 backdrop-blur-sm">
              <Image
                src="/icons/logo.svg"
                width={24}
                height={24}
                alt="Ameet logo"
                className="sm:size-6"
              />
            </div>
            <span className="text-xl font-bold text-white sm:text-2xl">Ameet</span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/sign-in"
              className="px-4 py-2 text-sm font-medium text-slate-300 transition-colors duration-300 hover:text-white"
            >
              Sign in
            </Link>
            <Link
              href="/sign-up"
              className="rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-700 px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:from-emerald-400 hover:to-emerald-600 active:scale-95 sm:px-6 shadow-[0_0_15px_rgba(16,185,129,0.5)]"
            >
              Sign up
            </Link>
          </div>
        </div>
      </header>

      <div className="relative z-10 flex min-h-[calc(100vh-80px)] items-center justify-center px-4 sm:px-6">
        <div className="mx-auto w-full max-w-4xl text-center">
          <div className="mb-12 sm:mb-16">
            <h1 className="mb-6 text-4xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
              Connect{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-emerald-300 to-emerald-500 bg-clip-text text-transparent">
                instantly
              </span>
              <br />
              Meet{' '}
              <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-emerald-600 bg-clip-text text-transparent">
                anywhere
              </span>
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-slate-400 sm:text-xl">
              Join video meetings effortlessly. Paste your meeting link below or create your own room in seconds.
            </p>
          </div>

          <div className="mx-auto mb-12 max-w-2xl">
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] backdrop-blur-xl sm:p-8">
              <div className="mb-6 flex items-center justify-center gap-3">
                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-2">
                  <LinkIcon size={20} className="text-emerald-400" />
                </div>
                <h2 className="text-xl font-semibold text-white sm:text-2xl">Join a Meeting</h2>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Paste meeting link or enter meeting ID"
                    value={meetingLink}
                    onChange={(e) => {
                      setMeetingLink(e.target.value);
                      if (joinError) setJoinError(null);
                    }}
                    onKeyDown={handleKeyDown}
                    className="w-full rounded-2xl border border-white/10 bg-black/50 p-4 text-center text-white backdrop-blur-md transition-all duration-300 placeholder:text-slate-500 focus:border-emerald-500/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 sm:px-6 sm:text-left"
                  />
                </div>

                {joinError && <p className="text-sm text-red-400">{joinError}</p>}

                <button
                  onClick={handleJoinMeeting}
                  disabled={!meetingLink.trim()}
                  className="group relative w-full rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-8 py-4 text-lg font-semibold text-white backdrop-blur-md shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all duration-300 hover:bg-emerald-500/20 hover:border-emerald-500/50 hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
                >
                  <span className="flex items-center justify-center gap-3">
                    Join Meeting
                    <ArrowRight
                      size={20}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="group rounded-3xl border border-white/10 bg-white/[0.02] p-6 text-center shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] backdrop-blur-xl transition-all duration-300 hover:bg-white/[0.04]">
              <div className="mb-4 inline-flex size-12 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 transition-transform duration-300 group-hover:scale-110 shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                <Video size={24} className="text-emerald-400" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">HD Video Calls</h3>
              <p className="text-sm text-slate-400">Crystal clear video quality for professional meetings</p>
            </div>

            <div className="group rounded-3xl border border-white/10 bg-white/[0.02] p-6 text-center shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] backdrop-blur-xl transition-all duration-300 hover:bg-white/[0.04]">
              <div className="mb-4 inline-flex size-12 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 transition-transform duration-300 group-hover:scale-110 shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                <Users size={24} className="text-emerald-400" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">Multiple Users</h3>
              <p className="text-sm text-slate-400">Connect with teams of any size, anywhere in the world</p>
            </div>

            <div className="group rounded-3xl border border-white/10 bg-white/[0.02] p-6 text-center shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] backdrop-blur-xl transition-all duration-300 hover:bg-white/[0.04]">
              <div className="mb-4 inline-flex size-12 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 transition-transform duration-300 group-hover:scale-110 shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                <Shield size={24} className="text-emerald-400" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">Secure &amp; Private</h3>
              <p className="text-sm text-slate-400">End-to-end encryption keeps your conversations safe</p>
            </div>
          </div>
        </div>
      </div>

      <footer className="relative z-10 border-t border-slate-800/50 py-6">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <p className="text-sm text-slate-400">&copy; 2024 Ameet. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
