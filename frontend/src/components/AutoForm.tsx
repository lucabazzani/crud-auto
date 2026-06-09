import { useState } from "react";
import type { Auto } from "../types/Auto";

interface Props {
    onAutoCreated: () => void;
}

export const AutoForm = ({ onAutoCreated }: Props) => {
    const [auto, setAuto] = useState<Auto>({ marca: "", anno: 2024, capacidad: 4, precio: 0 });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const { createAuto } = await import("../services/autoService");
        await createAuto(auto);
        setAuto({ marca: "", anno: 2024, capacidad: 4, precio: 0 });
        onAutoCreated();
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md flex flex-wrap gap-4 items-end border border-slate-100">
            <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-slate-600">Marca</label>
                <input className="border border-slate-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none" type="text" value={auto.marca} onChange={e => setAuto({...auto, marca: e.target.value})} placeholder="Ej: Audi" required />
            </div>
            <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-slate-600">Año</label>
                <input className="border border-slate-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none w-24" type="number" value={auto.anno} onChange={e => setAuto({...auto, anno: Number(e.target.value)})} />
            </div>
            <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-slate-600">Precio</label>
                <input className="border border-slate-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none w-32" type="number" value={auto.precio} onChange={e => setAuto({...auto, precio: Number(e.target.value)})} />
            </div>
            <button type="submit" className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Registrar Auto
            </button>
        </form>
    );
};