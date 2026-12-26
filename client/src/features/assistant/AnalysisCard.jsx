// Body / posture analysis from the photos (an estimate — always shows the disclaimer).
import { Badge, Card, CardTitle } from '@/components/ui';

function Row({ title, children }) {
  if (!children) return null;
  return (
    <div>
      <p className="text-mute text-xs font-bold">{title}</p>
      <p className="text-soft mt-1 text-sm leading-7">{children}</p>
    </div>
  );
}

export function AnalysisCard({ analysis }) {
  return (
    <Card className="flex flex-col gap-4">
      <CardTitle>تحلیل بدنی و پاسچر</CardTitle>
      <p className="bg-warn/10 text-warn rounded-xl px-3 py-2 text-xs leading-6">
        ⚠️ {analysis.disclaimer}
      </p>
      <Row title="تیپ بدنی (برآورد)">{analysis.bodyType}</Row>

      {analysis.posture.length > 0 && (
        <div>
          <p className="text-mute text-xs font-bold">نکات پاسچر</p>
          <ul className="mt-2 flex flex-col gap-2">
            {analysis.posture.map((p, i) => (
              <li key={i} className="bg-ink/60 rounded-xl p-3">
                <div className="flex flex-wrap items-center gap-2">
                  <b className="text-sm">{p.issue}</b>
                  {p.severity && <Badge tone="mute">{p.severity}</Badge>}
                </div>
                {p.evidence && <p className="text-mute mt-1 text-xs leading-6">{p.evidence}</p>}
              </li>
            ))}
          </ul>
        </div>
      )}

      {analysis.asymmetries.length > 0 && (
        <Row title="عدم تقارن">{analysis.asymmetries.join(' · ')}</Row>
      )}
      <Row title="توزیع چربی">{analysis.fatDistribution}</Row>
      <Row title="رشد عضلانی">{analysis.muscleDevelopment}</Row>
      {analysis.recommendations.length > 0 && (
        <div>
          <p className="text-mute text-xs font-bold">توصیه‌ها برای برنامه</p>
          <ul className="text-soft mt-1 list-disc ps-5 text-sm leading-7">
            {analysis.recommendations.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>
      )}
      <Row title="کیفیت عکس‌ها">{analysis.photoQuality}</Row>
    </Card>
  );
}
