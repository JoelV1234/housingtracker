/**
 * MunicipalityProvider
 *
 * React context that manages the currently selected municipality.
 * Wraps the entire app so all pages can read / change the selection.
 */

"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { municipalities } from "@/lib/data";

interface MunicipalityContextValue {
    /** Currently selected municipality ID */
    selected: string;
    /** Update the selected municipality */
    setSelected: (id: string) => void;
}

const MunicipalityContext = createContext<MunicipalityContextValue>({
    selected: municipalities[0].id,
    setSelected: () => { },
});

export function MunicipalityProvider({ children }: { children: ReactNode }) {
    const [selected, setSelected] = useState(municipalities[0].id);

    return (
        <MunicipalityContext.Provider value={{ selected, setSelected }}>
            {children}
        </MunicipalityContext.Provider>
    );
}

/** Hook to access the municipality context */
export function useMunicipality() {
    return useContext(MunicipalityContext);
}
