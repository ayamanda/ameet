'use client';

import { ReactNode, useEffect, useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';
import { StreamVideoClient, StreamVideo, StreamTheme } from '@stream-io/video-react-sdk';
import { StreamChat } from 'stream-chat';
import { Chat } from 'stream-chat-react';
import { useUser } from '@clerk/nextjs';

import { tokenProvider } from '@/actions/stream.actions';
import Loader from '@/components/Loader';
import GuestUser from '@/components/GuestUser';

type StreamUserType = {
  id: string;
  name: string;
  image?: string;
  isGuest: boolean;
};

const API_KEY = process.env.NEXT_PUBLIC_STREAM_API_KEY;

const StreamProvider = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const { user, isLoaded } = useUser();

  const [videoClient, setVideoClient] = useState<StreamVideoClient>();
  const [chatClient, setChatClient] = useState<StreamChat>();
  const [initError, setInitError] = useState<string | null>(null);
  const [tempUsername, setTempUsername] = useState('');

  const isMeetingRoute = pathname?.startsWith('/meeting/');

  useEffect(() => {
    if (user) {
      setTempUsername('');
    }
  }, [user]);

  const streamUser = useMemo<StreamUserType | null>(() => {
    if (!isLoaded) return null;

    if (user) {
      return {
        id: user.id,
        name: user.fullName || user.username || user.firstName || user.lastName || user.id,
        image: user.imageUrl || undefined,
        isGuest: false,
      };
    }

    if (isMeetingRoute && tempUsername.trim()) {
      const guestId = `guest-${tempUsername
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '-')
        .replace(/-+/g, '-')}`;

      return {
        id: guestId,
        name: tempUsername.trim(),
        isGuest: true,
      };
    }

    return null;
  }, [isLoaded, isMeetingRoute, tempUsername, user]);

  useEffect(() => {
    if (!API_KEY) {
      setInitError('Missing NEXT_PUBLIC_STREAM_API_KEY');
      return;
    }

    if (!streamUser) {
      setVideoClient(undefined);
      setChatClient(undefined);
      setInitError(null);
      return;
    }

    let mounted = true;
    let currentVideoClient: StreamVideoClient | undefined;
    let currentChatClient: StreamChat | undefined;

    const initClients = async () => {
      try {
        const token = await tokenProvider(
          streamUser.isGuest ? streamUser.id : undefined,
        );

        const sdkUser = {
          id: streamUser.id,
          name: streamUser.name,
          image: streamUser.image,
        };

        currentChatClient = StreamChat.getInstance(API_KEY);

        if (currentChatClient.userID) {
          await currentChatClient.disconnectUser();
        }

        await currentChatClient.connectUser(
          sdkUser,
          token,
        );

        currentVideoClient = new StreamVideoClient({
          apiKey: API_KEY,
          user: sdkUser,
          token,
        });

        if (!mounted) {
          await currentVideoClient.disconnectUser();
          await currentChatClient.disconnectUser();
          return;
        }

        setChatClient(currentChatClient);
        setVideoClient(currentVideoClient);
        setInitError(null);
      } catch (error) {
        console.error('Failed to initialize Stream clients', error);

        if (mounted) {
          setInitError(error instanceof Error ? error.message : 'Failed to initialize Stream clients');
          setVideoClient(undefined);
          setChatClient(undefined);
        }

        if (currentVideoClient) await currentVideoClient.disconnectUser();
        if (currentChatClient?.userID) await currentChatClient.disconnectUser();
      }
    };

    initClients();

    return () => {
      mounted = false;

      const cleanup = async () => {
        if (currentVideoClient) {
          await currentVideoClient.disconnectUser();
        }

        if (currentChatClient?.userID) {
          await currentChatClient.disconnectUser();
        }
      };

      cleanup().catch((error) => {
        console.error('Error during Stream client cleanup', error);
      });
    };
  }, [streamUser]);

  if (!isLoaded) {
    return <Loader />;
  }

  if (initError) {
    return <div className="p-4 text-sm text-red-400">{initError}</div>;
  }

  if (!streamUser) {
    if (isMeetingRoute && !user) {
      return <GuestUser onJoin={setTempUsername} />;
    }

    return <>{children}</>;
  }

  if (!videoClient || !chatClient) {
    return <Loader />;
  }

  return (
    <StreamTheme>
      <Chat client={chatClient} theme="str-chat__theme-dark">
        <StreamVideo client={videoClient}>{children}</StreamVideo>
      </Chat>
    </StreamTheme>
  );
};

export default StreamProvider;
