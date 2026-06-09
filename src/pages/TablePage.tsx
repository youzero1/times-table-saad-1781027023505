import MultiplicationTable from '@/components/MultiplicationTable';

export default function TablePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col items-center justify-center py-12 px-4">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-extrabold text-indigo-600 mb-2 tracking-tight">×11 Times Table</h1>
          <p className="text-gray-500 text-lg">Multiplication table for 11 — from 1 to 12</p>
        </div>
        <MultiplicationTable base={11} />
      </div>
    </div>
  );
}
