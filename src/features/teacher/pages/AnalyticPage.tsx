import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Cinematic Techniques", value: 90 },
  { name: "Structural Design Principles", value: 30 },
  { name: "Yoga for Beginners", value: 15 },
  { name: "Rhythms and Melodies", value: 5 },
  { name: "Engineering Basics", value: 50 },
  { name: "Introduction to Filming", value: 80 },
  { name: "Tax Accounting Basics", value: 100 },
];

const AnalyticPage = () => {
  return (
    <section className=" p-6 space-y-8">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        <div className="box bg-white border border-slate-300 p-4 rounded-md">
          <h3 className="text-slate-800 font-medium"> Total Revenue </h3>
          <p className="text-lg text-slate-800 font-bold"> $379.00 </p>
        </div>

        <div className="box bg-white border border-slate-300 p-4 rounded-md">
          <h3 className="text-slate-800 font-medium"> Total Sales </h3>
          <p className="text-lg text-slate-800 font-bold"> 7 </p>
        </div>

      </div>

      <div className="chart w-full h-100">
        <ResponsiveContainer width="100%" height="100%" className='shadow-md border border-slate-300 outline-none rounded-md'>
          <BarChart data={data} margin={{ top: 20, right: 20, left: 0, bottom: 30 }}>
            <XAxis
              dataKey="name"
              tick={{ fontSize: 12, dy: 8 }}
              interval={0}
              angle={0}
              textAnchor="middle"
            />
            <YAxis />
            <Tooltip cursor={false} />
            <Bar
              dataKey="value"
              className="fill-sky-700"
              radius={[8, 8, 0, 0]}
              animationDuration={1200}
              animationEasing="ease-out"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

    </section>
  )
}

export default AnalyticPage;
