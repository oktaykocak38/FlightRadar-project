import { Plane, Search, Wifi, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setText } from "../redux/slices/flightSlice";

const Header = () => {
  const dispatch =  useDispatch()
  const {flights,loading,error,searchTerm} =  useSelector((store) => store.flightReducer);
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-primary/10 shadow-[0_4px_30px_rgba(108,99,221,0.88)]">
      <div className="h-1 w-full bg-linear-to-r from-transparent via-primary to-transparent" />

      <div className="flex justify-between items-center px-6 py-3 max-w-480 mx-auto">
        {/* sol */}
        <div className="flex items-center gap-3 group">
          <div className="relative">
            <div className="absolute inset-0 bg-linear-to-br from-primary to-light blur rounded-2xl opacity-40 group-hover:opacity-70 transition duration-500" />
            {/* Logo */}
            <div className="bg-linear-to-br from-primary via-dark to-light size-11 relative flex items-center justify-center shadow-lg shadow-primary/30 group-hover:shadow-primary/50 transition duration-300 group-hover:scale-105 rounded-2xl ">
              <Plane
                size={22}
                strokeWidth={2.5}
                className="text-white -rotate-45"
              />

              <span className="absolute inset-0 rounded-2xl border-2 border-primary/40 opacity-20 animate-ping" />
            </div>
          </div>
          {/* Yazılar */}
          <div className="flex flex-col max-sm:hidden">
            <div className="flex items-center gap-1.5">
              <h1 className="text-lg font-extrabold text-primary">
                Flight Radar
              </h1>
              <span className="text-[10px] font-bold text-primary px-1.5 py-0.5 rounded-md border border-primary/20 bg-primary/10">
                v2.0
              </span>
            </div>
            <p className="text-[11px] text-text/50  font-medium tracking-wide">
              Gerçek-Zamanlı Uçuş Takip
            </p>
          </div>
        </div>
        {/* Orta */}
        <div className="flex items-center gap-2">
          <form className="relative flex items-center group">
            <Search
              size={15}
              className="absolute left-3.5 text-primary/60 group-focus-within:text-primary transition"
            />
            <input
              type="text"
              placeholder="Callsign ara (Örn:THY123)"
              className="md:w-64 pl-10 pr-9 py-2.5 tem-sm font-medium bg-primary/5 rounded-xl border-primary/15 text-text placeholder:text-text/40 focus:outline-none border focus.border-primary/40 focus:shadow-md focus:shadow-primary/10 transition duration-300" value={searchTerm}
              onChange={(e) => dispatch(setText(e.target.value))}
            />
            {searchTerm && (
            <button
              type="reset" onClick={() => dispatch(setText(""))}
              className="absolute right-2.5 flex items-center justify-center size-5 rounded-md hover:bg-primary/10 text-text/50 hover:text-primary transition"
            >
              <X />
            </button>
            )}
          </form>
          <div className="group max-md:hidden flex items-center gap-2.5 px-4 py-1 bg-primary/5 border border-primary/15 rounded-xl">
            <div className="grid place-items-center bg-primary text-white size-7 rounded-lg">
              <Plane size={15} strokeWidth="2.5" className="-rotate-45" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-text/50 font-semibold uppercase tracking-wider leading-tight">
                Aktif Uçuş
              </span>
              <span className="text-base font-bold text-text leading-tight">
                {loading ? "..." : flights?.lenght}
              </span>
            </div>
          </div>
        </div>
        {/* sağ  */}
        <div className="flex items-center gap-3">
          <div
            className={`flex items-center gap-2 py-2 rounded-xl border transition duration-300 ${error ? "bg-red-100/50"  : "bg-emerald-100/50 border-emerald-200"}`}
          >
            {error ? ( <Wifi size={14} strokeWidth={2.5} className="text-red-600" /> 
            ) : (
              <Wifi size={14} strokeWidth={2.5} className="text-emerald-600" /> )}
            <div className="flex items-center gap-1.5">
              <div
                className={`relative flex items-center justify-center size-1.5 rounded-full ${error ? "bg-red-500" : "bg-emerald-500"}`}
              />
              <span
                className={`text-[11px] font-extrabold tracking-widest ${error ? "text-red-500" :  "text-emerald-700"}`}
              >
                {error ? "ÇEVRİM DIŞI" : "CANLI"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
