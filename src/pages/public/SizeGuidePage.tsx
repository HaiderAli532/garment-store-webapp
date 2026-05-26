import { PageHero } from '@/components/layout/PageHero'
import { BABY_SIZES, KIDS_BOTTOMS_SIZES, KIDS_TOPS_SIZES } from '@/constants/sizeGuide'
import type { SizeRow } from '@/constants/sizeGuide'

function SizeTable({ title, rows }: { title: string; rows: SizeRow[] }) {
  return (
    <div className="surface-card overflow-hidden p-0">
      <h2 className="border-b border-ink-100 px-4 py-3 text-lg font-semibold">{title}</h2>
      <div className="overflow-x-auto">
        <table className="size-table">
          <thead>
            <tr>
              <th>Size</th>
              <th>Age</th>
              <th>Chest</th>
              <th>Waist</th>
              <th>Height</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.size}>
                <td className="font-semibold">{row.size}</td>
                <td>{row.age}</td>
                <td>{row.chest}</td>
                <td>{row.waist}</td>
                <td>{row.height}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function SizeGuidePage() {
  return (
    <div className="space-y-8">
      <PageHero
        small
        overline="Fit & Comfort"
        title="Size Guide"
        description="Find the right fit for tops, bottoms, and baby wear. Measurements are approximate — when between sizes, we recommend sizing up."
      />

      <div className="surface-card space-y-3 p-5 text-sm text-ink-600">
        <p className="font-semibold text-ink-900">How to measure</p>
        <ul className="list-inside list-disc space-y-1">
          <li>Chest: measure around the fullest part of the chest.</li>
          <li>Waist: measure around the natural waistline.</li>
          <li>Height: measure from top of head to floor without shoes.</li>
        </ul>
        <p className="text-ink-500">
          Product pages show available sizes for each item. Match your child&apos;s measurements to the
          chart below.
        </p>
      </div>

      <SizeTable title="Kids tops & sets" rows={KIDS_TOPS_SIZES} />
      <SizeTable title="Kids bottoms" rows={KIDS_BOTTOMS_SIZES} />
      <SizeTable title="Baby" rows={BABY_SIZES} />
    </div>
  )
}
