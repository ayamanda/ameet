import { SignIn } from '@clerk/nextjs';
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function SiginInPage() {
  const { userId } = await auth();

  if (userId) {
    redirect('/dashboard');
  }

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-black px-4">
      <SignIn
        appearance={{
          elements: {
            card: "bg-[#09090b] border border-white/5 shadow-2xl w-[400px] max-w-full rounded-2xl overflow-hidden",
            headerTitle: "text-2xl font-bold text-white text-center pb-1",
            headerSubtitle: "text-zinc-400 text-center text-sm",
            socialButtonsBlockButton: "border-0 bg-transparent hover:bg-white/5 rounded-xl",
            formFieldLabel: "text-white font-semibold text-sm mb-2",
            formFieldInput: "bg-[#040405] border-transparent text-white rounded-xl focus:border-green-500 focus:ring-1 focus:ring-green-500/50 py-3 px-4",
            formButtonPrimary: "bg-[#22c55e] hover:bg-[#16a34a] transition-colors text-white rounded-xl py-3 text-sm font-semibold shadow-none",
            dividerLine: "bg-white/10",
            dividerText: "text-zinc-500",
            footer: "bg-[#0B0D17] border-t border-white/5 pt-6 pb-6",
            footerAction: "bg-transparent justify-center",
            footerActionLink: "text-[#22c55e] hover:text-[#16a34a] font-semibold",
            footerActionText: "text-zinc-400",
            logoBox: "justify-center pb-2",
          },
          layout: {
            socialButtonsVariant: "iconButton",
          },
          variables: {
            colorBackground: "#09090b",
            colorInputBackground: "#040405",
            colorInputText: "#ffffff",
            colorPrimary: "#22c55e",
            colorText: "#ffffff",
            colorTextSecondary: "#a1a1aa",
          }
        }}
      />
    </main>
  );
}
