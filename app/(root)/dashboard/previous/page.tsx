import CallList from "@/components/CallList";

const PreviousPage = () => {
  return (
    <section className="flex size-full flex-col gap-10 text-white">
      <div className="flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-white sm:text-3xl">
          Previous Calls
        </h1>
        <p className="text-sm text-slate-400 sm:text-base">
          View and manage your past meeting sessions
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-6 shadow-xl backdrop-blur-xl">
        <CallList type="ended" />
      </div>
    </section>
  );
};

export default PreviousPage;
