function Landing() {
  return (
    <section className="max-w-7xl mx-auto p-4 sm:p-6">
      <div className="grid grid-cols-2 justify-between gap-8">
        <div className="flex flex-col gap-6 p-6">
          <h1 className="text-5xl font-semibold">
            Calm clarity for every dollar you earn and spend.
          </h1>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Fugiat
            nesciunt ea officia deserunt, facilis sapiente quas, itaque non
            voluptatibus{" "}
          </p>
          <div className="flex gap-4 ">
            <button className="bg-[#003B1B] px-4 py-2 rounded-xl text-white text-base cursor-pointer">
              ➜ Open monthly budget
            </button>
            <button className="bg-[#ffffff] px-4 py-2 rounded-xl border border-[#717970] cursor-pointer">
              View expense tracker
            </button>
          </div>
          <hr className="text-neutral-300" />

          <div className="flex gap-4 justify-between">
            <div className="flex flex-col">
              <p className="text-base font-semibold tracking-widest">30 sec</p>
              <p className="text-slate-700 text-sm">To log an empty</p>
            </div>
            <div className="flex flex-col">
              <p className="text-base font-semibold tracking-widest">
                8 envelopes
              </p>
              <p className="text-slate-700 text-sm">Monthly categories</p>
            </div>
            <div className="flex flex-col">
              <p className="text-base font-semibold text-[#006A61] tracking-widest">
                100%
              </p>
              <p className="text-slate-700 text-sm">Clear cashflow view</p>
            </div>
          </div>
        </div>

        <div
          className="flex flex-col gap-3 p-6 bg-[#ffffff] rounded-xl border border-[#717970]
        "
        >
          <div className=" flex justify-between items-center">
            <div className="flex flex-col">
              <p className="text-slate-700 text-sm font-medium">
                December 2026 preview
              </p>
              <p className="text-2xl font-semibold tracking-wide">
                Left to spend
              </p>
            </div>
            <div className="bg-green-200 px-2 py-1 rounded-xl">
              <p className="text-green-900 text-xs">✓ On track.47%</p>
            </div>
          </div>

          <div>
            <p>$2,465.60</p>
            <progress value={0.5} className="w-full rounded-xl" />
            <div className="flex justify-between text-sm tracking-wider text-slate-700">
              <p>$2,184.40 spend</p>
              <p>$4,650.00 budget</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#EBEFED] p-4 rounded-xl flex flex-col gap-2">
              <p className="text-sm tracking-widest">Monthly income</p>
              <p className="text-2xl font-semibold text-[#006A61] tracking-wider">
                $6,450.00
              </p>
            </div>
            <div className="bg-[#EBEFED] p-4 rounded-xl flex flex-col gap-2">
              <p className="text-sm tracking-widest">PLanning savings</p>
              <p className="text-2xl font-semibold text-green-900 tracking-wider">
                $1,800.00
              </p>
            </div>
          </div>

          <div>
            <div className="flex justify-between">
              <p className="text-sm text-slate-700 font-medium">Groceries</p>
              <p className="text-sm text-slate-700 font-medium">
                $248.40/$650.00
              </p>
            </div>
            <progress value={0.3} className="w-full rounded-xl" />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3">
          <p className="text-semibold text-3xl">
            Everything you need for your monthly routine
          </p>
          <p className="text-sm text-slate-700">
            Jump straight into any workspace view to log spending, tune limits,
            or review savings progress
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="flex flex-col gap-3 bg-white p-4 rounded-xl">
            <p>logo</p>
            <p>Expense & income tracker</p>
            <p>
              Log expense or paychecks in second and search or filter your full
              monthly ledger by type
            </p>
            <hr className="text-neutral-300" />
            <p>Open tracker </p>
          </div>
          <div className="flex flex-col gap-3 bg-white p-4 rounded-xl">
            <p>logo</p>
            <p>Expense & income tracker</p>
            <p>
              Log expense or paychecks in second and search or filter your full
              monthly ledger by type
            </p>
            <hr className="text-neutral-300" />
            <p>Open tracker </p>
          </div>
          <div className="flex flex-col gap-3 bg-white p-4 rounded-xl">
            <p>logo</p>
            <p>Expense & income tracker</p>
            <p>
              Log expense or paychecks in second and search or filter your full
              monthly ledger by type
            </p>
            <hr className="text-neutral-300" />
            <p>Open tracker </p>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Landing;
