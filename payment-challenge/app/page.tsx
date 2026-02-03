'use client'
import dynamic from "next/dynamic";

const CardLogic = dynamic(() => import('@/app/components/CardLogic'), {
  loading: () => <p>Cargando pasarela segura ...</p>,
  ssr: false
})

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <CardLogic />
    </div>
  );
}
