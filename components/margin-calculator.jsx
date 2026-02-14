'use client';

import { useMemo, useState } from 'react';

const numberFormatter = new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2
});

function toNumber(value) {
    const normalized = value.replace(',', '.');
    const parsed = Number(normalized);
    return Number.isFinite(parsed) ? parsed : 0;
}

export function MarginCalculator() {
    const [cost, setCost] = useState('10');
    const [price, setPrice] = useState('15');

    const result = useMemo(() => {
        const parsedCost = toNumber(cost);
        const parsedPrice = toNumber(price);

        if (parsedPrice <= 0) {
            return {
                revenue: 0,
                margin: 0,
                markup: 0,
                isValid: false
            };
        }

        const revenue = parsedPrice - parsedCost;
        const margin = (revenue / parsedPrice) * 100;
        const markup = parsedCost === 0 ? 0 : (revenue / parsedCost) * 100;

        return {
            revenue,
            margin,
            markup,
            isValid: true
        };
    }, [cost, price]);

    return (
        <section className="w-full max-w-xl p-6 space-y-6 border rounded-lg bg-blue-950/40 border-primary/40">
            <header className="space-y-2">
                <h1 className="text-3xl">Calculadora de margen</h1>
                <p className="text-sm text-blue-100/80">Calcula utilidad, margen y markup de forma rápida.</p>
            </header>

            <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-2">
                    <span className="text-sm font-semibold">Costo del producto</span>
                    <input
                        className="input"
                        inputMode="decimal"
                        value={cost}
                        onChange={(event) => setCost(event.target.value)}
                        placeholder="0"
                    />
                </label>

                <label className="flex flex-col gap-2">
                    <span className="text-sm font-semibold">Precio de venta</span>
                    <input
                        className="input"
                        inputMode="decimal"
                        value={price}
                        onChange={(event) => setPrice(event.target.value)}
                        placeholder="0"
                    />
                </label>
            </div>

            {result.isValid ? (
                <dl className="grid gap-3 p-4 rounded bg-blue-900/40 sm:grid-cols-3">
                    <div>
                        <dt className="text-xs uppercase text-blue-100/70">Utilidad</dt>
                        <dd className="text-lg font-bold text-primary">{numberFormatter.format(result.revenue)}</dd>
                    </div>
                    <div>
                        <dt className="text-xs uppercase text-blue-100/70">Margen</dt>
                        <dd className="text-lg font-bold">{result.margin.toFixed(2)}%</dd>
                    </div>
                    <div>
                        <dt className="text-xs uppercase text-blue-100/70">Markup</dt>
                        <dd className="text-lg font-bold">{result.markup.toFixed(2)}%</dd>
                    </div>
                </dl>
            ) : (
                <p className="p-4 text-sm rounded bg-amber-200 text-amber-900">
                    El precio de venta debe ser mayor que cero para calcular el margen.
                </p>
            )}
        </section>
    );
}
