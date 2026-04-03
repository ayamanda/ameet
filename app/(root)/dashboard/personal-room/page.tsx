"use client";

import { useUser } from "@clerk/nextjs";
import { useStreamVideoClient } from "@stream-io/video-react-sdk";
import { useRouter } from "next/navigation";

import { useGetCallById } from "@/hooks/useGetCallById";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

const Table = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => {
  return (
    <div className="flex flex-col items-start gap-2 xl:flex-row">
      <h1 className="text-base font-medium text-slate-300 lg:text-xl xl:min-w-32">
        {title}:
      </h1>
      <h1 className="truncate text-sm font-bold text-white max-sm:max-w-[320px] lg:text-xl">
        {description}
      </h1>
    </div>
  );
};

const PersonalRoom = () => {
  const router = useRouter();
  const { user } = useUser();
  const client = useStreamVideoClient();
  const { toast } = useToast();

  const meetingId = user?.id;

  const { call } = useGetCallById(meetingId!);

  const startRoom = async () => {
    if (!client || !user) return;

    const newCall = client.call("default", meetingId!);

    if (!call) {
      await newCall.getOrCreate({
        data: {
          starts_at: new Date().toISOString(),
        },
      });
    }

    router.push(`/meeting/${meetingId}?personal=true`);
  };

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || window.location.origin;
  const meetingLink = `${baseUrl}/meeting/${meetingId}?personal=true`;

  return (
    <section className="flex size-full flex-col gap-10 text-white">
      <div className="flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-white sm:text-3xl">
          Personal Meeting Room
        </h1>
        <p className="text-sm text-slate-400 sm:text-base">
          Your personal meeting room is always ready for instant meetings
        </p>
      </div>

      <div className="flex w-full flex-col gap-8 rounded-2xl border border-white/10 bg-slate-900/40 p-6 shadow-xl backdrop-blur-xl xl:max-w-[900px]">
        <Table title="Topic" description={`${user?.username}'s Meeting Room`} />
        <Table title="Meeting ID" description={meetingId!} />
        <Table title="Invite Link" description={meetingLink} />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <Button
          className="rounded-xl border border-emerald-500/20 bg-emerald-500 px-6 py-6 font-semibold text-white shadow-lg transition-all duration-200 hover:bg-emerald-600 hover:shadow-emerald-500/25 active:scale-95"
          onClick={startRoom}
        >
          Start Meeting
        </Button>
        <Button
          className="rounded-xl border border-white/10 bg-slate-800/80 px-6 py-6 font-semibold text-white shadow-lg backdrop-blur-md transition-all duration-200 hover:border-white/20 hover:bg-slate-700/80 active:scale-95"
          onClick={() => {
            navigator.clipboard.writeText(meetingLink);
            toast({
              title: "Link Copied",
              description: "Meeting link has been copied to clipboard",
            });
          }}
        >
          Copy Invitation
        </Button>
      </div>
    </section>
  );
};

export default PersonalRoom;
