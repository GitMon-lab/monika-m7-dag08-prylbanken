// Dag 8 · Detaljsida. :id i adressen hämtar vi med useParams. Det är alltid TEXT, så vi gör om det till tal.
// UPPGIFT:KOA
//   1. const { id } = useParams<{ id: string }>();  (import { Link, useParams } from "react-router")
//   2. const pryl = prylar.find((p) => p.id === Number(id));
//
//3. Hittas ingen pryl: <Card rubrik="Prylen finns inte"><p>Vi hittade ingen pryl med id {id}.</p>
//        <Link to="/">← Tillbaka till alla prylar</Link></Card>

//   4. Annars en <article> med: Link "← Tillbaka till alla prylar" (to="/"), <h2>{pryl.namn}</h2>,
//        "Kategori: ...", "Ägare: ...", formatPris(pryl.prisPerDag) + " per dag", <StatusBadge ledig=... />
//        och en Button (Låna / "I din lista", avstängd om utlånad eller redan lånad) som dispatchar { typ: "laggTill", pryl }
//        (useLan() ger lan och dispatch, precis som i PrylKort).

//Bygg själva sidan, hämta lånelista och kolla status
//• lan: Listan med prylar som användaren redan lagt i sin lånelista.
//• dispatch: Funktionen vi anropar för att uppdatera listan.
//const redanIListan kolla om anändaren redan klickat lånad, ej klicka två ggr

import type { Pryl } from '../types.ts'
import { Link, useParams } from 'react-router'
import Card from '../components/Card.tsx'
import StatusBadge from '../components/StatusBadge.tsx'
import Button from '../components/Button.tsx'
import { useLan } from '../context/LanContext.tsx'
import { formatPris } from '../utils/format.ts'

type PrylSidaProps = {
    prylar: Pryl[]
}

export default function PrylSida({ prylar }: PrylSidaProps) {
    //void prylar;
    const { id } = useParams<{ id: string }>()
    const pryl = prylar.find((p) => p.id === Number(id))
    const { lan, dispatch } = useLan()

    if (!pryl) {
        return (
            <Card rubrik="Prylen finns inte">
                <p>Vi hittade ingen pryl med id {id}.</p>
                <Link to="/">← Tillbaka till alla prylar</Link>
            </Card>
        )
    }
    const redanIListan = lan.some((l) => l.pryl.id === pryl.id)

    return (
        <article>
            <Link to="/">← Tillbaka till alla prylar</Link>

            <h2>{pryl.namn}</h2>
            <p>Kategori: {pryl.kategori}</p>
            <p>Ägare: {pryl.agare}</p>
            <p>{formatPris(pryl.prisPerDag)} per dag</p>

            <StatusBadge ledig={pryl.ledig} />

            <Button
                disabled={!pryl.ledig || redanIListan}
                onClick={() => dispatch({ typ: 'laggTill', pryl })}
            >
                {redanIListan ? 'I din lista' : 'Låna'}
            </Button>
        </article>
    )
}
