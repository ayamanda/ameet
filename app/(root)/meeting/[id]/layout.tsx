import { ReactNode } from 'react';
import type { Metadata } from 'next';

type MeetingLayoutProps = {
  children: ReactNode;
  params: Promise<{ id: string }> | { id: string };
};

export async function generateMetadata({ params }: MeetingLayoutProps): Promise<Metadata> {
  const resolvedParams = params instanceof Promise ? await params : params;
  const { id } = resolvedParams;
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

  return {
    title: `Meeting ${id} | Ameet`,
    description: `Join the video meeting with ID "${id}" on Ameet.`,
    openGraph: {
      title: `Meeting ${id} | Ameet`,
      description: `Join the video meeting with ID "${id}" on Ameet.`,
      url: `${baseUrl}/meeting/${id}`,
      siteName: 'Ameet',
      images: [
        {
          url: `${baseUrl}/icons/opengraph.png`,
          width: 1200,
          height: 630,
          alt: 'Ameet logo',
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `Meeting ${id} | Ameet`,
      description: `Join the video meeting with ID "${id}" on Ameet.`,
      images: [`${baseUrl}/icons/opengraph.png`],
    },
  };
}

const MeetingLayout = ({ children }: MeetingLayoutProps) => children;

export default MeetingLayout;
