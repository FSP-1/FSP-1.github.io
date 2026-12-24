import type { Copy } from '../../../domain'
import type { EnergyTelemetry as Telemetry } from '../types/telemetry.types'

export default function EnergyTelemetry({ telemetry, labels }: {
  telemetry: Telemetry | null
  labels: Copy['lab']['energyCore']
}) {
  if (!telemetry) return <p className="energy-core__status">{labels.awaiting}</p>

  return <dl className="energy-core__telemetry">
    <div>
      <dt>{labels.energy}</dt>
      <dd>{telemetry.energy}%</dd>
      <progress aria-label={labels.energy} value={telemetry.energy} max={100} />
    </div>
    <div>
      <dt>{labels.status}</dt>
      <dd data-status={telemetry.status}>{labels.states[telemetry.status]}</dd>
    </div>
    <div>
      <dt>{labels.fps}</dt>
      <dd>{telemetry.fps}</dd>
    </div>
    <div>
      <dt>{labels.rotation}</dt>
      <dd>{telemetry.rotationMultiplier.toFixed(2)}×</dd>
    </div>
  </dl>
}
