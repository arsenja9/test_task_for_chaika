export default function RoomDetailsLoading() {
  return (
    <main className="min-h-screen animate-pulse bg-paper">
      <div className="h-20 bg-ink" />
      <div className="mx-auto w-[min(1180px,calc(100%-2rem))] py-12">
        <div className="h-5 w-40 rounded-full bg-line" />
        <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(320px,.7fr)]">
          <div>
            <div className="aspect-[16/10] rounded-[1.75rem] bg-line" />
            <div className="mt-8 h-12 w-2/3 rounded-2xl bg-line" />
          </div>
          <div className="h-96 rounded-[1.5rem] bg-white" />
        </div>
      </div>
    </main>
  );
}
