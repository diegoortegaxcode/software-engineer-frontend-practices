import dynamic from 'next/dynamic';

const CreditCalculator = dynamic(() => import('./components/CreditCalculator'), {
  loading: () => <div className="p-8 text-center text-gray-500">Cargando módulo de créditos...</div>,
  ssr: true // Esto permite que se renderice en el servidor si es posible, pero se carga el JS bajo demanda
});

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Entrenamiento: Microfrontends & Clean Code</h1>
      <CreditCalculator />
    </div>
  );
}
