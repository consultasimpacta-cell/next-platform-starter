import { MarginCalculator } from 'components/margin-calculator';

export const metadata = {
    title: 'Calculadora de margen'
};

export default function MarginPage() {
    return (
        <div className="flex items-start justify-center py-6 sm:py-10">
            <MarginCalculator />
        </div>
    );
}
